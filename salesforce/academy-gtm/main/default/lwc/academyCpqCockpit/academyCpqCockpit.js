import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import load from '@salesforce/apex/AcademyCpqCockpit.load';

export default class AcademyCpqCockpit extends NavigationMixin(LightningElement) {
    data;
    error;

    @wire(load)
    wired({ data, error }) {
        if (data) {
            this.data = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.data = undefined;
        }
    }

    get kpis() {
        if (!this.data) return [];
        return this.data.kpis.map((k, i) => ({
            key: i,
            label: k.label,
            sub: k.sub,
            display: this.fmt(k.value, k.format)
        }));
    }

    get quoteStages() {
        if (!this.data) return [];
        return this.data.quoteStages.map((s, i) => ({
            key: i,
            name: s.name,
            count: s.count,
            display: this.fmt(s.amount, 'currency'),
            style: `width:${Math.max(Number(s.pct) || 0, 4)}%`
        }));
    }

    get renewals() {
        if (!this.data) return [];
        return this.data.renewals.map((r) => ({
            id: r.id,
            name: r.name,
            account: r.account,
            endDate: r.endDate,
            display: this.fmt(r.value, 'currency'),
            status: r.status,
            statusClass: 'chip chip_' + (r.status || '').toLowerCase().replace(/\s+/g, '')
        }));
    }

    get openQuotes() {
        if (!this.data) return [];
        return this.data.openQuotes.map((q) => ({
            id: q.id,
            name: q.name,
            account: q.account,
            status: q.status,
            display: this.fmt(q.total, 'currency')
        }));
    }

    get noQuotes() { return this.data && this.data.quoteStages.length === 0; }
    get noRenewals() { return this.data && this.data.renewals.length === 0; }
    get noOpenQuotes() { return this.data && this.data.openQuotes.length === 0; }

    fmt(v, format) {
        const n = Number(v || 0);
        if (format === 'percent') return `${n}%`;
        if (format === 'currency') {
            if (Math.abs(n) >= 1000) {
                return '$' + (n / 1000).toLocaleString(undefined, { maximumFractionDigits: 1 }) + 'K';
            }
            return '$' + n.toLocaleString();
        }
        return n.toLocaleString();
    }

    openCart() { this.navItem('Academy_Cart'); }
    openProducts() { this.objectList('Product2'); }
    openPricebooks() { this.objectList('Pricebook2'); }
    openAgreements() { this.objectList('Contract'); }

    navItem(apiName) {
        this[NavigationMixin.Navigate]({ type: 'standard__navItemPage', attributes: { apiName } });
    }
    objectList(objectApiName) {
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: { objectApiName, actionName: 'list' }
        });
    }

    openRenewal(e) { this.openRecord(e, 'Contract'); }
    openQuote(e) { this.openRecord(e, 'Academy_Quote__c'); }

    openRecord(e, objectApiName) {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: { recordId: e.currentTarget.dataset.id, objectApiName, actionName: 'view' }
        });
    }
}
