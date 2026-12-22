import { LightningElement, api, wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getInsights from '@salesforce/apex/AcademyQuoteCartController.getInsights';

export default class AcademyCopilot extends LightningElement {
    @api recordId;
    @api objectApiName;

    ins;
    error;

    @wire(getInsights, { recordId: '$recordId', objectApiName: '$objectApiName' })
    wiredInsights({ data, error }) {
        if (data) {
            this.ins = data;
            this.error = undefined;
        } else if (error) {
            this.error = this.readError(error);
        }
    }

    get ready() {
        return !!this.ins;
    }
    get score() {
        return this.ins ? this.ins.healthScore : 0;
    }
    get label() {
        return this.ins ? this.ins.healthLabel : '';
    }
    get signals() {
        return (this.ins && this.ins.signals) || [];
    }
    get hasSignals() {
        return this.signals.length > 0;
    }
    get nextAction() {
        return this.ins && this.ins.nextAction;
    }
    get upsell() {
        return this.ins && this.ins.upsell;
    }
    get draftSubject() {
        return this.ins && this.ins.draftSubject;
    }
    get draftBody() {
        return this.ins && this.ins.draftBody;
    }
    get meterClass() {
        const v = this.ins ? this.ins.healthVariant : 'cold';
        return 'meter-fill ' + v;
    }
    get scoreClass() {
        const v = this.ins ? this.ins.healthVariant : 'cold';
        return 'score ' + v;
    }
    get meterStyle() {
        return 'width:' + this.score + '%';
    }

    copyDraft() {
        const text = (this.draftSubject || '') + '\n\n' + (this.draftBody || '');
        const ta = this.template.querySelector('.copy-src');
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(
                () => this.toast('Copied', 'Draft copied to the clipboard.', 'success'),
                () => this.toast('Copy failed', 'Select the text and copy manually.', 'warning')
            );
        } else if (ta) {
            ta.select();
            this.toast('Ready', 'Draft selected — press Cmd/Ctrl+C to copy.', 'info');
        }
    }

    toast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
    readError(e) {
        if (e && Array.isArray(e.body)) {
            return e.body.map((x) => x.message).join('; ');
        }
        if (e && e.body && e.body.message) {
            return e.body.message;
        }
        return (e && e.message) || 'Unknown error';
    }
}
