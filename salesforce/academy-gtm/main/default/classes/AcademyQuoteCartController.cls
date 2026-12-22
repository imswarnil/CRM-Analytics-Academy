/**
 * Server side for the quote cart, the quote email composer and the insights
 * panel. Reads the Academy product catalogue (standard Product2 + standard
 * pricebook), adds configured line items to a quote, logs a quote email as an
 * activity, and returns rule-based deal insights for a quote or an opportunity.
 */
public with sharing class AcademyQuoteCartController {

    // ---------- Catalogue ----------
    public class CatalogItem {
        @AuraEnabled public Id productId;
        @AuraEnabled public String name;
        @AuraEnabled public String code;
        @AuraEnabled public String family;
        @AuraEnabled public Decimal unitPrice;
    }

    @AuraEnabled(cacheable=true)
    public static List<CatalogItem> getCatalog() {
        List<CatalogItem> out = new List<CatalogItem>();
        for (PricebookEntry pbe : [
            SELECT Product2Id, Product2.Name, Product2.ProductCode, Product2.Family, UnitPrice
            FROM PricebookEntry
            WHERE Pricebook2.IsStandard = true AND IsActive = true
              AND Product2.IsActive = true AND Product2.Family = 'Academy'
            ORDER BY UnitPrice ASC
        ]) {
            CatalogItem c = new CatalogItem();
            c.productId = pbe.Product2Id;
            c.name = pbe.Product2.Name;
            c.code = pbe.Product2.ProductCode;
            c.family = pbe.Product2.Family;
            c.unitPrice = pbe.UnitPrice;
            out.add(c);
        }
        return out;
    }

    // ---------- Shared quote context (cart + email) ----------
    public class QuoteContext {
        @AuraEnabled public Id quoteId;
        @AuraEnabled public String quoteName;
        @AuraEnabled public Id accountId;
        @AuraEnabled public String accountName;
        @AuraEnabled public String status;
        @AuraEnabled public String orderStatus;
        @AuraEnabled public Decimal grandTotal;
        @AuraEnabled public Decimal discountPct;
        @AuraEnabled public Date expiration;
        @AuraEnabled public String recipientName;
        @AuraEnabled public String recipientEmail;
        @AuraEnabled public String preparedBy;
    }

    @AuraEnabled(cacheable=true)
    public static QuoteContext getQuoteContext(Id quoteId) {
        Academy_Quote__c q = [
            SELECT Id, Name, Account__c, Account__r.Name, Status__c, Order_Status__c,
                   Grand_Total__c, Discount_Percent__c, Expiration_Date__c, Prepared_By__r.Name
            FROM Academy_Quote__c WHERE Id = :quoteId LIMIT 1
        ];
        QuoteContext c = new QuoteContext();
        c.quoteId = q.Id;
        c.quoteName = q.Name;
        c.accountId = q.Account__c;
        c.accountName = q.Account__r != null ? q.Account__r.Name : '';
        c.status = q.Status__c;
        c.orderStatus = q.Order_Status__c;
        c.grandTotal = q.Grand_Total__c;
        c.discountPct = q.Discount_Percent__c;
        c.expiration = q.Expiration_Date__c;
        c.preparedBy = q.Prepared_By__r != null ? q.Prepared_By__r.Name : '';
        if (q.Account__c != null) {
            List<Contact> cons = [
                SELECT Name, Email FROM Contact
                WHERE AccountId = :q.Account__c AND Email != null
                ORDER BY CreatedDate ASC LIMIT 1
            ];
            if (!cons.isEmpty()) {
                c.recipientName = cons[0].Name;
                c.recipientEmail = cons[0].Email;
            }
        }
        return c;
    }

    // ---------- Add configured lines from the cart ----------
    public class LineInput {
        @AuraEnabled public Id productId;
        @AuraEnabled public Decimal listPrice;
        @AuraEnabled public Decimal quantity;
        @AuraEnabled public Decimal seats;
        @AuraEnabled public Decimal termMonths;
        @AuraEnabled public Decimal discountPercent;
    }

    @AuraEnabled
    public static Integer addLines(Id quoteId, List<LineInput> items) {
        if (items == null || items.isEmpty()) {
            return 0;
        }
        List<Academy_Quote_Line__c> rows = new List<Academy_Quote_Line__c>();
        for (LineInput it : items) {
            rows.add(new Academy_Quote_Line__c(
                Quote__c = quoteId,
                Product2__c = it.productId,
                Quantity__c = it.quantity,
                Seats__c = it.seats,
                Term_Months__c = it.termMonths,
                List_Unit_Price__c = it.listPrice,
                Discount_Percent__c = it.discountPercent
            ));
        }
        insert rows;
        return rows.size();
    }

    // ---------- Start a cart: create a draft quote for an account/opportunity ----------
    @AuraEnabled
    public static Id startQuote(Id accountId, Id opportunityId) {
        if (accountId == null && opportunityId != null) {
            Opportunity o = [SELECT AccountId FROM Opportunity WHERE Id = :opportunityId];
            accountId = o.AccountId;
        }
        Academy_Quote__c q = new Academy_Quote__c(
            Account__c = accountId,
            Opportunity__c = opportunityId,
            Status__c = 'Draft',
            Order_Status__c = 'Draft',
            Primary__c = opportunityId != null,
            Expiration_Date__c = Date.today().addDays(30)
        );
        insert q;
        return q.Id;
    }

    // ---------- Log a quote email as an activity (demo send) ----------
    @AuraEnabled
    public static void logEmail(Id quoteId, String toAddress, String subject, String body) {
        String subj = String.isBlank(subject) ? 'Quote email' : subject;
        String descr = 'To: ' + toAddress + '\n\n' + body;
        Task t = new Task(Subject = subj, Description = descr, Status = 'Completed', ActivityDate = Date.today());
        try {
            t.WhatId = quoteId;
            insert t;
        } catch (Exception e) {
            insert new Task(
                Subject = subj,
                Description = descr + '\n\n[Quote: ' + quoteId + ']',
                Status = 'Completed',
                ActivityDate = Date.today()
            );
        }
        update new Academy_Quote__c(Id = quoteId, Order_Status__c = 'Sent');
    }

    // ---------- Rule-based insights (quote or opportunity) ----------
    public class Insights {
        @AuraEnabled public Integer healthScore;
        @AuraEnabled public String healthLabel;
        @AuraEnabled public String healthVariant;
        @AuraEnabled public List<String> signals;
        @AuraEnabled public String nextAction;
        @AuraEnabled public String upsell;
        @AuraEnabled public String draftSubject;
        @AuraEnabled public String draftBody;
    }

    @AuraEnabled(cacheable=true)
    public static Insights getInsights(Id recordId, String objectApiName) {
        Insights ins = new Insights();
        ins.signals = new List<String>();
        if (objectApiName == 'Opportunity') {
            fillOpportunity(ins, recordId);
        } else {
            fillQuote(ins, recordId);
        }
        ins.healthScore = (Integer) Math.min(100, Math.max(0, ins.healthScore));
        ins.healthVariant = ins.healthScore >= 60 ? 'strong' : (ins.healthScore >= 30 ? 'warm' : 'cold');
        return ins;
    }

    private static void fillOpportunity(Insights ins, Id recordId) {
        Opportunity o = [
            SELECT Id, Name, Amount, StageName, CloseDate, Probability, IsClosed, IsWon, Account.Name
            FROM Opportunity WHERE Id = :recordId LIMIT 1
        ];
        String acct = o.Account != null ? o.Account.Name : 'the customer';
        Integer score = o.Probability != null ? o.Probability.intValue() : 40;
        if (o.IsClosed && o.IsWon) {
            score = 100;
            ins.healthLabel = 'Won';
            ins.nextAction = 'Provision seats and schedule onboarding.';
        } else if (o.IsClosed) {
            score = 5;
            ins.healthLabel = 'Lost';
            ins.nextAction = 'Log the loss reason and set a re-engage date.';
        } else {
            ins.healthLabel = 'Open';
            if (o.CloseDate != null && o.CloseDate < Date.today()) {
                score -= 25;
                ins.signals.add('Close date is in the past — re-forecast the deal.');
            } else if (o.CloseDate != null) {
                ins.signals.add('Closes in ' + Date.today().daysBetween(o.CloseDate) + ' days.');
            }
            if (o.Amount == null || o.Amount == 0) {
                score -= 10;
                ins.signals.add('No amount set — add products to size the deal.');
            }
            ins.nextAction = stageAction(o.StageName);
        }
        ins.healthScore = score;
        ins.signals.add('Stage: ' + (o.StageName == null ? '—' : o.StageName)
            + (o.Probability != null ? ' (' + o.Probability.intValue() + '%)' : ''));
        Decimal amt = o.Amount == null ? 0 : o.Amount;
        ins.upsell = amt < 2000 ? 'Pro Yearly — upgrade individual learners to an annual plan.'
            : (amt < 10000 ? 'Team Seats — convert to a company plan with volume pricing.'
            : 'Cohort Training — add instructor-led delivery for the team.');
        ins.draftSubject = 'Next steps on ' + o.Name;
        ins.draftBody = 'Hi,\n\nThank you for your time on ' + o.Name + '. '
            + 'Based on where we are, the next step is: ' + ins.nextAction + '\n\n'
            + 'I would also suggest ' + ins.upsell + '\n\n'
            + 'Happy to walk ' + acct + ' through the details whenever works.\n\nBest regards';
    }

    private static void fillQuote(Insights ins, Id recordId) {
        Academy_Quote__c q = [
            SELECT Id, Name, Status__c, Discount_Percent__c, Grand_Total__c,
                   Expiration_Date__c, Account__r.Name
            FROM Academy_Quote__c WHERE Id = :recordId LIMIT 1
        ];
        String acct = q.Account__r != null ? q.Account__r.Name : 'the customer';
        String st = q.Status__c == null ? 'Draft' : q.Status__c;
        Integer score = st == 'Accepted' ? 95
            : (st == 'Presented' ? 60 : (st == 'Declined' ? 10 : (st == 'Expired' ? 15 : 35)));
        ins.healthLabel = st;
        if (q.Expiration_Date__c != null && q.Expiration_Date__c < Date.today() && st != 'Accepted') {
            score -= 20;
            ins.signals.add('Quote has expired — extend the expiration date.');
        }
        if (q.Discount_Percent__c != null && q.Discount_Percent__c > 40) {
            ins.signals.add('Discount near the policy cap — confirm VP approval.');
        } else if (q.Discount_Percent__c != null && q.Discount_Percent__c > 25) {
            ins.signals.add('Discount above 25% — needs manager approval.');
        }
        if (q.Grand_Total__c == null || q.Grand_Total__c == 0) {
            score -= 10;
            ins.signals.add('No line items yet — build the quote in the cart.');
        }
        ins.healthScore = score;
        ins.nextAction = st == 'Accepted' ? 'Provision seats and start the subscription.'
            : (st == 'Presented' ? 'Follow up with the buyer and capture a signature.'
            : (st == 'Declined' ? 'Recap objections and re-scope a smaller plan.'
            : 'Add products in the cart, then present the quote.'));
        ins.upsell = 'Add Team Seats or a Cohort Training add-on to grow the deal.';
        ins.draftSubject = 'Your CRM Analytics Academy quote ' + q.Name;
        ins.draftBody = 'Hi,\n\nPlease find your quote ' + q.Name + ' for ' + acct + '. '
            + ins.nextAction + '\n\nLet me know if you would like to adjust seats or term, '
            + 'and I can turn it around the same day.\n\nBest regards';
    }

    private static String stageAction(String stage) {
        if (stage == null) {
            return 'Advance to the next stage.';
        }
        if (stage == 'Prospecting' || stage == 'Qualification') {
            return 'Confirm budget and the decision-maker, then send a quote.';
        }
        if (stage == 'Needs Analysis' || stage == 'Value Proposition' || stage == 'Id. Decision Makers') {
            return 'Map seats to teams and draft a quote in the cart.';
        }
        if (stage == 'Proposal/Price Quote') {
            return 'Send the order form and set a follow-up.';
        }
        if (stage == 'Negotiation/Review') {
            return 'Confirm discount approval and lock the close date.';
        }
        return 'Advance to the next stage.';
    }
}
