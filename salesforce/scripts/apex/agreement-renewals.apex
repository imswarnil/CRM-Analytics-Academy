// Populate renewal data on the agreements (Contracts) and activate most of
// them, so the agreement layout, renewal list views and CPQ home have content.
List<Contract> cs = [
    SELECT Id, StartDate, ContractTerm, EndDate, Status, Academy_Quote__r.Grand_Total__c
    FROM Contract ORDER BY CreatedDate
];
Integer i = 0;
for (Contract c : cs) {
    Decimal gt = (c.Academy_Quote__r != null) ? c.Academy_Quote__r.Grand_Total__c : null;
    c.Annual_Value__c = (gt != null && gt > 0) ? gt : 6000 + Math.mod(i, 5) * 3000;
    c.Auto_Renew__c = (Math.mod(i, 2) == 0);
    if (i == 0) c.Renewal_Status__c = 'Renewed';
    else if (Math.mod(i, 3) == 0) c.Renewal_Status__c = 'In Progress';
    else c.Renewal_Status__c = 'Not Started';
    if (c.EndDate != null) c.Renewal_Notice_Date__c = c.EndDate.addDays(-30);
    i++;
}
update cs;

// Activate the first 7 agreements (partial-success so demo data is resilient)
List<Contract> toAct = new List<Contract>();
i = 0;
for (Contract c : cs) { if (i < 7) toAct.add(new Contract(Id = c.Id, Status = 'Activated')); i++; }
Database.SaveResult[] rs = Database.update(toAct, false);
Integer ok = 0;
for (Database.SaveResult r : rs) if (r.isSuccess()) ok++;
System.debug('agreements: ' + cs.size() + ', activated: ' + ok + ' of ' + toAct.size());
