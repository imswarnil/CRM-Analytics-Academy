/**
 * Data for the CPQ home cockpit: agreement/ARR/renewal/quote KPIs, open quotes
 * by status, agreements up for renewal and the largest open quotes. Read-only.
 */
public with sharing class AcademyCpqCockpit {
    public class Kpi {
        @AuraEnabled public String label;
        @AuraEnabled public Decimal value;
        @AuraEnabled public String format;
        @AuraEnabled public String sub;
    }
    public class Stage {
        @AuraEnabled public String name;
        @AuraEnabled public Decimal amount;
        @AuraEnabled public Integer count;
        @AuraEnabled public Decimal pct;
    }
    public class Renewal {
        @AuraEnabled public String id;
        @AuraEnabled public String name;
        @AuraEnabled public String account;
        @AuraEnabled public Decimal value;
        @AuraEnabled public Date endDate;
        @AuraEnabled public String status;
    }
    public class QuoteRow {
        @AuraEnabled public String id;
        @AuraEnabled public String name;
        @AuraEnabled public String account;
        @AuraEnabled public Decimal total;
        @AuraEnabled public String status;
    }
    public class Cockpit {
        @AuraEnabled public List<Kpi> kpis = new List<Kpi>();
        @AuraEnabled public List<Stage> quoteStages = new List<Stage>();
        @AuraEnabled public List<Renewal> renewals = new List<Renewal>();
        @AuraEnabled public List<QuoteRow> openQuotes = new List<QuoteRow>();
    }

    private static final Set<String> CLOSED_QUOTE = new Set<String>{ 'Accepted', 'Declined', 'Expired' };

    @AuraEnabled(cacheable=true)
    public static Cockpit load() {
        Cockpit c = new Cockpit();

        // Agreements + ARR
        Integer activeAgreements = 0;
        Decimal arr = 0;
        for (AggregateResult ar : [
                SELECT COUNT(Id) cnt, SUM(Annual_Value__c) amt
                FROM Contract WHERE Status = 'Activated']) {
            activeAgreements = (Integer) ar.get('cnt');
            arr = (Decimal) (ar.get('amt') == null ? 0 : ar.get('amt'));
        }

        Integer renewalsDue = [
            SELECT COUNT() FROM Contract
            WHERE Status = 'Activated' AND Renewal_Status__c IN ('Not Started', 'In Progress')
            AND EndDate = NEXT_N_DAYS:120];

        Integer openQuoteCount = 0;
        Decimal openQuoteValue = 0;
        for (AggregateResult ar : [
                SELECT COUNT(Id) cnt, SUM(Grand_Total__c) amt
                FROM Academy_Quote__c WHERE Status__c NOT IN :CLOSED_QUOTE]) {
            openQuoteCount = (Integer) ar.get('cnt');
            openQuoteValue = (Decimal) (ar.get('amt') == null ? 0 : ar.get('amt'));
        }

        Integer pending = [SELECT COUNT() FROM Academy_Quote__c WHERE Approval_Status__c = 'Pending'];

        c.kpis.add(kpi('Active agreements', activeAgreements, 'number', 'live contracts'));
        c.kpis.add(kpi('ARR', arr, 'currency', 'annual recurring'));
        c.kpis.add(kpi('Renewals due', renewalsDue, 'number', 'within 120 days'));
        c.kpis.add(kpi('Open quotes', openQuoteCount, 'number', fmtShort(openQuoteValue) + ' in flight'));
        c.kpis.add(kpi('Pending approval', pending, 'number', 'awaiting deal desk'));

        // Open quotes by status
        for (AggregateResult ar : [
                SELECT Status__c stg, COUNT(Id) cnt, SUM(Grand_Total__c) amt
                FROM Academy_Quote__c WHERE Status__c NOT IN :CLOSED_QUOTE
                GROUP BY Status__c ORDER BY COUNT(Id) DESC]) {
            Stage s = new Stage();
            s.name = (String) ar.get('stg');
            s.count = (Integer) ar.get('cnt');
            s.amount = (Decimal) (ar.get('amt') == null ? 0 : ar.get('amt'));
            s.pct = openQuoteCount > 0 ? ((Decimal) s.count / openQuoteCount * 100).setScale(0) : 0;
            c.quoteStages.add(s);
        }

        // Agreements up for renewal
        for (Contract ct : [
                SELECT Id, ContractNumber, Account.Name, Annual_Value__c, EndDate, Renewal_Status__c
                FROM Contract
                WHERE Status = 'Activated' AND Renewal_Status__c IN ('Not Started', 'In Progress')
                ORDER BY EndDate ASC NULLS LAST LIMIT 5]) {
            Renewal r = new Renewal();
            r.id = ct.Id;
            r.name = ct.ContractNumber;
            r.account = ct.Account != null ? ct.Account.Name : '';
            r.value = ct.Annual_Value__c;
            r.endDate = ct.EndDate;
            r.status = ct.Renewal_Status__c;
            c.renewals.add(r);
        }

        // Largest open quotes
        for (Academy_Quote__c q : [
                SELECT Id, Name, Account__r.Name, Grand_Total__c, Status__c
                FROM Academy_Quote__c WHERE Status__c NOT IN :CLOSED_QUOTE
                ORDER BY Grand_Total__c DESC NULLS LAST LIMIT 5]) {
            QuoteRow qr = new QuoteRow();
            qr.id = q.Id;
            qr.name = q.Name;
            qr.account = q.Account__r != null ? q.Account__r.Name : '';
            qr.total = q.Grand_Total__c;
            qr.status = q.Status__c;
            c.openQuotes.add(qr);
        }
        return c;
    }

    private static Kpi kpi(String label, Decimal value, String format, String sub) {
        Kpi k = new Kpi();
        k.label = label;
        k.value = value == null ? 0 : value;
        k.format = format;
        k.sub = sub;
        return k;
    }

    private static String fmtShort(Decimal n) {
        if (n == null) n = 0;
        if (Math.abs(n) >= 1000) return '$' + (n / 1000).setScale(0) + 'K';
        return '$' + n.setScale(0);
    }
}
