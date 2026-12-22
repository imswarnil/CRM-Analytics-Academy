import { LightningElement, api, wire } from 'lwc';
import { refreshApex } from '@salesforce/apex';
import { updateRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getOrderForm from '@salesforce/apex/AcademyOrderFormController.getOrderForm';

const BRANDS = [
    { label: 'Visa', value: 'Visa' },
    { label: 'Mastercard', value: 'Mastercard' },
    { label: 'Amex', value: 'Amex' },
    { label: 'Discover', value: 'Discover' },
    { label: 'ACH / Bank transfer', value: 'ACH' },
    { label: 'Invoice', value: 'Invoice' }
];

export default class AcademyOrderForm extends LightningElement {
    @api recordId;
    form;
    wired;
    error;

    drawing = false;
    hasInk = false;
    ctx;

    signedBy = '';
    paymentBrand = '';
    paymentLast4 = '';
    paymentExpiry = '';
    saving = false;

    brandOptions = BRANDS;

    @wire(getOrderForm, { quoteId: '$recordId' })
    wiredForm(result) {
        this.wired = result;
        if (result.data) {
            this.form = result.data;
            this.error = undefined;
            if (!this.signedBy) {
                this.signedBy = result.data.signedBy || result.data.preparedBy || '';
            }
            if (!this.paymentBrand) {
                this.paymentBrand = result.data.paymentBrand || '';
            }
            if (!this.paymentLast4) {
                this.paymentLast4 = result.data.paymentLast4 || '';
            }
            if (!this.paymentExpiry) {
                this.paymentExpiry = result.data.paymentExpiry || '';
            }
        } else if (result.error) {
            this.error = this.readError(result.error);
        }
    }

    get ready() {
        return !!this.form;
    }
    get signed() {
        return !!(this.form && this.form.signature);
    }
    get lines() {
        return (this.form && this.form.lines) || [];
    }
    get hasLines() {
        return this.lines.length > 0;
    }
    get lineRows() {
        return this.lines.map((l, i) => ({
            key: l.id || String(i),
            product: l.product,
            qty: l.seats || l.quantity,
            term: l.termMonths ? l.termMonths + ' mo' : '—',
            list: this.money(l.listPrice),
            disc: (l.discount || 0) + '%',
            net: this.money(l.netPrice),
            total: this.money(l.lineTotal)
        }));
    }
    get accountName() {
        return this.form ? this.form.account : '';
    }
    get quoteName() {
        return this.form ? this.form.quoteName : '';
    }
    get subtotalFmt() {
        return this.money(this.form && this.form.subtotal);
    }
    get discountFmt() {
        return this.money(this.form && this.form.totalDiscount);
    }
    get grandTotalFmt() {
        return this.money(this.form && this.form.grandTotal);
    }
    get discountPctLabel() {
        return (this.form && this.form.discountPct ? this.form.discountPct : 0) + '%';
    }
    get billing() {
        return (this.form && this.form.billingFrequency) || 'Annual';
    }
    get expiration() {
        return this.form && this.form.expiration;
    }
    get preparedBy() {
        return this.form && this.form.preparedBy;
    }
    get signedByName() {
        return this.form && this.form.signedBy;
    }
    get signedDate() {
        return this.form && this.form.signedDate;
    }
    get signatureUrl() {
        return this.form && this.form.signature;
    }
    get cardLabel() {
        if (!this.form || !this.form.paymentBrand) {
            return 'None on file';
        }
        const last4 = this.form.paymentLast4 ? ' •••• ' + this.form.paymentLast4 : '';
        return this.form.paymentBrand + last4;
    }
    get canSign() {
        return this.hasInk && this.signedBy && this.signedBy.trim().length > 1 && !this.saving;
    }
    get signDisabled() {
        return !this.canSign;
    }

    renderedCallback() {
        if (this.signed) {
            return;
        }
        const canvas = this.template.querySelector('canvas');
        if (canvas && !this.ctx) {
            this.ctx = canvas.getContext('2d');
            this.ctx.lineWidth = 2.2;
            this.ctx.lineCap = 'round';
            this.ctx.lineJoin = 'round';
            this.ctx.strokeStyle = '#032D60';
        }
    }
    pos(e) {
        const canvas = this.template.querySelector('canvas');
        const r = canvas.getBoundingClientRect();
        const cx = e.touches ? e.touches[0].clientX : e.clientX;
        const cy = e.touches ? e.touches[0].clientY : e.clientY;
        return {
            x: (cx - r.left) * (canvas.width / r.width),
            y: (cy - r.top) * (canvas.height / r.height)
        };
    }
    start(e) {
        if (!this.ctx) {
            return;
        }
        this.drawing = true;
        const p = this.pos(e);
        this.ctx.beginPath();
        this.ctx.moveTo(p.x, p.y);
        e.preventDefault();
    }
    move(e) {
        if (!this.drawing || !this.ctx) {
            return;
        }
        const p = this.pos(e);
        this.ctx.lineTo(p.x, p.y);
        this.ctx.stroke();
        this.hasInk = true;
        e.preventDefault();
    }
    end() {
        this.drawing = false;
    }
    clearPad() {
        const canvas = this.template.querySelector('canvas');
        if (canvas && this.ctx) {
            this.ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        this.hasInk = false;
    }

    onName(e) {
        this.signedBy = e.target.value;
    }
    onBrand(e) {
        this.paymentBrand = e.detail.value;
    }
    onLast4(e) {
        this.paymentLast4 = (e.target.value || '').replace(/\D/g, '').slice(0, 4);
    }
    onExpiry(e) {
        this.paymentExpiry = e.target.value;
    }

    async sign() {
        if (!this.canSign) {
            return;
        }
        this.saving = true;
        const canvas = this.template.querySelector('canvas');
        const dataUrl = canvas.toDataURL('image/png');
        const fields = {
            Id: this.recordId,
            Signature__c: dataUrl,
            Signed_By__c: this.signedBy,
            Signed_Date__c: new Date().toISOString(),
            Status__c: 'Accepted',
            Primary__c: true,
            Order_Status__c: 'Signed',
            Payment_Brand__c: this.paymentBrand || null,
            Payment_Last4__c: this.paymentLast4 || null,
            Payment_Expiry__c: this.paymentExpiry || null
        };
        try {
            await updateRecord({ fields });
            await refreshApex(this.wired);
            this.toast('Order signed', 'The order form is signed and the quote is accepted.', 'success');
        } catch (err) {
            this.toast('Could not save', this.readError(err), 'error');
        } finally {
            this.saving = false;
        }
    }
    print() {
        window.print();
    }

    toast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title, message, variant }));
    }
    money(n) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(n || 0);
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
