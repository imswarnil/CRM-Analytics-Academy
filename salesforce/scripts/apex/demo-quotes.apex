// Generate a self-contained set of demo quotes + agreements (draft, sent, signed)
// on their own demo accounts/opportunities, so nothing touches the existing
// pipeline and the one-primary-per-opportunity trigger is never violated.
String SIG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQQAAABQCAIAAABwApwIAAACcElEQVR42u3dTU7DMBAGUB+CNWfi/pcBiRUCFq1qj+fnfcoOWiWZeY3jJO36FJHvLLtABAYRGERgEIFBBAYRGERgEIFBBAYRGKR83t4/fi4wyHQD/y4wCAbXPMAgSSXEk4BBbjJ48D9hkM4Snn0JDNJQwukXwiCtJFzxAIMklRDvAQbJKyHYAwwSgSHVu8EgVSX8fU8YagwGMtxj00/Cr3eGoYABJErvBBhOSRjoofrmw7BBwoN/NUCCYdwn30wPDTYZhiNjgGkeemwsDKdGw3M8tNlMGA4WewKGTuZhONvQvT00O/rBcLyVG3totmkwHK90Vwz9tguGiEr365uWwmEIGgp36p6uxzoYgk4K2zRQ4yljGOIq3aCHel88gSG00qXbqP1lRBhCK123mSZcUIchutLl+mnOrbgwRH/m1eqqUTelLxLiK12isQY+m7FIiC92/g6b+ZTSwuBKsdP22eTnVxcJV4qdsNU8xr0wSLIy2QwM/EKD9fpOJKHomTQG+zEUnR/MsNq31oeBiRjyl/zirC4GRzAk3JVVqn7lyjcG+0+gC02JZK565N2BGIzAUPp0MOamcQwOYkjioUHJAx4nwuA4huse2pR84/pjMA5Dv5Kf+GYaDEIxXPHQsuTbfxuThAsYPhNMEfaox8ZfTcbgGoYYDxNK/uwGOiAUwBAwS9i1Kk/9OFDMAkMWD73Lk7D1Z1JZAaXFoE3T9xayYqo+SkKztoNh/z7qN2VkpAHDS61Q8YCg6c0mJRoMFB3baC+zSR/OFAWG5kK0CwyDSGgIGMw/iPjiYREYRGAQgUEEBhEYRGAQgUEEBhEYRDblC6sHoL0gZkpaAAAAAElFTkSuQmCC';
Id me = UserInfo.getUserId();

Map<String, Id> prod = new Map<String, Id>();
for (Product2 p : [SELECT Id, ProductCode FROM Product2 WHERE Family = 'Academy' AND IsActive = true]) {
    prod.put(p.ProductCode, p.Id);
}
List<String> codes = new List<String>{ 'ACAD-PRO-Y', 'ACAD-SEAT', 'ACAD-TEAM', 'ACAD-EDU', 'ACAD-TRAIN' };
Map<String, Decimal> price = new Map<String, Decimal>{
    'ACAD-PRO-Y' => 119, 'ACAD-SEAT' => 49, 'ACAD-TEAM' => 99, 'ACAD-EDU' => 49, 'ACAD-TRAIN' => 2500 };

List<String> names = new List<String>{
    'Demo — Northwind Analytics', 'Demo — Contoso University', 'Demo — Fabrikam Retail', 'Demo — Tailspin Media' };
List<Account> accts = new List<Account>();
for (String n : names) { accts.add(new Account(Name = n, Industry = 'Technology')); }
insert accts;

List<Opportunity> opps = new List<Opportunity>();
for (Account a : accts) {
    opps.add(new Opportunity(Name = a.Name + ' — Seats', AccountId = a.Id, StageName = 'Proposal/Price Quote',
        CloseDate = Date.today().addDays(30), Amount = 5000));
}
insert opps;

// per-opp quote plan (at most one Accepted/primary per opp)
List<List<String>> plans = new List<List<String>>{
    new List<String>{ 'Draft', 'Presented' },
    new List<String>{ 'Presented', 'Accepted' },
    new List<String>{ 'Draft', 'Accepted' },
    new List<String>{ 'Draft', 'Presented' } };

List<Academy_Quote__c> quotes = new List<Academy_Quote__c>();
List<Integer> oppIndex = new List<Integer>();
for (Integer oi = 0; oi < opps.size(); oi++) {
    for (String st : plans[oi]) {
        Academy_Quote__c q = new Academy_Quote__c(
            Opportunity__c = opps[oi].Id, Account__c = opps[oi].AccountId, Prepared_By__c = me,
            Status__c = st, Discount_Percent__c = (Math.mod(quotes.size(), 3) * 5),
            Billing_Frequency__c = 'Annual', Expiration_Date__c = Date.today().addDays(45),
            Order_Status__c = 'Draft');
        if (st == 'Presented') { q.Order_Status__c = 'Sent'; }
        if (st == 'Accepted') {
            q.Primary__c = true; q.Order_Status__c = 'Signed'; q.Signature__c = SIG;
            q.Signed_By__c = 'Authorised Signatory'; q.Signed_Date__c = System.now().addDays(-2);
            q.Payment_Brand__c = 'Visa'; q.Payment_Last4__c = '4242'; q.Payment_Expiry__c = '04/28';
        }
        quotes.add(q);
        oppIndex.add(oi);
    }
}
insert quotes;

List<Academy_Quote_Line__c> lines = new List<Academy_Quote_Line__c>();
for (Integer i = 0; i < quotes.size(); i++) {
    Integer n = 2 + Math.mod(i, 2);
    for (Integer j = 0; j < n; j++) {
        String code = codes[Math.mod(i + j, codes.size())];
        Integer qty = (code == 'ACAD-TRAIN') ? (1 + Math.mod(j, 2)) : (5 + 5 * Math.mod(i + j, 6));
        lines.add(new Academy_Quote_Line__c(
            Quote__c = quotes[i].Id, Product2__c = prod.get(code),
            Quantity__c = qty, Seats__c = (code == 'ACAD-TRAIN') ? null : qty,
            Term_Months__c = 12, List_Unit_Price__c = price.get(code),
            Discount_Percent__c = (Math.mod(i + j, 4) * 5)));
    }
}
insert lines;
System.debug('demo accounts: ' + accts.size() + ' | quotes: ' + quotes.size() + ' | lines: ' + lines.size());
