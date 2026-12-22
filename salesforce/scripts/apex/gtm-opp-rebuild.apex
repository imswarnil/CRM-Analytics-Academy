// Coherent opportunity line items on the Academy catalogue only:
// 1) remove stock-product lines + stock products, 2) normalise every opp to the
// standard price book, 3) add Academy-product lines to every opportunity.
delete [SELECT Id FROM OpportunityLineItem];
delete [SELECT Id FROM Product2 WHERE Family != 'Academy' OR Family = null];

Id std = [SELECT Id FROM Pricebook2 WHERE IsStandard = true LIMIT 1].Id;
List<Opportunity> opps = [SELECT Id, Pricebook2Id FROM Opportunity];
List<Opportunity> fix = new List<Opportunity>();
for (Opportunity o : opps) { if (o.Pricebook2Id != std) fix.add(new Opportunity(Id = o.Id, Pricebook2Id = std)); }
if (!fix.isEmpty()) update fix;

List<Id> pbeIds = new List<Id>();
Map<Id, Decimal> price = new Map<Id, Decimal>();
for (PricebookEntry p : [SELECT Id, UnitPrice FROM PricebookEntry
                         WHERE Pricebook2Id = :std AND IsActive = true
                           AND Product2.IsActive = true AND Product2.Family = 'Academy' AND UnitPrice > 0
                         ORDER BY UnitPrice]) {
    pbeIds.add(p.Id); price.put(p.Id, p.UnitPrice);
}

List<OpportunityLineItem> lines = new List<OpportunityLineItem>();
for (Integer i = 0; i < opps.size(); i++) {
    Integer n = 1 + Math.mod(i, 3);
    for (Integer j = 0; j < n; j++) {
        Id pbe = pbeIds[Math.mod(i + j, pbeIds.size())];
        Integer qty = 5 + 5 * Math.mod(i + j, 6);
        lines.add(new OpportunityLineItem(OpportunityId = opps[i].Id, PricebookEntryId = pbe,
            Quantity = qty, UnitPrice = price.get(pbe)));
    }
}
insert lines;
System.debug('opps normalised: ' + fix.size() + ' | Academy lines added: ' + lines.size() + ' on opps: ' + opps.size());
