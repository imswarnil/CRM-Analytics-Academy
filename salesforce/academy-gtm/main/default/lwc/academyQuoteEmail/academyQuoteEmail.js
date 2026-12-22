import { LightningElement, api, wire } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getQuoteContext from '@salesforce/apex/AcademyQuoteCartController.getQuoteContext';
import logEmail from '@salesforce/apex/AcademyQuoteCartController.logEmail';
import getOrderForm from '@salesforce/apex/AcademyOrderFormController.getOrderForm';

export default class AcademyQuoteEmail extends LightningElement {
    @api recordId;

    ctx;
    form;
    wiredForm;
    error;

    toAddress = '';
    subject = '';
    message = '';
    touchedSubject = false;
    touchedMessage = false;
    sending = false;
    sent = false;

    @wire(getQuoteContext, { quoteId: '$recordId' })
    wiredCtx({ data, error }) {
        if (data) {
            this.ctx = data;
            if (!this.toAddress) {
                this.toAddress = data.recipientEmail || '';
            }
            if (!this.touchedSubject) {
                this.subject = 'Your CRM Analytics Academy quote ' + (data.quoteName || '');
            }
            if (!this.touchedMessage) {
                const who = data.recipientName ? data.recipientName.split(' ')[0] : 'there';
                this.message =
                    'Hi ' + who + ',\n\n' +
                    'Thank you for considering CRM Analytics Academy. Please find your quote summary below. ' +
                    'The quote is valid through the expiration date shown. Reply to this email to accept, ' +
                    'or let me know if you would like to adjust seats or term.\n\n' +
                    'Best regards,\n' + (data.preparedBy || 'The Academy team');
            }
            this.error = undefined;
        } else if (error) {
            this.error = this.readError(error);
        }
    }

    @wire(getOrderForm, { quoteId: '$recordId' })
    wiredOrder(result) {
        this.wiredForm = result;
        if (result.data) {
            this.form = result.data;
        } else if (result.error) {
            this.error = this.readError(result.error);
        }
    }

    get ready() {
        return !!this.ctx;
    }
    get accountName() {
        return this.ctx ? this.ctx.accountName : '';
    }
    get quoteName() {
        return this.ctx ? this.ctx.quoteName : '';
    }
    get expiration() {
        return this.ctx && this.ctx.expiration;
    }
    get lineRows() {
        const lines = (this.form && this.form.lines) || [];
        return lines.map((l, i) => ({
            key: l.id || String(i),
            product: l.product,
            qty: l.seats || l.quantity,
            total: this.money(l.lineTotal)
        }));
    }
    get hasLines() {
        return this.lineRows.length > 0;
    }
    get subtotalFmt() {
        return this.money(this.form && this.form.subtotal);
    }
    get discountFmt() {
        return '-' + this.money(this.form && this.form.totalDiscount);
    }
    get grandTotalFmt() {
        return this.money(this.form && this.form.grandTotal);
    }
    get sendDisabled() {
        return this.sending || !this.toAddress || !this.validEmail(this.toAddress);
    }
    get messageLines() {
        return (this.message || '').split('\n').map((t, i) => ({ key: i, text: t || ' ' }));
    }

    onTo(e) {
        this.toAddress = e.target.value;
    }
    onSubject(e) {
        this.touchedSubject = true;
        this.subject = e.target.value;
    }
    onMessage(e) {
        this.touchedMessage = true;
        this.message = e.target.value;
    }

    async send() {
        if (this.sendDisabled) {
            return;
        }
        this.sending = true;
        try {
            await logEmail({ quoteId: this.recordId, toAddress: this.toAddress, subject: this.subject, body: this.message });
            if (this.wiredForm) {
                await refreshApex(this.wiredForm);
            }
            this.sent = true;
            this.toast('Quote sent', 'Logged to the quote and marked Sent.', 'success');
        } catch (err) {
            this.toast('Could not send', this.readError(err), 'error');
        } finally {
            this.sending = false;
        }
    }
    composeAgain() {
        this.sent = false;
    }

    validEmail(v) {
        return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v || '');
    }
    toast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
    money(n) {
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n || 0);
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
