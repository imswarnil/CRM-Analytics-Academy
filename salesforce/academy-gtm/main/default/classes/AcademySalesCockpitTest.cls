@IsTest
private class AcademySalesCockpitTest {
    @IsTest
    static void loadsCockpit() {
        Account a = new Account(Name = 'Cockpit Co');
        insert a;
        Date q = Date.today();
        insert new List<Opportunity>{
            new Opportunity(Name = 'Open A', AccountId = a.Id, StageName = 'Prospecting', Amount = 10000, CloseDate = q),
            new Opportunity(Name = 'Open B', AccountId = a.Id, StageName = 'Negotiation/Review', Amount = 20000, CloseDate = q),
            new Opportunity(Name = 'Won A', AccountId = a.Id, StageName = 'Closed Won', Amount = 15000, CloseDate = q),
            new Opportunity(Name = 'Lost A', AccountId = a.Id, StageName = 'Closed Lost', Amount = 5000, CloseDate = q)
        };

        Test.startTest();
        AcademySalesCockpit.Cockpit mine = AcademySalesCockpit.load('me', 'quarter');
        AcademySalesCockpit.Cockpit all = AcademySalesCockpit.load('all', 'year');
        Test.stopTest();

        System.assertEquals(5, mine.kpis.size(), 'five KPI tiles');
        System.assert(mine.stages.size() >= 2, 'open pipeline split by stage');
        System.assert(!all.topDeals.isEmpty(), 'top deals listed');
    }
}
