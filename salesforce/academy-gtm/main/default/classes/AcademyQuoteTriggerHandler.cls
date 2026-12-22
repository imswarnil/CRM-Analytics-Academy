/**
 * Keeps at most one primary quote per opportunity: when a quote is marked
 * primary, any sibling primary quote on the same opportunity is un-marked.
 */
public with sharing class AcademyQuoteTriggerHandler {
    private static Boolean running = false;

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
