// Seed 30 monthly GTM snapshots (Jan 2024 -> Jun 2026) with an upward trend:
// as lead scoring sharpened targeting, avg score, hot-lead count, pipeline,
// MRR and win rate all climb -- the "why scoring matters" story to chart.
delete [SELECT Id FROM Academy_Score_Snapshot__c];
List<Academy_Score_Snapshot__c> rows = new List<Academy_Score_Snapshot__c>();
Date start = Date.newInstance(2024, 1, 1);
for (Integer i = 0; i < 30; i++) {
    Decimal t = i / 29.0;
    Integer wob = Math.mod(i, 4);
    rows.add(new Academy_Score_Snapshot__c(
        Snapshot_Month__c = start.addMonths(i),
        Avg_Lead_Score__c = 38 + 24 * t + Math.mod(i, 3),
        Hot_Leads__c = 8 + 34 * t + wob,
        Warm_Leads__c = 20 + 16 * t,
        New_Leads__c = 42 + 95 * t + wob * 3,
        Open_Pipeline__c = 60000 + 260000 * t,
        Won_Amount__c = 8000 + 64000 * t,
        MRR__c = 3000 + 25000 * t,
        Win_Rate__c = 18 + 22 * t
    ));
}
insert rows;
System.debug('snapshots: ' + rows.size() + ' from ' + rows[0].Snapshot_Month__c + ' to ' + rows[rows.size()-1].Snapshot_Month__c);
