import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import load from '@salesforce/apex/AcademySalesCockpit.load';

export default class AcademySalesCockpit extends NavigationMixin(LightningElement) {
    scope = 'me';
    period = 'quarter';
    data;
    error;

    @wire(load, { scope: '$scope', period: '$period' })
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

    get stages() {
        if (!this.data) return [];
        return this.data.stages.map((s, i) => ({
            key: i,
            name: s.name,
            count: s.count,
            display: this.fmt(s.amount, 'currency'),
            style: `width:${Math.max(Number(s.pct) || 0, 3)}%`
        }));
    }

    get deals() {
        if (!this.data) return [];
        return this.data.topDeals.map((d) => ({
            key: d.id,
            id: d.id,
            name: d.name,
            account: d.account,
            stage: d.stage,
            closeDate: d.closeDate,
            display: this.fmt(d.amount, 'currency')
        }));
    }

    get hotLeads() {
        if (!this.data) return [];
        return this.data.hotLeads.map((l) => ({
            id: l.id,
            name: l.name,
            company: l.company,
            status: l.status,
            score: Math.round(Number(l.score || 0)),
            grade: l.grade || '—',
            gradeClass: 'chip chip_' + (l.grade || '').toLowerCase()
        }));
    }

    get customers() {
        if (!this.data) return [];
        return this.data.customers.map((a) => ({
            id: a.id,
            name: a.name,
            seats: a.seats ? `${Math.round(Number(a.seats))} seats` : 'No seats',
            mrr: this.fmt(a.mrr, 'currency')
        }));
    }

    get noPipeline() {
        return this.data && this.data.stages.length === 0;
    }

    get noLeads() { return this.data && this.data.hotLeads.length === 0; }
    get noCustomers() { return this.data && this.data.customers.length === 0; }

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

    get meClass() { return this.toggleClass(this.scope === 'me'); }
    get allClass() { return this.toggleClass(this.scope === 'all'); }
    get quarterClass() { return this.toggleClass(this.period === 'quarter'); }
    get yearClass() { return this.toggleClass(this.period === 'year'); }

    toggleClass(active) {
        return active ? 'seg seg_on' : 'seg';
    }

    setScope(e) { this.scope = e.currentTarget.dataset.v; }
    setPeriod(e) { this.period = e.currentTarget.dataset.v; }

    newLead() { this.newRecord('Lead'); }
    newOpp() { this.newRecord('Opportunity'); }
    newTask() { this.newRecord('Task'); }

    newRecord(objectApiName) {
        this[NavigationMixin.Navigate]({
            type: 'standard__objectPage',
            attributes: { objectApiName, actionName: 'new' }
        });
    }

    openCart() {
        this[NavigationMixin.Navigate]({
            type: 'standard__navItemPage',
            attributes: { apiName: 'Academy_Cart' }
        });
    }

    openDeal(e) { this.openRecord(e, 'Opportunity'); }
    openLead(e) { this.openRecord(e, 'Lead'); }
    openAccount(e) { this.openRecord(e, 'Account'); }

    openRecord(e, objectApiName) {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: e.currentTarget.dataset.id,
                objectApiName,
                actionName: 'view'
            }
        });
    }
}
