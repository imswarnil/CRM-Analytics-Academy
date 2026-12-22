// Academy GTM — a full five-year, end-to-end dataset, in ONE Apex run.
//
//   sf org assign permset --name Academy_GTM_Access --target-org crma-learning   # once
//   sf apex run --file scripts/apex/gtm-history-seed.apex --target-org crma-learning
//
// Generates a coherent quote-to-cash + customer-success history you can build and
// validate a CPQ / revenue / CRM Analytics app on: companies and colleges across
// segments, regions and tiers; contacts with personas; a lead pipeline; opportunities
// whose close dates span the last 60 months (won, lost and open); CPQ quotes with
// lines, per-line and header discounts and versions; subscriptions with historical
// start dates, renewals, expansions and churn; seat assignments; and support cases.
//
// Everything is fictional and marked: websites/emails on example.com and every
// External Id starts 'gtm-hist-'. Idempotent — stops if the history is already there.
// Undo with scripts/apex/gtm-history-remove.apex.
//
// Note: record CreatedDate cannot be back-dated from Apex, so the *business* date
// fields carry the history (Opportunity.CloseDate, Subscription Start/Renewal dates,
// etc.) — those are what reporting and the app read.

if ([SELECT COUNT() FROM Account WHERE External_Id__c LIKE 'gtm-hist-%'] > 0) {
    System.debug('Academy GTM history already present — nothing to do.');
} else {
    Id me = UserInfo.getUserId();
    Date today = Date.today();

    Map<String, Academy_Product__c> prod = new Map<String, Academy_Product__c>();
    for (Academy_Product__c p : [SELECT Id, Product_Code__c, List_Price__c
                                 FROM Academy_Product__c WHERE Product_Code__c LIKE 'ACAD-%']) {
        prod.put(p.Product_Code__c, p);
    }
    if (!prod.containsKey('ACAD-SEAT')) {
        throw new System.StringException('Run gtm-seed.apex first — the ACAD- product catalogue is missing.');
    }

    List<String> companies = new List<String>{
        'Northwind Trading','Globex Analytics','Initech Data','Umbra Logistics','Vandelay Imports',
        'Soylent Foods','Hooli Cloud','Pied Piper Media','Stark Industrial','Wayne Freight',
        'Acme Robotics','Wonka Confectionery','Tyrell Systems','Cyberdyne Controls','Oscorp Labs',
        'Massive Dynamic','Gringotts Capital','Monarch Energy','Nakatomi Realty','Weyland Mining',
        'Blue Harvest Foods','Sterling Cooper Media','Dunder Paper','Prestige Worldwide','Bluth Homes',
        'Vehement Capital','Rich Industries','Sirius Cybernetics','Encom Interactive','Abstergo Retail',
        'Aperture Devices','Black Mesa Research','Vault-Tec Supplies','Sabre Software','Paper Street Co',
        'Clamp Enterprises','Gekko Holdings','Spacely Sprockets','Cogswell Cogs','Duff Beverages',
        'Krusty Brands','Planet Express','Mom Corp Retail','Slate Rock Mining'
    };
    List<String> colleges = new List<String>{
        'Northbridge University','Westlake College','Harborview Institute','Granite State College',
        'Lakeside Polytechnic','Cedar Valley University','Fairmont College','Summit Tech Institute'
    };
    List<String> firsts = new List<String>{
        'Dana','Sam','Priya','Lee','Chris','Morgan','Ravi','Aisha','Diego','Mei',
        'Omar','Nadia','Jon','Ivy','Carlos','Fatima','Noah','Lena','Theo','Grace'
    };
    List<String> lasts = new List<String>{
        'Reyes','Okafor','Nair','Park','Bauer','Flores','Khan','Owens','Costa','Ibrahim',
        'Weber','Santos','Delgado','Haas','Mori','Abbas','Lund','Novak','Shah','Quinn'
    };
    List<String> regions = new List<String>{ 'AMER','EMEA','APAC' };

    Integer N = 52;            // total accounts
    Integer firstProspect = 42; // accounts 42..51 are open-pipeline prospects (no subscription)

    // ===== 1. Accounts =====
    List<Account> accts = new List<Account>();
    for (Integer i = 0; i < N; i++) {
        Boolean college = (i >= 34 && i < firstProspect);
        Boolean prospect = (i >= firstProspect);
        String nm;
        if (college) {
            nm = colleges[i - 34];
        } else if (prospect) {
            nm = companies[34 + (i - firstProspect)];
        } else {
            nm = companies[i];
        }
        String seg = college ? 'Education' : (Math.mod(i,3)==0 ? 'SMB' : (Math.mod(i,3)==1 ? 'Mid-Market' : 'Enterprise'));
        String tier = (seg=='Enterprise') ? 'Tier 1' : (seg=='SMB' ? 'Tier 3' : 'Tier 2');
        String slug = nm.toLowerCase().replaceAll('[^a-z0-9]','');
        accts.add(new Account(
            Name = nm,
            Website = 'https://' + slug + '.example.com',
            Region__c = regions[Math.mod(i,3)],
            Account_Tier__c = tier,
            Health_Score__c = 50 + Math.mod(i*7, 50),
            External_Id__c = 'gtm-hist-a' + i));
    }
    insert accts;
    Map<Integer,Id> acctId = new Map<Integer,Id>();
    for (Integer i = 0; i < N; i++) { acctId.put(i, accts[i].Id); }

    // ===== 2. Contacts (2 per account) =====
    List<Contact> cons = new List<Contact>();
    for (Integer i = 0; i < N; i++) {
        String dom = accts[i].Website.substring(8); // strip https://
        cons.add(new Contact(
            FirstName = firsts[Math.mod(i,firsts.size())], LastName = lasts[Math.mod(i,lasts.size())],
            Email = 'buyer' + i + '@' + dom, AccountId = acctId.get(i),
            Persona__c = 'Economic Buyer', Primary_Contact__c = true, External_Id__c = 'gtm-hist-c'+i+'-0'));
        cons.add(new Contact(
            FirstName = firsts[Math.mod(i+7,firsts.size())], LastName = lasts[Math.mod(i+3,lasts.size())],
            Email = 'champ' + i + '@' + dom, AccountId = acctId.get(i),
            Persona__c = 'Champion', Primary_Contact__c = false, External_Id__c = 'gtm-hist-c'+i+'-1'));
    }
    insert cons;
    Map<Integer,Id> buyerId = new Map<Integer,Id>();
    for (Integer k = 0; k < cons.size(); k++) {
        if (cons[k].External_Id__c.endsWith('-0')) {
            Integer i = Integer.valueOf(cons[k].External_Id__c.substringBetween('gtm-hist-c','-0'));
            buyerId.put(i, cons[k].Id);
        }
    }

    // ===== helpers per account: seats, plan, product, timeline =====
    // (computed again where needed so opp/quote/subscription agree)

    // ===== 3. Opportunities =====
    List<Opportunity> opps = new List<Opportunity>();
    for (Integer i = 0; i < N; i++) {
        Boolean college = (i >= 34 && i < firstProspect);
        Boolean prospect = (i >= firstProspect);
        String seg = college ? 'Education' : (Math.mod(i,3)==0 ? 'SMB' : (Math.mod(i,3)==1 ? 'Mid-Market' : 'Enterprise'));
        String region = regions[Math.mod(i,3)];
        Integer seats = college ? (100 + Math.mod(i,5)*75)
                        : (seg=='SMB' ? (5 + Math.mod(i,4)*5)
                        : (seg=='Mid-Market' ? (20 + Math.mod(i,5)*15) : (90 + Math.mod(i,6)*40)));
        Decimal annual = college ? 49 : 99;
        Decimal arr = seats * annual;
        Integer monthsAgo = 6 + (i * 54 / firstProspect);   // customers span ~6..58 months (≈5 years)
        String motion = (seg=='SMB') ? 'Self-serve' : (college ? 'Partner' : 'Sales-led');

        if (prospect) {
            List<String> stages = new List<String>{ 'Qualification','Value Proposition','Proposal/Price Quote','Negotiation/Review' };
            opps.add(new Opportunity(
                Name = accts[i].Name + ' — New Business', StageName = stages[Math.mod(i,4)],
                CloseDate = today.addDays(20 + Math.mod(i,8)*10), Amount = arr, AccountId = acctId.get(i),
                Motion__c = 'Sales-led', Segment__c = seg, Region__c = region, ARR__c = arr,
                Seat_Count__c = seats, External_Id__c = 'gtm-hist-o'+i+'-0'));
        } else {
            // initial won
            opps.add(new Opportunity(
                Name = accts[i].Name + ' — New Business', StageName = 'Closed Won',
                CloseDate = today.addMonths(-monthsAgo), Amount = arr, AccountId = acctId.get(i),
                Motion__c = motion, Segment__c = seg, Region__c = region, ARR__c = arr,
                Seat_Count__c = seats, External_Id__c = 'gtm-hist-o'+i+'-0'));
            // expansion (every 3rd customer), ~10 months after initial, if still in the past
            if (Math.mod(i,3)==1 && monthsAgo > 12) {
                Integer expSeats = (seats/4) + 5;
                opps.add(new Opportunity(
                    Name = accts[i].Name + ' — Expansion', StageName = 'Closed Won',
                    CloseDate = today.addMonths(-(monthsAgo-10)), Amount = expSeats*annual, AccountId = acctId.get(i),
                    Motion__c = 'Expansion', Segment__c = seg, Region__c = region, ARR__c = expSeats*annual,
                    Seat_Count__c = expSeats, External_Id__c = 'gtm-hist-o'+i+'-1'));
            }
            // a lost deal for a few accounts
            if (Math.mod(i,8)==5) {
                opps.add(new Opportunity(
                    Name = accts[i].Name + ' — Add-on (Lost)', StageName = 'Closed Lost',
                    CloseDate = today.addMonths(-(monthsAgo/2)), Amount = arr/2, AccountId = acctId.get(i),
                    Motion__c = 'Expansion', Segment__c = seg, Region__c = region, ARR__c = 0,
                    Seat_Count__c = seats/2, External_Id__c = 'gtm-hist-o'+i+'-L'));
            }
        }
    }
    insert opps;
    Map<String,Id> oppId = new Map<String,Id>();
    Map<String,Opportunity> oppByExt = new Map<String,Opportunity>();
    for (Opportunity o : opps) { oppId.put(o.External_Id__c, o.Id); oppByExt.put(o.External_Id__c, o); }

    // ===== 4. Quotes + 5. Quote lines =====
    List<Academy_Quote__c> quotes = new List<Academy_Quote__c>();
    for (Opportunity o : opps) {
        Integer i = Integer.valueOf(o.External_Id__c.substringBetween('gtm-hist-o','-'));
        Boolean won = (o.StageName == 'Closed Won');
        Boolean open = !(o.StageName == 'Closed Won' || o.StageName == 'Closed Lost');
        if (!won && !open) continue; // skip lost
        String status = won ? 'Accepted' : 'Presented';
        quotes.add(new Academy_Quote__c(
            Account__c = o.AccountId, Opportunity__c = o.Id, Contact__c = buyerId.get(i),
            Status__c = status, Primary__c = true, Price_Book__c = (i>=34 && i<firstProspect) ? 'Education' : 'Standard',
            Billing_Frequency__c = 'Annual', Discount_Percent__c = Math.mod(i,4)*5,
            Expiration_Date__c = (won ? o.CloseDate.addDays(14) : today.addDays(30)),
            Prepared_By__c = me, Notes__c = won ? 'Closed on this quote.' : 'Awaiting customer decision.',
            External_Id__c = 'gtm-hist-q' + o.External_Id__c.substringAfter('gtm-hist-o')));
    }
    insert quotes;
    Map<String,Id> quoteId = new Map<String,Id>();
    for (Academy_Quote__c q : quotes) { quoteId.put(q.External_Id__c, q.Id); }

    List<Academy_Quote_Line__c> lines = new List<Academy_Quote_Line__c>();
    for (Academy_Quote__c q : quotes) {
        String tail = q.External_Id__c.substringAfter('gtm-hist-q'); // e.g. 12-0
        Integer i = Integer.valueOf(tail.substringBefore('-'));
        Opportunity o = oppByExt.get('gtm-hist-o' + tail);
        Boolean college = (i >= 34 && i < firstProspect);
        Academy_Product__c seatP = college ? prod.get('ACAD-EDU') : prod.get('ACAD-SEAT');
        Integer seats = (o != null && o.Seat_Count__c != null) ? o.Seat_Count__c.intValue() : 10;
        lines.add(new Academy_Quote_Line__c(
            Quote__c = q.Id, Product__c = seatP.Id, Quantity__c = seats,
            List_Unit_Price__c = seatP.List_Price__c, Discount_Percent__c = Math.mod(i,3)*5,
            Seats__c = seats, Term_Months__c = 12));
        // a second line on some quotes: a few Pro Yearly seats or a training day
        if (Math.mod(i,2)==0) {
            lines.add(new Academy_Quote_Line__c(
                Quote__c = q.Id, Product__c = prod.get('ACAD-PRO-Y').Id, Quantity__c = 3,
                List_Unit_Price__c = prod.get('ACAD-PRO-Y').List_Price__c, Discount_Percent__c = 0,
                Seats__c = 3, Term_Months__c = 12));
        } else {
            lines.add(new Academy_Quote_Line__c(
                Quote__c = q.Id, Product__c = prod.get('ACAD-TRAIN').Id, Quantity__c = 1,
                List_Unit_Price__c = prod.get('ACAD-TRAIN').List_Price__c, Discount_Percent__c = 0,
                Term_Months__c = 0));
        }
    }
    insert lines;

    // link each won opp's primary quote back onto the opportunity
    List<Opportunity> oppUpdates = new List<Opportunity>();
    for (Academy_Quote__c q : quotes) {
        if (q.Status__c == 'Accepted') {
            String tail = q.External_Id__c.substringAfter('gtm-hist-q');
            oppUpdates.add(new Opportunity(Id = oppId.get('gtm-hist-o'+tail), Primary_Quote__c = q.Id));
        }
    }
    if (!oppUpdates.isEmpty()) update oppUpdates;

    // ===== 6. Subscriptions (customers only) =====
    List<Academy_Subscription__c> subs = new List<Academy_Subscription__c>();
    for (Opportunity o : opps) {
        if (o.StageName != 'Closed Won') continue;
        Integer i = Integer.valueOf(o.External_Id__c.substringBetween('gtm-hist-o','-'));
        Boolean college = (i >= 34 && i < firstProspect);
        String seg = college ? 'Education' : (Math.mod(i,3)==0 ? 'SMB' : (Math.mod(i,3)==1 ? 'Mid-Market' : 'Enterprise'));
        String plan = college ? 'Enterprise' : (seg=='Enterprise' ? 'Enterprise' : 'Team Seats');
        Decimal monthlyRate = college ? 49/12.0 : 99/12.0;
        Integer seats = (o.Seat_Count__c != null) ? o.Seat_Count__c.intValue() : 10;
        Date start = o.CloseDate;
        Integer monthsSince = start.monthsBetween(today);
        Boolean churned = (Math.mod(i,7)==0 && o.External_Id__c.endsWith('-0'));
        // next renewal strictly in the future for active subs
        Integer termsElapsed = (monthsSince / 12) + 1;
        Date renewal = start.addMonths(termsElapsed * 12);
        subs.add(new Academy_Subscription__c(
            Account__c = o.AccountId, Opportunity__c = o.Id,
            Product__c = (college ? prod.get('ACAD-EDU').Id : prod.get('ACAD-SEAT').Id),
            Plan__c = plan, Status__c = churned ? 'Churned' : 'Active',
            Seats__c = seats, MRR__c = (churned ? 0 : (seats * monthlyRate).setScale(2)),
            Start_Date__c = start,
            Renewal_Date__c = churned ? start.addMonths(12) : renewal,
            Health_Score__c = churned ? 25 : (55 + Math.mod(i*5,45)),
            Auto_Renew__c = !churned, CSM__c = me,
            External_Id__c = 'gtm-hist-s' + o.External_Id__c.substringAfter('gtm-hist-o')));
    }
    insert subs;

    // ===== 7. Seat assignments (active subs) =====
    List<Academy_Seat_Assignment__c> seatsL = new List<Academy_Seat_Assignment__c>();
    for (Academy_Subscription__c s : subs) {
        if (s.Status__c != 'Active') continue;
        String tail = s.External_Id__c.substringAfter('gtm-hist-s'); // i-k
        Integer i = Integer.valueOf(tail.substringBefore('-'));
        Integer cnt = Math.min((s.Seats__c != null ? s.Seats__c.intValue() : 3), 2 + Math.mod(i,4)); // 2..5
        for (Integer m = 0; m < cnt; m++) {
            seatsL.add(new Academy_Seat_Assignment__c(
                Subscription__c = s.Id,
                Contact__c = (m==0 ? buyerId.get(i) : null),
                Member_Name__c = firsts[Math.mod(i+m,firsts.size())] + ' ' + lasts[Math.mod(i*2+m,lasts.size())],
                Member_Email__c = 'member' + i + '_' + m + '@seat.example.com',
                Role__c = (m==0 ? 'Org Admin' : 'Member'), Status__c = 'Active',
                Joined_On__c = s.Start_Date__c.addDays(m*3),
                Last_Active__c = today.addDays(-Math.mod(i+m,20)),
                External_Id__c = 'gtm-hist-seat' + tail + '-' + m));
        }
    }
    insert seatsL;

    // ===== 8. Support cases (a sample, on active subscriptions) =====
    List<String> cats = new List<String>{ 'Billing','Access and Seats','Product How-to','Bug','Cancellation' };
    List<String> sevs = new List<String>{ 'Low','Medium','High','Urgent' };
    List<String> cstat = new List<String>{ 'New','Working','Closed' };
    List<Case> cases = new List<Case>();
    Integer cidx = 0;
    for (Academy_Subscription__c s : subs) {
        if (s.Status__c != 'Active' || Math.mod(cidx,2)==1) { cidx++; continue; }
        String tail = s.External_Id__c.substringAfter('gtm-hist-s');
        Integer i = Integer.valueOf(tail.substringBefore('-'));
        cases.add(new Case(
            Subject = cats[Math.mod(i,5)] + ' question from ' + accts[i].Name,
            Status = cstat[Math.mod(i,3)], Origin = 'Web', AccountId = acctId.get(i),
            ContactId = buyerId.get(i), Subscription__c = s.Id,
            Category__c = cats[Math.mod(i,5)], Severity__c = sevs[Math.mod(i,4)],
            Churn_Risk__c = (Math.mod(i,5)==0),
            Description = '[gtm-hist] fictional demo case'));
        cidx++;
    }
    insert cases;

    // ===== 9. Independent leads (top of funnel) =====
    List<String> src = new List<String>{ 'Web','Phone Inquiry','Partner Referral','Purchased List','Other' };
    List<String> budget = new List<String>{ 'Under $1k','$1k-$10k','$10k-$50k','$50k+' };
    List<String> interest = new List<String>{ 'Pro','Team Seats','Training','Consulting','Certification' };
    List<Case> ignore = cases; // noop to keep lists referenced
    List<Lead> leads = new List<Lead>();
    for (Integer i = 0; i < 40; i++) {
        String seg = (Math.mod(i,4)==0 ? 'Education' : (Math.mod(i,3)==0 ? 'SMB' : (Math.mod(i,3)==1 ? 'Mid-Market' : 'Enterprise')));
        leads.add(new Lead(
            FirstName = firsts[Math.mod(i,firsts.size())], LastName = lasts[Math.mod(i+5,lasts.size())],
            Company = 'Prospect ' + (i+1) + ' Ltd', Email = 'lead' + i + '@prospect.example.com',
            Status = (Math.mod(i,3)==0 ? 'Working - Contacted' : 'Open - Not Contacted'),
            LeadSource = src[Math.mod(i,5)], Segment__c = seg, Region__c = regions[Math.mod(i,3)],
            Budget_Band__c = budget[Math.mod(i,4)], Product_Interest__c = interest[Math.mod(i,5)],
            Demo_Requested__c = (Math.mod(i,4)==0), External_Id__c = 'gtm-hist-lead' + i));
    }
    insert leads;

    System.debug('Academy GTM history seeded: ' + accts.size() + ' accounts, ' + cons.size()
        + ' contacts, ' + opps.size() + ' opportunities, ' + quotes.size() + ' quotes, '
        + lines.size() + ' lines, ' + subs.size() + ' subscriptions, ' + seatsL.size()
        + ' seats, ' + cases.size() + ' cases, ' + leads.size() + ' leads.');
}
