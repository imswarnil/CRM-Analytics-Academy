@isTest
private class AcademyQuoteTriggerTest {
    @isTest
    static void onePrimaryQuotePerOpportunity() {
        Account a = new Account(Name = 'Trigger Test Co');
        insert a;
        Opportunity o = new Opportunity(
            Name = 'Trigger Test Opp', StageName = 'Prospecting',
            CloseDate = Date.today().addDays(30), AccountId = a.Id);
        insert o;

        Academy_Quote__c q1 = new Academy_Quote__c(
            Opportunity__c = o.Id, Account__c = a.Id, Status__c = 'Draft', Primary__c = true);
        insert q1;

        Academy_Quote__c q2 = new Academy_Quote__c(
            Opportunity__c = o.Id, Account__c = a.Id, Status__c = 'Draft', Primary__c = true);
        Test.startTest();
        insert q2; // should clear q1's primary flag (insert path)
        Test.stopTest();

        Map<Id, Academy_Quote__c> after1 = new Map<Id, Academy_Quote__c>([
            SELECT Id, Primary__c FROM Academy_Quote__c WHERE Opportunity__c = :o.Id]);
        System.assertEquals(false, after1.get(q1.Id).Primary__c, 'q1 should no longer be primary');
        System.assertEquals(true, after1.get(q2.Id).Primary__c, 'the newest primary wins');

        // update path: re-mark q1 primary, q2 should be cleared
        q1.Primary__c = true;
        update q1;
        Map<Id, Academy_Quote__c> after2 = new Map<Id, Academy_Quote__c>([
            SELECT Id, Primary__c FROM Academy_Quote__c WHERE Opportunity__c = :o.Id]);
        System.assertEquals(true, after2.get(q1.Id).Primary__c, 'q1 primary again');
        System.assertEquals(false, after2.get(q2.Id).Primary__c, 'q2 cleared');
    }
}
