/**
 * Data for the Sales home cockpit: KPI tiles, an open-pipeline-by-stage
 * breakdown and the top open deals, for a scope (my / all) and a period
 * (this quarter / this year). Read-only, cacheable.
 */
public with sharing class AcademySalesCockpit {
    public class Kpi {
        @AuraEnabled public String label;
        @AuraEnabled public Decimal value;
        @AuraEnabled public String format; // currency | number | percent
        @AuraEnabled public String sub;
    }
    public class Stage {
        @AuraEnabled public String name;
        @AuraEnabled public Decimal amount;
        @AuraEnabled public Integer count;
        @AuraEnabled public Decimal pct;
    }
    public class Deal {
        @AuraEnabled public String id;
        @AuraEnabled public String name;
        @AuraEnabled public String account;
        @AuraEnabled public Decimal amount;
        @AuraEnabled public String stage;
        @AuraEnabled public Date closeDate;
    }
    public class Cockpit {
        @AuraEnabled public List<Kpi> kpis = new List<Kpi>();
        @AuraEnabled public List<Stage> stages = new List<Stage>();
        @AuraEnabled public List<Deal> topDeals = new List<Deal>();
    }

    @AuraEnabled(cacheable=true)
    public static Cockpit load(String scope, String period) {
        String lit = (period == 'year') ? 'THIS_YEAR' : 'THIS_QUARTER';
        Id uid = UserInfo.getUserId();
        String mine = (scope == 'me') ? ' AND OwnerId = :uid' : '';

        Cockpit c = new Cockpit();

        // Open pipeline (count + amount) for the period
        Decimal openAmt = 0;
        Integer openCnt = 0;
        for (AggregateResult ar : Database.query(
                'SELECT SUM(Amount) amt, COUNT(Id) cnt FROM Opportunity ' +
                'WHERE IsClosed = false AND CloseDate = ' + lit + mine)) {
            openAmt = (Decimal) (ar.get('amt') == null ? 0 : ar.get('amt'));
            openCnt = (Integer) ar.get('cnt');
        }

        // Weighted pipeline (expected revenue) for the period
        Decimal weighted = 0;
        for (AggregateResult ar : Database.query(
                'SELECT SUM(ExpectedRevenue) amt FROM Opportunity ' +
                'WHERE IsClosed = false AND CloseDate = ' + lit + mine)) {
            weighted = (Decimal) (ar.get('amt') == null ? 0 : ar.get('amt'));
        }

        // Closed won / lost for the period
        Decimal wonAmt = 0;
        Integer wonCnt = 0;
        Integer closedCnt = 0;
        for (AggregateResult ar : Database.query(
                'SELECT IsWon won, SUM(Amount) amt, COUNT(Id) cnt FROM Opportunity ' +
                'WHERE IsClosed = true AND CloseDate = ' + lit + mine + ' GROUP BY IsWon')) {
            Boolean won = (Boolean) ar.get('won');
            Integer cnt = (Integer) ar.get('cnt');
            closedCnt += cnt;
            if (won) {
                wonAmt = (Decimal) (ar.get('amt') == null ? 0 : ar.get('amt'));
                wonCnt = cnt;
            }
        }
        Decimal winRate = closedCnt > 0 ? (Decimal) wonCnt / closedCnt * 100 : 0;
        Decimal avgDeal = wonCnt > 0 ? wonAmt / wonCnt : 0;

        c.kpis.add(kpi('Open pipeline', openAmt, 'currency', openCnt + ' open deals'));
        c.kpis.add(kpi('Weighted', weighted, 'currency', 'expected revenue'));
        c.kpis.add(kpi('Closed won', wonAmt, 'currency', wonCnt + ' deals'));
        c.kpis.add(kpi('Win rate', winRate.setScale(0), 'percent', wonCnt + ' of ' + closedCnt + ' closed'));
        c.kpis.add(kpi('Avg deal size', avgDeal.setScale(0), 'currency', 'won this period'));

        // Open pipeline by stage
        for (AggregateResult ar : Database.query(
                'SELECT StageName stg, SUM(Amount) amt, COUNT(Id) cnt FROM Opportunity ' +
                'WHERE IsClosed = false AND CloseDate = ' + lit + mine +
                ' GROUP BY StageName ORDER BY SUM(Amount) DESC')) {
            Stage s = new Stage();
            s.name = (String) ar.get('stg');
            s.amount = (Decimal) (ar.get('amt') == null ? 0 : ar.get('amt'));
            s.count = (Integer) ar.get('cnt');
            s.pct = openAmt > 0 ? (s.amount / openAmt * 100).setScale(0) : 0;
            c.stages.add(s);
        }

        // Top open deals
        for (Opportunity o : Database.query(
                'SELECT Id, Name, Account.Name, Amount, StageName, CloseDate FROM Opportunity ' +
                'WHERE IsClosed = false AND CloseDate = ' + lit + mine +
                ' ORDER BY Amount DESC NULLS LAST LIMIT 5')) {
            Deal d = new Deal();
            d.id = o.Id;
            d.name = o.Name;
            d.account = o.Account != null ? o.Account.Name : '';
            d.amount = o.Amount;
            d.stage = o.StageName;
            d.closeDate = o.CloseDate;
            c.topDeals.add(d);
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
}
