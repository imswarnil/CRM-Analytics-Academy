@isTest
private class AcademyOrderFormControllerTest {
    @isTest
    static void returnsOrderFormAndLines() {
        Account a = new Account(Name = 'Order Form Test Co');
        insert a;
        Opportunity o = new Opportunity(
            Name = 'OF Test Opp', StageName = 'Prospecting',
            CloseDate = Date.today().addDays(30), AccountId = a.Id);
        insert o;
        Product2 p = new Product2(
            Name = 'Pro Seat', ProductCode = 'PRO-SEAT', Family = 'Academy', IsActive = true);
        insert p;
        Academy_Quote__c q = new Academy_Quote__c(
            Opportunity__c = o.Id, Account__c = a.Id, Status__c = 'Draft', Discount_Percent__c = 10);
        insert q;
        insert new Academy_Quote_Line__c(
            Quote__c = q.Id, Product2__c = p.Id, Quantity__c = 10, Seats__c = 10, Term_Months__c = 12,
            List_Unit_Price__c = 19, Discount_Percent__c = 10);

        Test.startTest();
        AcademyOrderFormController.OrderForm f = AcademyOrderFormController.getOrderForm(q.Id);
        List<AcademyOrderFormController.Line> lines = AcademyOrderFormController.getLines(q.Id);
        Test.stopTest();

        System.assertEquals('Order Form Test Co', f.account, 'account name resolved');
        System.assertEquals('Draft', f.status, 'status carried through');
        System.assertEquals(1, f.lines.size(), 'one line on the form');
        System.assertEquals(1, lines.size(), 'one line from getLines');
        System.assertEquals(10, lines[0].quantity, 'quantity carried through');
        System.assertEquals('Pro Seat', lines[0].product, 'standard product name resolved');
        System.assertEquals(0, AcademyOrderFormController.getLines(a.Id).size(),
            'no lines for an unrelated id');
    }
}
