trigger AcademyQuoteTrigger on Academy_Quote__c (after insert, after update) {
    AcademyQuoteTriggerHandler.ensureSinglePrimary(Trigger.new, Trigger.oldMap);
    AcademyQuoteTriggerHandler.createAgreements(Trigger.new, Trigger.oldMap);
}
