@isTest
private class AcademyRecordVizTest {
    @isTest
    static void allVariants() {
        Account a = new Account(Name = 'Viz Co');
        insert a;
        Contact c = new Contact(LastName = 'Member', AccountId = a.Id);
        insert c;
        insert new Case(AccountId = a.Id, Subject = 'Help');

        Campaign camp = new Campaign(Name = 'Test Camp', IsActive = true);
        insert camp;

        Pricebook2 std = new Pricebook2(Id = Test.getStandardPricebookId(), IsActive = true);
        update std;
        Product2 p = new Product2(Name = 'Pro Monthly', IsActive = true);
        insert p;
        PricebookEntry pbe = new PricebookEntry(Pricebook2Id = Test.getStandardPricebookId(), Product2Id = p.Id, UnitPrice = 19, IsActive = true);
        insert pbe;

        Opportunity o = new Opportunity(Name = 'Deal', StageName = 'Prospecting', CloseDate = Date.today().addDays(30),
            AccountId = a.Id, CampaignId = camp.Id, Pricebook2Id = Test.getStandardPricebookId());
        insert o;
        insert new OpportunityLineItem(OpportunityId = o.Id, PricebookEntryId = pbe.Id, Quantity = 5, UnitPrice = 19);
        insert new CampaignMember(CampaignId = camp.Id, ContactId = c.Id, Status = 'Sent');

        Lead ld = new Lead(LastName = 'Scorer', Company = 'Acme', Traffic_Source__c = 'google');
        insert ld;

        Contract ct = new Contract(AccountId = a.Id, StartDate = Date.today().addDays(-300), ContractTerm = 12, Status = 'Draft');
        insert ct;
        update new Contract(Id = ct.Id, Status = 'Activated', Renewal_Status__c = 'In Progress', Annual_Value__c = 12000, Auto_Renew__c = true);

        Academy_Subscription__c sub = new Academy_Subscription__c(
            Account__c = a.Id, Status__c = 'Active', Plan__c = 'Pro Yearly', Seats__c = 10, MRR__c = 100,
            Health_Score__c = 80, Renewal_Date__c = Date.today().addDays(200),
            Start_Date__c = Date.today(), End_Date__c = Date.today().addDays(365));
        insert sub;

        Test.startTest();
        AcademyRecordViz.Viz av = AcademyRecordViz.account(a.Id);
        AcademyRecordViz.Viz dv = AcademyRecordViz.deal(o.Id);
        AcademyRecordViz.Viz lv = AcademyRecordViz.lead(ld.Id);
        AcademyRecordViz.Viz cv = AcademyRecordViz.campaign(camp.Id);
        AcademyRecordViz.Viz gv = AcademyRecordViz.agreement(ct.Id);
        AcademyRecordViz.Viz sv = AcademyRecordViz.subscription(sub.Id);
        Test.stopTest();

        System.assertEquals(6, av.tiles.size(), 'account tiles');
        System.assertNotEquals(0, dv.bars.size(), 'deal products');
        System.assertNotEquals(0, lv.bars.size(), 'lead score bars');
        System.assertNotEquals(0, lv.notes.size(), 'lead notes');
        System.assertEquals(3, cv.tiles.size(), 'campaign tiles');
        System.assertNotEquals(0, gv.bars.size(), 'agreement term bars');
        System.assertNotEquals(0, sv.bars.size(), 'subscription bars');
    }
}
