import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import startQuote from '@salesforce/apex/AcademyQuoteCartController.startQuote';

export default class AcademyCart extends NavigationMixin(LightningElement) {
    accountId;
    opportunityId;
    quoteId;
    starting = false;

    get canStart() {
        return !!this.accountId || !!this.opportunityId;
    }
    get startDisabled() {
        return !this.canStart || this.starting;
    }
    get stage2() {
        return !!this.quoteId;
    }

    onAccount(e) {
        this.accountId = e.detail.recordId;
    }
    onOpportunity(e) {
        this.opportunityId = e.detail.recordId;
    }

    async start() {
        if (!this.canStart) {
            return;
        }
        this.starting = true;
        try {
            this.quoteId = await startQuote({ accountId: this.accountId, opportunityId: this.opportunityId });
        } catch (err) {
            this.dispatchEvent(new ShowToastEvent({ title: 'Could not start cart', message: this.readError(err), variant: 'error' }));
        } finally {
            this.starting = false;
        }
    }

    openQuote() {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: { recordId: this.quoteId, objectApiName: 'Academy_Quote__c', actionName: 'view' }
        });
    }

    newCart() {
        this.quoteId = undefined;
        this.accountId = undefined;
        this.opportunityId = undefined;
    }

    readError(e) {
        if (e && e.body && e.body.message) {
            return e.body.message;
        }
        return (e && e.message) || 'Unknown error';
    }
}
