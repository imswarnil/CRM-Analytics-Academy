public with sharing class AcademyRecordViz {

    // ---- shapes the LWC renders ----
    public class Tile {
        @AuraEnabled public String label;
        @AuraEnabled public String value;
        @AuraEnabled public String sub;
        public Tile(String l, String v, String s) { label = l; value = v; sub = s; }
    }
    public class Bar {
        @AuraEnabled public String label;
        @AuraEnabled public Decimal pct;
        @AuraEnabled public String display;
        public Bar(String l, Decimal p, String d) { label = l; pct = p; display = d; }
    }
    public class Viz {
        @AuraEnabled public List<Tile> tiles = new List<Tile>();
        @AuraEnabled public List<Bar> bars = new List<Bar>();
        @AuraEnabled public List<String> notes = new List<String>();
        @AuraEnabled public String barTitle;
        @AuraEnabled public String caption;
    }

    static String usd(Decimal n) {
        if (n == null) n = 0;
        if (n >= 1000000) return '$' + (n / 1000000).setScale(1) + 'M';
        if (n >= 1000) return '$' + (n / 1000).setScale(1) + 'K';
        return '$' + n.setScale(0);
    }

    static Decimal pct(Decimal part, Decimal whole) {
        return (whole != null && whole > 0) ? (part / whole * 100).setScale(0) : 0;
    }

    // ---------- Account ----------
    @AuraEnabled(cacheable=true)
    public static Viz account(Id recordId) {
        Viz v = new Viz();
        AggregateResult[] op = [SELECT COUNT(Id) c, SUM(Amount) amt FROM Opportunity WHERE AccountId = :recordId AND IsClosed = false];
        Decimal openAmt = (Decimal) op[0].get('amt');
        Integer openN = (Integer) op[0].get('c');
        Decimal won = (Decimal) [SELECT SUM(Amount) amt FROM Opportunity WHERE AccountId = :recordId AND IsWon = true][0].get('amt');
        Integer openCases = [SELECT COUNT() FROM Case WHERE AccountId = :recordId AND IsClosed = false];
        Integer allCases = [SELECT COUNT() FROM Case WHERE AccountId = :recordId];
        Integer contacts = [SELECT COUNT() FROM Contact WHERE AccountId = :recordId];
        Account a = [SELECT MRR__c, ARR__c, Seats_Purchased__c, Active_Seats__c, Health_Score__c, Org_Type__c, Account_Tier__c FROM Account WHERE Id = :recordId];

        v.tiles.add(new Tile('Open pipeline', usd(openAmt), openN + ' open deal' + (openN == 1 ? '' : 's')));
        v.tiles.add(new Tile('Won', usd(won), 'Closed-won'));
        v.tiles.add(new Tile('Open cases', String.valueOf(openCases), allCases + ' all-time'));
        v.tiles.add(new Tile('Active seats', a.Active_Seats__c != null ? a.Active_Seats__c.format() : '0',
            (a.Seats_Purchased__c != null ? a.Seats_Purchased__c.format() : '0') + ' purchased'));
        v.tiles.add(new Tile('Contacts', String.valueOf(contacts), 'Self-serve + seat'));
        v.tiles.add(new Tile('MRR', usd(a.MRR__c), a.ARR__c != null ? 'ARR ' + usd(a.ARR__c) : 'Recurring'));

        AggregateResult[] prods = [
            SELECT PricebookEntry.Product2.Name nm, SUM(TotalPrice) tp
            FROM OpportunityLineItem WHERE Opportunity.AccountId = :recordId
            GROUP BY PricebookEntry.Product2.Name ORDER BY SUM(TotalPrice) DESC LIMIT 6];
        Decimal mx = 0;
        for (AggregateResult r : prods) { Decimal tp = (Decimal) r.get('tp'); if (tp != null && tp > mx) mx = tp; }
        for (AggregateResult r : prods) {
            Decimal tp = (Decimal) r.get('tp');
            v.bars.add(new Bar((String) r.get('nm'), pct(tp, mx), usd(tp)));
        }
        v.barTitle = 'Products this account buys';
        v.caption = (a.Account_Tier__c != null ? a.Account_Tier__c + ' tier' : 'Account')
            + (a.Org_Type__c != null ? ' · ' + a.Org_Type__c : '')
            + (a.Health_Score__c != null ? ' · health ' + a.Health_Score__c.format() : '');
        return v;
    }

    // ---------- Opportunity (products on the deal) ----------
    @AuraEnabled(cacheable=true)
    public static Viz deal(Id recordId) {
        Viz v = new Viz();
        AggregateResult[] lines = [
            SELECT PricebookEntry.Product2.Name nm, SUM(TotalPrice) tp, SUM(Quantity) q
            FROM OpportunityLineItem WHERE OpportunityId = :recordId
            GROUP BY PricebookEntry.Product2.Name ORDER BY SUM(TotalPrice) DESC];
        Decimal total = 0, mx = 0;
        for (AggregateResult r : lines) {
            Decimal tp = (Decimal) r.get('tp');
            if (tp != null) { total += tp; if (tp > mx) mx = tp; }
        }
        v.tiles.add(new Tile('Deal value', usd(total), lines.size() + ' product' + (lines.size() == 1 ? '' : 's')));
        for (AggregateResult r : lines) {
            Decimal tp = (Decimal) r.get('tp');
            Decimal q = (Decimal) r.get('q');
            v.bars.add(new Bar((String) r.get('nm'), pct(tp, mx), usd(tp) + ' · ' + (q != null ? q.setScale(0).format() : '0') + ' units'));
        }
        v.barTitle = 'Products on this deal';
        v.caption = 'What this opportunity is actually selling — not a global chart.';
        return v;
    }

    // ---------- Lead (score and why it matters) ----------
    @AuraEnabled(cacheable=true)
    public static Viz lead(Id recordId) {
        Viz v = new Viz();
        Lead l = [SELECT Lead_Score__c, Lead_Grade__c, Priority_Score__c, Lifecycle_Stage__c,
                  Product_Interest__c, Academy_Interest__c, Motion__c, Traffic_Source__c, Status FROM Lead WHERE Id = :recordId];
        Decimal score = l.Lead_Score__c != null ? l.Lead_Score__c : 0;
        v.tiles.add(new Tile('Lead score', score.setScale(0) + ' / 100', 'Grade ' + (l.Lead_Grade__c != null ? l.Lead_Grade__c : '—')));
        v.tiles.add(new Tile('Stage', l.Lifecycle_Stage__c != null ? l.Lifecycle_Stage__c : l.Status, 'Lifecycle'));
        String interest = l.Product_Interest__c != null ? l.Product_Interest__c : (l.Academy_Interest__c != null ? l.Academy_Interest__c : '—');
        v.tiles.add(new Tile('Interest', interest, 'Product fit'));

        v.bars.add(new Bar('Overall score', pct(score, 100), score.setScale(0) + ' / 100'));
        if (l.Priority_Score__c != null) v.bars.add(new Bar('Priority', pct(l.Priority_Score__c, 100), l.Priority_Score__c.setScale(0) + ' / 100'));
        v.barTitle = 'This lead\'s score';

        if (String.isNotBlank(l.Lifecycle_Stage__c)) v.notes.add('Stage: ' + l.Lifecycle_Stage__c);
        if (String.isNotBlank(l.Product_Interest__c)) v.notes.add('Wants: ' + l.Product_Interest__c);
        if (String.isNotBlank(l.Motion__c)) v.notes.add('Motion: ' + l.Motion__c);
        if (String.isNotBlank(l.Traffic_Source__c)) v.notes.add('Source: ' + l.Traffic_Source__c);

        v.caption = 'Score = fit + engagement. Work grade A and B first; it is the single best predictor of who converts.';
        return v;
    }

    // ---------- Campaign (members and sourced pipeline) ----------
    @AuraEnabled(cacheable=true)
    public static Viz campaign(Id recordId) {
        Viz v = new Viz();
        Integer members = [SELECT COUNT() FROM CampaignMember WHERE CampaignId = :recordId];
        Integer responded = [SELECT COUNT() FROM CampaignMember WHERE CampaignId = :recordId AND HasResponded = true];
        AggregateResult[] opp = [SELECT COUNT(Id) c, SUM(Amount) amt FROM Opportunity WHERE CampaignId = :recordId];
        Integer oppN = (Integer) opp[0].get('c');
        Decimal amt = (Decimal) opp[0].get('amt');
        v.tiles.add(new Tile('Members', String.valueOf(members), responded + ' responded'));
        v.tiles.add(new Tile('Response rate', pct(responded, members) + '%', 'Of all members'));
        v.tiles.add(new Tile('Sourced pipeline', usd(amt), oppN + ' opportunit' + (oppN == 1 ? 'y' : 'ies')));
        AggregateResult[] byStatus = [SELECT Status s, COUNT(Id) c FROM CampaignMember WHERE CampaignId = :recordId GROUP BY Status ORDER BY COUNT(Id) DESC];
        Decimal mx = 0;
        for (AggregateResult r : byStatus) { Integer c = (Integer) r.get('c'); if (c > mx) mx = c; }
        for (AggregateResult r : byStatus) {
            Integer c = (Integer) r.get('c');
            String s = (String) r.get('s');
            v.bars.add(new Bar(s != null ? s : 'Sent', pct(c, mx), String.valueOf(c)));
        }
        v.barTitle = 'Members by status';
        v.caption = 'Response rate and sourced pipeline tell you whether this campaign earned its budget.';
        return v;
    }
}
