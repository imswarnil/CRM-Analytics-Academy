@IsTest
private class AcademyCpqCockpitTest {
    @IsTest
    static void loadsCpqCockpit() {
        Account a = new Account(Name = 'CPQ Co');
        insert a;
        insert new Academy_Quote__c(Account__c = a.Id, Status__c = 'Draft');
        Contract ct = new Contract(
            AccountId = a.Id,
            StartDate = Date.today().addMonths(-10),
            ContractTerm = 12,
            Status = 'Draft'
        );
        insert ct;
        update new Contract(Id = ct.Id, Status = 'Activated', Renewal_Status__c = 'In Progress', Annual_Value__c = 12000);

        Test.startTest();
        AcademyCpqCockpit.Cockpit c = AcademyCpqCockpit.load();
        Test.stopTest();

        System.assertEquals(5, c.kpis.size(), 'five CPQ KPIs');
        System.assert(c.quoteStages.size() >= 1, 'open quotes by status');
    }
}
