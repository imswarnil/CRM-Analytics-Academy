// Academy GTM — a coherent quote-to-cash + customer-success demo, in ONE Apex run.
//
//   sf apex run --file scripts/apex/gtm-seed.apex --target-org crma-learning
//
// Seeds the salesforce/academy-gtm objects: a product catalogue + price-book
// entries, three fictional customer accounts with a champion contact and a
// Closed Won opportunity each, one accepted quote with two lines, an active
// subscription per account with a few seat assignments, and one support case.
// It exercises every roll-up and formula (Account Total MRR / Active
// Subscriptions, Subscription Seats Used, Quote Subtotal / Line Count /
// Grand Total, Quote Line subtotals).
//
// One call on purpose: the org was frozen once, so nothing here loops over the
// API. Safe to re-run — it stops if the demo data is already there. Remove it
// with scripts/apex/gtm-seed-remove.apex. Every account Website is on
// example.com and every email is @example.com, and every record's External Id
// starts 'gtm-demo-' — that is how the remove script finds them. Education-only,
// entirely fictional.

if ([SELECT COUNT() FROM Academy_Product__c WHERE Product_Code__c = 'ACAD-PRO-M'] > 0) {
    System.debug('Academy GTM demo data already present — nothing to do.');
} else {

    // --- Permission set for the running admin -----------------------------------
    try {
        Id ps = [SELECT Id FROM PermissionSet WHERE Name = 'Academy_GTM_Access' LIMIT 1].Id;
        if ([SELECT COUNT() FROM PermissionSetAssignment
             WHERE AssigneeId = :UserInfo.getUserId() AND PermissionSetId = :ps] == 0) {
            insert new PermissionSetAssignment(AssigneeId = UserInfo.getUserId(), PermissionSetId = ps);
        }
    } catch (Exception e) { System.debug('Permission set: ' + e.getMessage()); }

    Id me = UserInfo.getUserId();
    Date today = Date.today();

    // --- 1. Product catalogue ----------------------------------------------------
    List<Academy_Product__c> prods = new List<Academy_Product__c>{
        new Academy_Product__c(Name = 'Pro Monthly', Product_Code__c = 'ACAD-PRO-M',
            Family__c = 'Subscription', Revenue_Type__c = 'Recurring', Billing_Term__c = 'Monthly',
            Unit__c = 'per month', List_Price__c = 19, Default_Term_Months__c = 1, Is_Active__c = true,
            Description__c = 'Individual Pro plan, billed monthly.'),
        new Academy_Product__c(Name = 'Pro Yearly', Product_Code__c = 'ACAD-PRO-Y',
            Family__c = 'Subscription', Revenue_Type__c = 'Recurring', Billing_Term__c = 'Annual',
            Unit__c = 'per year', List_Price__c = 119, Default_Term_Months__c = 12, Is_Active__c = true,
            Description__c = 'Individual Pro plan, billed yearly.'),
        new Academy_Product__c(Name = 'Pro Lifetime', Product_Code__c = 'ACAD-PRO-L',
            Family__c = 'Subscription', Revenue_Type__c = 'One-time', Billing_Term__c = 'One-time',
            Unit__c = 'one-time', Is_Active__c = true, Description__c = 'Individual Pro, paid once.'),
        new Academy_Product__c(Name = 'Team Seats', Product_Code__c = 'ACAD-SEAT',
            Family__c = 'Seats', Revenue_Type__c = 'Recurring', Billing_Term__c = 'Annual',
            Unit__c = 'per seat per year', List_Price__c = 99, Default_Term_Months__c = 12, Is_Active__c = true,
            Description__c = 'Pro access sold by the seat to a company or team.'),
        new Academy_Product__c(Name = 'Education Seats', Product_Code__c = 'ACAD-EDU',
            Family__c = 'Seats', Revenue_Type__c = 'Recurring', Billing_Term__c = 'Annual',
            Unit__c = 'per seat per year', List_Price__c = 49, Default_Term_Months__c = 12, Is_Active__c = true,
            Description__c = 'Discounted seats for colleges and universities.'),
        new Academy_Product__c(Name = 'Cohort Training', Product_Code__c = 'ACAD-TRAIN',
            Family__c = 'Training', Revenue_Type__c = 'One-time', Billing_Term__c = 'One-time',
            Unit__c = 'per cohort', List_Price__c = 2500, Is_Active__c = true,
            Description__c = 'A live instructor-led cohort for a team.'),
        new Academy_Product__c(Name = 'Services Day', Product_Code__c = 'ACAD-SVC',
            Family__c = 'Services', Revenue_Type__c = 'One-time', Billing_Term__c = 'One-time',
            Unit__c = 'per day', List_Price__c = 1200, Is_Active__c = true,
            Description__c = 'A day of implementation or advisory services.')
    };
    insert prods;
    Map<String, Academy_Product__c> prod = new Map<String, Academy_Product__c>();
    for (Academy_Product__c p : prods) prod.put(p.Product_Code__c, p);

    // --- 2. Price-book entries ---------------------------------------------------
    List<Academy_Price_Book_Entry__c> pbes = new List<Academy_Price_Book_Entry__c>();
    for (Academy_Product__c p : prods) {
        pbes.add(new Academy_Price_Book_Entry__c(Product__c = p.Id, Price_Book__c = 'Standard',
            Unit_Price__c = p.List_Price__c == null ? 249 : p.List_Price__c,
            Currency_Code__c = 'USD', Active__c = true));
    }
    // An Education price book: seats at the discounted rate.
    pbes.add(new Academy_Price_Book_Entry__c(Product__c = prod.get('ACAD-EDU').Id,
        Price_Book__c = 'Education', Unit_Price__c = 39, Currency_Code__c = 'USD', Active__c = true));
    pbes.add(new Academy_Price_Book_Entry__c(Product__c = prod.get('ACAD-SEAT').Id,
        Price_Book__c = 'Education', Unit_Price__c = 69, Currency_Code__c = 'USD', Active__c = true));
    insert pbes;

    // --- 3. Accounts -------------------------------------------------------------
    List<Account> accts = new List<Account>{
        new Account(Name = 'Globex Analytics', Website = 'https://globex.example.com',
            Region__c = 'AMER', Account_Tier__c = 'Tier 1',
            Health_Score__c = 82, External_Id__c = 'gtm-demo-acct-globex'),
        new Account(Name = 'Northwind College', Website = 'https://northwind.example.com',
            Region__c = 'EMEA', Account_Tier__c = 'Tier 2',
            Health_Score__c = 74, External_Id__c = 'gtm-demo-acct-northwind'),
        new Account(Name = 'Initech Data', Website = 'https://initech.example.com',
            Region__c = 'APAC', Account_Tier__c = 'Tier 3',
            Health_Score__c = 58, External_Id__c = 'gtm-demo-acct-initech')
    };
    insert accts;
    Map<String, Account> acct = new Map<String, Account>();
    for (Account a : accts) acct.put(a.External_Id__c, a);

    // --- 4. Contacts (one champion each) -----------------------------------------
    List<Contact> cons = new List<Contact>{
        new Contact(FirstName = 'Dana', LastName = 'Reyes', Email = 'dana.reyes@globex.example.com',
            AccountId = acct.get('gtm-demo-acct-globex').Id, Persona__c = 'Economic Buyer',
            Primary_Contact__c = true, External_Id__c = 'gtm-demo-con-globex'),
        new Contact(FirstName = 'Sam', LastName = 'Okafor', Email = 'sam.okafor@northwind.example.com',
            AccountId = acct.get('gtm-demo-acct-northwind').Id, Persona__c = 'Champion',
            Primary_Contact__c = true, External_Id__c = 'gtm-demo-con-northwind'),
        new Contact(FirstName = 'Priya', LastName = 'Nair', Email = 'priya.nair@initech.example.com',
            AccountId = acct.get('gtm-demo-acct-initech').Id, Persona__c = 'Admin',
            Primary_Contact__c = true, External_Id__c = 'gtm-demo-con-initech')
    };
    insert cons;
    Map<String, Contact> con = new Map<String, Contact>();
    for (Contact c : cons) con.put(c.External_Id__c, c);

    // --- 5. Opportunities (Closed Won) -------------------------------------------
    List<Opportunity> opps = new List<Opportunity>{
        new Opportunity(Name = 'Globex — Team Seats', StageName = 'Closed Won',
            CloseDate = today.addDays(-30), Amount = 2475, AccountId = acct.get('gtm-demo-acct-globex').Id,
            Motion__c = 'Sales-led', Segment__c = 'Mid-Market', Region__c = 'AMER',
            ARR__c = 2475, Seat_Count__c = 25, External_Id__c = 'gtm-demo-opp-globex'),
        new Opportunity(Name = 'Northwind — Education Seats', StageName = 'Closed Won',
            CloseDate = today.addDays(-14), Amount = 3900, AccountId = acct.get('gtm-demo-acct-northwind').Id,
            Motion__c = 'Partner', Segment__c = 'Education', Region__c = 'EMEA',
            ARR__c = 3900, Seat_Count__c = 100, External_Id__c = 'gtm-demo-opp-northwind'),
        new Opportunity(Name = 'Initech — Team Seats', StageName = 'Closed Won',
            CloseDate = today.addDays(-5), Amount = 990, AccountId = acct.get('gtm-demo-acct-initech').Id,
            Motion__c = 'Self-serve', Segment__c = 'SMB', Region__c = 'APAC',
            ARR__c = 990, Seat_Count__c = 10, External_Id__c = 'gtm-demo-opp-initech')
    };
    insert opps;
    Map<String, Opportunity> opp = new Map<String, Opportunity>();
    for (Opportunity o : opps) opp.put(o.External_Id__c, o);

    // --- 6. A quote with two lines (Globex) --------------------------------------
    Academy_Quote__c q = new Academy_Quote__c(
        Account__c = acct.get('gtm-demo-acct-globex').Id,
        Opportunity__c = opp.get('gtm-demo-opp-globex').Id,
        Contact__c = con.get('gtm-demo-con-globex').Id,
        Status__c = 'Accepted', Primary__c = true, Price_Book__c = 'Standard',
        Billing_Frequency__c = 'Annual', Discount_Percent__c = 10,
        Expiration_Date__c = today.addDays(15), Prepared_By__c = me,
        Notes__c = 'Annual team deal, 10% multi-year courtesy discount.',
        External_Id__c = 'gtm-demo-quote-globex');
    insert q;
    insert new List<Academy_Quote_Line__c>{
        new Academy_Quote_Line__c(Quote__c = q.Id, Product__c = prod.get('ACAD-SEAT').Id,
            Quantity__c = 25, List_Unit_Price__c = 99, Discount_Percent__c = 0,
            Seats__c = 25, Term_Months__c = 12),
        new Academy_Quote_Line__c(Quote__c = q.Id, Product__c = prod.get('ACAD-PRO-Y').Id,
            Quantity__c = 5, List_Unit_Price__c = 119, Discount_Percent__c = 0,
            Seats__c = 5, Term_Months__c = 12)
    };

    // --- 7. Subscriptions (active) -----------------------------------------------
    List<Academy_Subscription__c> subs = new List<Academy_Subscription__c>{
        new Academy_Subscription__c(Account__c = acct.get('gtm-demo-acct-globex').Id,
            Opportunity__c = opp.get('gtm-demo-opp-globex').Id, Product__c = prod.get('ACAD-SEAT').Id,
            Plan__c = 'Team Seats', Status__c = 'Active', Seats__c = 25, MRR__c = 206.25,
            Start_Date__c = today.addDays(-30), Renewal_Date__c = today.addDays(335),
            Health_Score__c = 82, Auto_Renew__c = true, CSM__c = me, External_Id__c = 'gtm-demo-sub-globex'),
        new Academy_Subscription__c(Account__c = acct.get('gtm-demo-acct-northwind').Id,
            Opportunity__c = opp.get('gtm-demo-opp-northwind').Id, Product__c = prod.get('ACAD-EDU').Id,
            Plan__c = 'Enterprise', Status__c = 'Active', Seats__c = 100, MRR__c = 325,
            Start_Date__c = today.addDays(-14), Renewal_Date__c = today.addDays(351),
            Health_Score__c = 74, Auto_Renew__c = true, CSM__c = me, External_Id__c = 'gtm-demo-sub-northwind'),
        new Academy_Subscription__c(Account__c = acct.get('gtm-demo-acct-initech').Id,
            Opportunity__c = opp.get('gtm-demo-opp-initech').Id, Product__c = prod.get('ACAD-SEAT').Id,
            Plan__c = 'Team Seats', Status__c = 'Active', Seats__c = 10, MRR__c = 82.50,
            Start_Date__c = today.addDays(-5), Renewal_Date__c = today.addDays(25),
            Health_Score__c = 58, Auto_Renew__c = false, CSM__c = me, External_Id__c = 'gtm-demo-sub-initech')
    };
    insert subs;
    Map<String, Academy_Subscription__c> sub = new Map<String, Academy_Subscription__c>();
    for (Academy_Subscription__c s : subs) sub.put(s.External_Id__c, s);

    // --- 8. Seat assignments -----------------------------------------------------
    insert new List<Academy_Seat_Assignment__c>{
        new Academy_Seat_Assignment__c(Subscription__c = sub.get('gtm-demo-sub-globex').Id,
            Contact__c = con.get('gtm-demo-con-globex').Id, Member_Name__c = 'Dana Reyes',
            Member_Email__c = 'dana.reyes@globex.example.com', Role__c = 'Org Admin', Status__c = 'Active',
            Joined_On__c = today.addDays(-30), Last_Active__c = today, External_Id__c = 'gtm-demo-seat-globex-1'),
        new Academy_Seat_Assignment__c(Subscription__c = sub.get('gtm-demo-sub-globex').Id,
            Member_Name__c = 'Lee Park', Member_Email__c = 'lee.park@globex.example.com',
            Role__c = 'Member', Status__c = 'Active', Joined_On__c = today.addDays(-28),
            Last_Active__c = today.addDays(-1), External_Id__c = 'gtm-demo-seat-globex-2'),
        new Academy_Seat_Assignment__c(Subscription__c = sub.get('gtm-demo-sub-northwind').Id,
            Contact__c = con.get('gtm-demo-con-northwind').Id, Member_Name__c = 'Sam Okafor',
            Member_Email__c = 'sam.okafor@northwind.example.com', Role__c = 'Org Admin', Status__c = 'Active',
            Joined_On__c = today.addDays(-14), Last_Active__c = today, External_Id__c = 'gtm-demo-seat-northwind-1'),
        new Academy_Seat_Assignment__c(Subscription__c = sub.get('gtm-demo-sub-initech').Id,
            Contact__c = con.get('gtm-demo-con-initech').Id, Member_Name__c = 'Priya Nair',
            Member_Email__c = 'priya.nair@initech.example.com', Role__c = 'Org Admin', Status__c = 'Invited',
            Joined_On__c = today.addDays(-5), External_Id__c = 'gtm-demo-seat-initech-1')
    };

    // --- 9. A support case -------------------------------------------------------
    insert new Case(Subject = 'Can we add 5 more seats mid-term?', Status = 'New', Origin = 'Web',
        AccountId = acct.get('gtm-demo-acct-globex').Id, ContactId = con.get('gtm-demo-con-globex').Id,
        Subscription__c = sub.get('gtm-demo-sub-globex').Id, Category__c = 'Access and Seats',
        Severity__c = 'Medium', Churn_Risk__c = false, Description = '[gtm-demo] fictional demo case');

    System.debug('Academy GTM demo data seeded: '
        + prods.size() + ' products, ' + accts.size() + ' accounts, '
        + subs.size() + ' subscriptions, 1 quote, 1 case.');
}
