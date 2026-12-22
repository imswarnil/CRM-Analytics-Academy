// Remove everything scripts/apex/gtm-seed.apex created, in one Apex run.
//
//   sf apex run --file scripts/apex/gtm-seed-remove.apex --target-org crma-learning
//
// Finds the demo data by its markers only — External Ids starting 'gtm-demo-',
// product codes starting 'ACAD-', and the '[gtm-demo]' case — so it never
// touches real records. Deletes children before parents (master-detail would
// cascade, but explicit is safer). Safe to re-run.

delete [SELECT Id FROM Case WHERE Subscription__r.External_Id__c LIKE 'gtm-demo-%'];
delete [SELECT Id FROM Academy_Seat_Assignment__c WHERE External_Id__c LIKE 'gtm-demo-%'];
delete [SELECT Id FROM Academy_Quote_Line__c WHERE Quote__r.External_Id__c LIKE 'gtm-demo-%'];
delete [SELECT Id FROM Academy_Quote__c WHERE External_Id__c LIKE 'gtm-demo-%'];
delete [SELECT Id FROM Academy_Subscription__c WHERE External_Id__c LIKE 'gtm-demo-%'];
delete [SELECT Id FROM Opportunity WHERE External_Id__c LIKE 'gtm-demo-%'];
delete [SELECT Id FROM Contact WHERE External_Id__c LIKE 'gtm-demo-%'];
delete [SELECT Id FROM Account WHERE External_Id__c LIKE 'gtm-demo-%'];
delete [SELECT Id FROM Academy_Price_Book_Entry__c WHERE Product__r.Product_Code__c LIKE 'ACAD-%'];
delete [SELECT Id FROM Academy_Product__c WHERE Product_Code__c LIKE 'ACAD-%'];

System.debug('Academy GTM demo data removed.');
