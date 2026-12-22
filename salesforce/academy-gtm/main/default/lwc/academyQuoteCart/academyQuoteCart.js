import { LightningElement, api, wire } from 'lwc';
import { getRecordNotifyChange } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getCatalog from '@salesforce/apex/AcademyQuoteCartController.getCatalog';
import addLines from '@salesforce/apex/AcademyQuoteCartController.addLines';

const TERMS = [
    { label: '1 month', value: '1' },
    { label: '6 months', value: '6' },
    { label: '12 months', value: '12' },
    { label: '24 months', value: '24' },
    { label: '36 months', value: '36' }
];

export default class AcademyQuoteCart extends LightningElement {
    @api recordId;

    catalog = [];
    priceById = {};
    nameById = {};
    error;

    termOptions = TERMS;
    productId = '';
    qty = 1;
    term = '12';
    discount = 0;

    cart = [];
    saving = false;

    @wire(getCatalog)
    wiredCatalog({ data, error }) {
        if (data) {
            this.catalog = data;
            this.priceById = {};
            this.nameById = {};
            data.forEach((c) => {
                this.priceById[c.productId] = c.unitPrice;
                this.nameById[c.productId] = c.name;
            });
            this.error = undefined;
        } else if (error) {
            this.error = this.readError(error);
        }
    }

    get productOptions() {
        return this.catalog.map((c) => ({
            label: c.name + '  —  ' + this.money(c.unitPrice),
            value: c.productId
        }));
    }
    get hasCatalog() {
        return this.catalog.length > 0;
    }
    get selectedPrice() {
        return this.productId ? this.priceById[this.productId] : null;
    }
    get canAdd() {
        return !!this.productId && Number(this.qty) > 0;
    }
    get addDisabled() {
        return !this.canAdd;
    }
    get hasCart() {
        return this.cart.length > 0;
    }
    get saveDisabled() {
        return !this.hasCart || this.saving;
    }
    get subtotalFmt() {
        return this.money(this.cart.reduce((s, r) => s + r.listPrice * r.quantity, 0));
    }
    get discountFmt() {
        return '-' + this.money(this.cart.reduce((s, r) => s + (r.listPrice - r.net) * r.quantity, 0));
    }
    get grandTotalFmt() {
        return this.money(this.cart.reduce((s, r) => s + r.lineTotal, 0));
    }

    onProduct(e) {
        this.productId = e.detail.value;
    }
    onQty(e) {
        this.qty = Math.max(1, parseInt(e.target.value, 10) || 1);
    }
    onTerm(e) {
        this.term = e.detail.value;
    }
    onDiscount(e) {
        let d = parseFloat(e.target.value) || 0;
        d = Math.min(50, Math.max(0, d));
        this.discount = d;
    }

    addToCart() {
        if (!this.canAdd) {
            return;
        }
        const list = this.priceById[this.productId] || 0;
        const q = Number(this.qty);
        const disc = Number(this.discount);
        const net = list * (1 - disc / 100);
        this.cart = [
            ...this.cart,
            {
                key: this.productId + '-' + Date.now(),
                productId: this.productId,
                name: this.nameById[this.productId],
                listPrice: list,
                listFmt: this.money(list),
                quantity: q,
                term: this.term,
                termLabel: this.term + ' mo',
                discount: disc,
                discFmt: disc + '%',
                net: net,
                netFmt: this.money(net),
                lineTotal: net * q,
                totalFmt: this.money(net * q)
            }
        ];
        this.productId = '';
        this.qty = 1;
        this.discount = 0;
    }
    removeRow(e) {
        const key = e.currentTarget.dataset.key;
        this.cart = this.cart.filter((r) => r.key !== key);
    }

    async addToQuote() {
        if (!this.hasCart) {
            return;
        }
        this.saving = true;
        const items = this.cart.map((r) => ({
            productId: r.productId,
            listPrice: r.listPrice,
            quantity: r.quantity,
            seats: r.quantity,
            termMonths: parseInt(r.term, 10),
            discountPercent: r.discount
        }));
        try {
            const n = await addLines({ quoteId: this.recordId, items });
            getRecordNotifyChange([{ recordId: this.recordId }]);
            this.dispatchEvent(new CustomEvent('linesadded', { bubbles: true, composed: true }));
            this.toast('Added to quote', n + ' line item(s) added. Refresh to see them on the order form.', 'success');
            this.cart = [];
        } catch (err) {
            this.toast('Could not add', this.readError(err), 'error');
        } finally {
            this.saving = false;
        }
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
