// Remove everything scripts/apex/gtm-history-seed.apex created, in one Apex run.
//
//   sf apex run --file scripts/apex/gtm-history-remove.apex --target-org crma-learning
//
// Matches only the history markers — External Ids starting 'gtm-hist-' and the
// '[gtm-hist]' cases — so real records and the small gtm-seed demo are untouched.
// Children before parents (master-detail would cascade, but explicit is safer).

delete [SELECT Id FROM Case WHERE Subscription__r.External_Id__c LIKE 'gtm-hist-%'];
delete [SELECT Id FROM Academy_Seat_Assignment__c WHERE External_Id__c LIKE 'gtm-hist-%'];
delete [SELECT Id FROM Academy_Quote_Line__c WHERE Quote__r.External_Id__c LIKE 'gtm-hist-%'];
delete [SELECT Id FROM Academy_Subscription__c WHERE External_Id__c LIKE 'gtm-hist-%'];
delete [SELECT Id FROM Academy_Quote__c WHERE External_Id__c LIKE 'gtm-hist-%'];
delete [SELECT Id FROM Opportunity WHERE External_Id__c LIKE 'gtm-hist-%'];
delete [SELECT Id FROM Contact WHERE External_Id__c LIKE 'gtm-hist-%'];
delete [SELECT Id FROM Lead WHERE External_Id__c LIKE 'gtm-hist-%'];
delete [SELECT Id FROM Account WHERE External_Id__c LIKE 'gtm-hist-%'];

System.debug('Academy GTM history removed.');
