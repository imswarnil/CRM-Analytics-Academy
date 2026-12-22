// Accept a batch of quotes (primary or no-opportunity, to satisfy the "mark
// primary before accepted" rule and avoid clearing a sibling primary), so the
// quote -> agreement trigger drafts real Contracts to show in the org.
List<Academy_Quote__c> qs = [
    SELECT Id, Primary__c FROM Academy_Quote__c
    WHERE Account__c != null AND Status__c NOT IN ('Accepted', 'Declined', 'Expired')
      AND (Primary__c = true OR Opportunity__c = null)
    LIMIT 25];
for (Academy_Quote__c q : qs) { q.Primary__c = true; q.Status__c = 'Accepted'; }
update qs;
System.debug('accepted quotes: ' + qs.size());
System.debug('agreements now: ' + [SELECT COUNT() FROM Contract]);
