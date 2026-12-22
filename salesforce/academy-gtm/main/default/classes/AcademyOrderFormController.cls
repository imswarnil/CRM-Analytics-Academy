/**
 * Read-only data for the in-app order form LWC: the quote header and its line
 * items in one call. The component saves the signature and card-on-file back
 * through the UI API (updateRecord), so this controller only reads.
 */
public with sharing class AcademyOrderFormController {
    public class Line {
        @AuraEnabled public Id id;
        @AuraEnabled public String product;
        @AuraEnabled public Decimal quantity;
        @AuraEnabled public Decimal seats;
        @AuraEnabled public Decimal termMonths;
        @AuraEnabled public Decimal listPrice;
        @AuraEnabled public Decimal discount;
        @AuraEnabled public Decimal netPrice;
        @AuraEnabled public Decimal lineTotal;
    }

    public class OrderForm {
        @AuraEnabled public Id quoteId;
        @AuraEnabled public String quoteName;
        @AuraEnabled public String account;
        @AuraEnabled public String preparedBy;
        @AuraEnabled public String status;
        @AuraEnabled public String orderStatus;
        @AuraEnabled public String billingFrequency;
        @AuraEnabled public Date expiration;
        @AuraEnabled public Decimal subtotal;
        @AuraEnabled public Decimal discountPct;
        @AuraEnabled public Decimal totalDiscount;
        @AuraEnabled public Decimal grandTotal;
        @AuraEnabled public String notes;
        @AuraEnabled public String signature;
        @AuraEnabled public String signedBy;
        @AuraEnabled public Datetime signedDate;
        @AuraEnabled public String paymentBrand;
        @AuraEnabled public String paymentLast4;
        @AuraEnabled public String paymentExpiry;
        @AuraEnabled public List<Line> lines;
    }

    @AuraEnabled(cacheable=true)
    public static OrderForm getOrderForm(Id quoteId) {
        Academy_Quote__c q = [
            SELECT Id, Name, Account__r.Name, Prepared_By__r.Name, Status__c, Order_Status__c,
                   Billing_Frequency__c, Expiration_Date__c, Subtotal__c, Discount_Percent__c,
                   Total_Discount__c, Grand_Total__c, Notes__c, Signature__c, Signed_By__c,
                   Signed_Date__c, Payment_Brand__c, Payment_Last4__c, Payment_Expiry__c
            FROM Academy_Quote__c
            WHERE Id = :quoteId
            LIMIT 1
        ];
        OrderForm f = new OrderForm();
        f.quoteId = q.Id;
        f.quoteName = q.Name;
        f.account = q.Account__r != null ? q.Account__r.Name : '';
        f.preparedBy = q.Prepared_By__r != null ? q.Prepared_By__r.Name : '';
        f.status = q.Status__c;
        f.orderStatus = q.Order_Status__c;
        f.billingFrequency = q.Billing_Frequency__c;
        f.expiration = q.Expiration_Date__c;
        f.subtotal = q.Subtotal__c;
        f.discountPct = q.Discount_Percent__c;
        f.totalDiscount = q.Total_Discount__c;
        f.grandTotal = q.Grand_Total__c;
        f.notes = q.Notes__c;
        f.signature = q.Signature__c;
        f.signedBy = q.Signed_By__c;
        f.signedDate = q.Signed_Date__c;
        f.paymentBrand = q.Payment_Brand__c;
        f.paymentLast4 = q.Payment_Last4__c;
        f.paymentExpiry = q.Payment_Expiry__c;
        f.lines = getLines(quoteId);
        return f;
    }

    @AuraEnabled(cacheable=true)
    public static List<Line> getLines(Id quoteId) {
        List<Line> out = new List<Line>();
        for (Academy_Quote_Line__c l : [
            SELECT Id, Product2__r.Name, Quantity__c, Seats__c, Term_Months__c,
                   List_Unit_Price__c, Discount_Percent__c, Net_Unit_Price__c, Line_Subtotal__c
            FROM Academy_Quote_Line__c
            WHERE Quote__c = :quoteId
            ORDER BY CreatedDate ASC
        ]) {
            Line o = new Line();
            o.id = l.Id;
            o.product = l.Product2__r != null ? l.Product2__r.Name : '';
            o.quantity = l.Quantity__c;
            o.seats = l.Seats__c;
            o.termMonths = l.Term_Months__c;
            o.listPrice = l.List_Unit_Price__c;
            o.discount = l.Discount_Percent__c;
            o.netPrice = l.Net_Unit_Price__c;
            o.lineTotal = l.Line_Subtotal__c;
            out.add(o);
        }
        return out;
    }
}
