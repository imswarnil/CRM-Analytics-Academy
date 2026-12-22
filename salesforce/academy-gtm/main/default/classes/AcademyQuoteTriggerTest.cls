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

    @isTest
    static void acceptingAQuoteCreatesAnAgreement() {
        Account a = new Account(Name = 'Agreement Co');
        insert a;
        Academy_Quote__c q = new Academy_Quote__c(Account__c = a.Id, Status__c = 'Draft', Billing_Frequency__c = 'Annual');
        insert q;
        System.assertEquals(0, [SELECT COUNT() FROM Contract WHERE AccountId = :a.Id], 'no agreement yet');

        Test.startTest();
        q.Primary__c = true;
        q.Status__c = 'Accepted';
        update q;
        Test.stopTest();

        List<Contract> made = [SELECT Id, AccountId, Status, ContractTerm, Academy_Quote__c FROM Contract WHERE Academy_Quote__c = :q.Id];
        System.assertEquals(1, made.size(), 'an agreement was drafted');
        System.assertEquals(a.Id, made[0].AccountId, 'on the quote account');
        System.assertEquals(12, made[0].ContractTerm, 'annual term');
        Academy_Quote__c linked = [SELECT Agreement__c FROM Academy_Quote__c WHERE Id = :q.Id];
        System.assertEquals(made[0].Id, linked.Agreement__c, 'quote links its agreement');

        // accepting again must not create a second agreement
        update new Academy_Quote__c(Id = q.Id, Notes__c = 'touch');
        System.assertEquals(1, [SELECT COUNT() FROM Contract WHERE Academy_Quote__c = :q.Id], 'still one agreement');
    }
}
