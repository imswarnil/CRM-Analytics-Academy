@isTest
private class AcademyQuoteCartControllerTest {

    @testSetup
    static void setup() {
        Account a = new Account(Name = 'Cart Test Co');
        insert a;
        insert new Contact(FirstName = 'Dana', LastName = 'Buyer', AccountId = a.Id, Email = 'dana@carttest.example');

        Product2 p = new Product2(Name = 'Pro Yearly', ProductCode = 'ACAD-PRO-Y', Family = 'Academy', IsActive = true);
        insert p;
        PricebookEntry pbe = new PricebookEntry(
            Pricebook2Id = Test.getStandardPricebookId(), Product2Id = p.Id,
            UnitPrice = 119, IsActive = true
        );
        insert pbe;

        insert new Academy_Quote__c(
            Account__c = a.Id, Status__c = 'Draft', Prepared_By__c = UserInfo.getUserId(),
            Discount_Percent__c = 0, Billing_Frequency__c = 'Annual',
            Expiration_Date__c = Date.today().addDays(30)
        );

        insert new Opportunity(
            Name = 'Cart Test Deal', AccountId = a.Id, StageName = 'Proposal/Price Quote',
            CloseDate = Date.today().addDays(20), Amount = 5000, Probability = 60
        );
    }

    @isTest
    static void catalogAndContext() {
        Academy_Quote__c q = [SELECT Id FROM Academy_Quote__c LIMIT 1];
        Test.startTest();
        List<AcademyQuoteCartController.CatalogItem> cat = AcademyQuoteCartController.getCatalog();
        AcademyQuoteCartController.QuoteContext ctx = AcademyQuoteCartController.getQuoteContext(q.Id);
        Test.stopTest();
        System.assertNotEquals(null, cat, 'getCatalog returns a list');
        System.assertEquals('dana@carttest.example', ctx.recipientEmail);
        System.assertEquals('Cart Test Co', ctx.accountName);
    }

    @isTest
    static void addLinesAndEmail() {
        Academy_Quote__c q = [SELECT Id FROM Academy_Quote__c LIMIT 1];
        Product2 p = [SELECT Id FROM Product2 WHERE ProductCode = 'ACAD-PRO-Y' LIMIT 1];
        AcademyQuoteCartController.LineInput li = new AcademyQuoteCartController.LineInput();
        li.productId = p.Id;
        li.listPrice = 119;
        li.quantity = 10;
        li.seats = 10;
        li.termMonths = 12;
        li.discountPercent = 10;

        Test.startTest();
        Integer n = AcademyQuoteCartController.addLines(q.Id, new List<AcademyQuoteCartController.LineInput>{ li });
        AcademyQuoteCartController.logEmail(q.Id, 'dana@carttest.example', 'Your quote', 'Here it is.');
        Test.stopTest();

        System.assertEquals(1, n);
        System.assertEquals(1, [SELECT COUNT() FROM Academy_Quote_Line__c WHERE Quote__c = :q.Id]);
        System.assert([SELECT COUNT() FROM Task] >= 1, 'an activity should be logged');
        Academy_Quote__c after = [SELECT Order_Status__c FROM Academy_Quote__c WHERE Id = :q.Id];
        System.assertEquals('Sent', after.Order_Status__c);
        System.assertEquals(0, AcademyQuoteCartController.addLines(q.Id, null));
    }

    @isTest
    static void startQuoteFromCart() {
        Account a = [SELECT Id FROM Account LIMIT 1];
        Opportunity o = [SELECT Id FROM Opportunity LIMIT 1];
        Test.startTest();
        Id fromAccount = AcademyQuoteCartController.startQuote(a.Id, null);
        Id fromOpp = AcademyQuoteCartController.startQuote(null, o.Id);
        Test.stopTest();
        Academy_Quote__c q1 = [SELECT Account__c, Status__c, Primary__c FROM Academy_Quote__c WHERE Id = :fromAccount];
        System.assertEquals(a.Id, q1.Account__c, 'quote on the chosen account');
        System.assertEquals('Draft', q1.Status__c);
        Academy_Quote__c q2 = [SELECT Account__c, Opportunity__c, Primary__c FROM Academy_Quote__c WHERE Id = :fromOpp];
        System.assertEquals(a.Id, q2.Account__c, 'account resolved from opportunity');
        System.assertEquals(true, q2.Primary__c, 'opportunity quote is primary');
    }

    @isTest
    static void insightsForBoth() {
        Academy_Quote__c q = [SELECT Id FROM Academy_Quote__c LIMIT 1];
        Opportunity o = [SELECT Id FROM Opportunity LIMIT 1];
        Test.startTest();
        AcademyQuoteCartController.Insights qi = AcademyQuoteCartController.getInsights(q.Id, 'Academy_Quote__c');
        AcademyQuoteCartController.Insights oi = AcademyQuoteCartController.getInsights(o.Id, 'Opportunity');
        Test.stopTest();
        System.assert(qi.healthScore >= 0 && qi.healthScore <= 100);
        System.assertNotEquals(null, qi.nextAction);
        System.assert(oi.healthScore >= 0 && oi.healthScore <= 100);
        System.assertNotEquals(null, oi.draftBody);
        System.assertNotEquals(null, oi.upsell);
    }
}
