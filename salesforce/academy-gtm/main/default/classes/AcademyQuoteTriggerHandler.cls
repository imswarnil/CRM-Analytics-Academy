/**
 * Keeps at most one primary quote per opportunity: when a quote is marked
 * primary, any sibling primary quote on the same opportunity is un-marked.
 */
public with sharing class AcademyQuoteTriggerHandler {
    private static Boolean running = false;
    private static Boolean agreeing = false;

    /**
     * When a quote reaches Accepted, draft an agreement (standard Contract) for
     * its account and link it back on Agreement__c. The sales cycle's quote ->
     * agreement step, so an accepted quote always leaves a contract to activate.
     */
    public static void createAgreements(List<Academy_Quote__c> quotes, Map<Id, Academy_Quote__c> oldMap) {
        if (agreeing) {
            return;
        }
        List<Academy_Quote__c> toProcess = new List<Academy_Quote__c>();
        for (Academy_Quote__c q : quotes) {
            Academy_Quote__c prior = oldMap != null ? oldMap.get(q.Id) : null;
            Boolean wasAccepted = prior != null && prior.Status__c == 'Accepted';
            if (q.Status__c == 'Accepted' && !wasAccepted && q.Account__c != null && q.Agreement__c == null) {
                toProcess.add(q);
            }
        }
        if (toProcess.isEmpty()) {
            return;
        }
        List<Contract> contracts = new List<Contract>();
        for (Academy_Quote__c q : toProcess) {
            contracts.add(new Contract(
                AccountId = q.Account__c,
                StartDate = Date.today(),
                ContractTerm = q.Billing_Frequency__c == 'One-time' ? 1 : 12,
                Status = 'Draft',
                Academy_Quote__c = q.Id,
                SpecialTerms = String.isNotBlank(q.Notes__c) ? q.Notes__c : 'Generated from accepted quote ' + q.Name + '.'
            ));
        }
        insert contracts;
        List<Academy_Quote__c> toLink = new List<Academy_Quote__c>();
        for (Integer i = 0; i < toProcess.size(); i++) {
            toLink.add(new Academy_Quote__c(Id = toProcess[i].Id, Agreement__c = contracts[i].Id));
        }
        agreeing = true;
        update toLink;
        agreeing = false;
    }

    public static void ensureSinglePrimary(List<Academy_Quote__c> quotes, Map<Id, Academy_Quote__c> oldMap) {
        if (running) {
            return;
        }
        Map<Id, Id> winnerByOpp = new Map<Id, Id>();
        for (Academy_Quote__c q : quotes) {
            Boolean wasPrimary = oldMap != null && oldMap.get(q.Id) != null && oldMap.get(q.Id).Primary__c;
            Boolean becamePrimary = q.Primary__c == true && !wasPrimary;
            if (becamePrimary && q.Opportunity__c != null) {
                winnerByOpp.put(q.Opportunity__c, q.Id);
            }
        }
        if (winnerByOpp.isEmpty()) {
            return;
        }
        List<Academy_Quote__c> toClear = new List<Academy_Quote__c>();
        for (Academy_Quote__c other : [
            SELECT Id, Opportunity__c
            FROM Academy_Quote__c
            WHERE Opportunity__c IN :winnerByOpp.keySet() AND Primary__c = true
        ]) {
            if (winnerByOpp.get(other.Opportunity__c) != other.Id) {
                toClear.add(new Academy_Quote__c(Id = other.Id, Primary__c = false));
            }
        }
        if (!toClear.isEmpty()) {
            running = true;
            update toClear;
            running = false;
        }
    }
}
