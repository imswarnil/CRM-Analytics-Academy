// Backfill agreements for accepted quotes that have an account but no agreement,
// spreading start dates across the past ~2 years so some agreements are active,
// some expiring (up for renewal) and some already renewed. Then set renewal
// fields and activate them, for a realistic agreement book on the CPQ home.
List<Academy_Quote__c> qs = [
    SELECT Id, Account__c, Grand_Total__c, Billing_Frequency__c
    FROM Academy_Quote__c
    WHERE Status__c = 'Accepted' AND Account__c != null AND Agreement__c = null
    LIMIT 200
];
List<Contract> newC = new List<Contract>();
Integer i = 0;
for (Academy_Quote__c q : qs) {
    Integer monthsAgo = Math.mod(i, 20) + 2; // 2..21 months ago
    newC.add(new Contract(
        AccountId = q.Account__c,
        StartDate = Date.today().addMonths(-monthsAgo),
        ContractTerm = (q.Billing_Frequency__c == 'One-time') ? 1 : 12,
        Status = 'Draft',
        Academy_Quote__c = q.Id
    ));
    i++;
}
insert newC;
for (Integer j = 0; j < qs.size(); j++) qs[j].Agreement__c = newC[j].Id;
update qs;

// Renewal fields + activation on every agreement
List<Contract> cs = [SELECT Id, StartDate, ContractTerm, EndDate, Academy_Quote__r.Grand_Total__c FROM Contract];
i = 0;
Date today = Date.today();
for (Contract c : cs) {
    Decimal gt = (c.Academy_Quote__r != null) ? c.Academy_Quote__r.Grand_Total__c : null;
    c.Annual_Value__c = (gt != null && gt > 0) ? gt : 6000 + Math.mod(i, 6) * 2500;
    c.Auto_Renew__c = (Math.mod(i, 2) == 0);
    if (c.EndDate != null) {
        c.Renewal_Notice_Date__c = c.EndDate.addDays(-30);
        Integer daysToEnd = today.daysBetween(c.EndDate);
        if (daysToEnd < -30) c.Renewal_Status__c = (Math.mod(i, 4) == 0) ? 'Churned' : 'Renewed';
        else if (daysToEnd <= 90) c.Renewal_Status__c = 'In Progress';
        else c.Renewal_Status__c = 'Not Started';
    } else {
        c.Renewal_Status__c = 'Not Started';
    }
    i++;
}
update cs;
List<Contract> act = new List<Contract>();
for (Contract c : cs) act.add(new Contract(Id = c.Id, Status = 'Activated'));
Database.SaveResult[] rs = Database.update(act, false);
Integer ok = 0; for (Database.SaveResult r : rs) if (r.isSuccess()) ok++;
System.debug('new agreements: ' + newC.size() + ', total: ' + cs.size() + ', activated: ' + ok);
