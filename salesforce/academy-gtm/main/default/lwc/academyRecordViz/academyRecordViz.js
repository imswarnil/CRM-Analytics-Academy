import { LightningElement, api } from 'lwc';
import account from '@salesforce/apex/AcademyRecordViz.account';
import deal from '@salesforce/apex/AcademyRecordViz.deal';
import lead from '@salesforce/apex/AcademyRecordViz.lead';
import campaign from '@salesforce/apex/AcademyRecordViz.campaign';
import agreement from '@salesforce/apex/AcademyRecordViz.agreement';
import subscription from '@salesforce/apex/AcademyRecordViz.subscription';

const FN = { account, deal, lead, campaign, agreement, subscription };
const TITLE = {
    account: 'Account at a glance',
    deal: 'What this deal sells',
    lead: 'Lead quality',
    campaign: 'Campaign performance',
    agreement: 'Agreement and renewal',
    subscription: 'Subscription health'
};

export default class AcademyRecordViz extends LightningElement {
    @api recordId;
    @api variant = 'account';

    viz;
    error;

    connectedCallback() {
        const fn = FN[this.variant] || account;
        fn({ recordId: this.recordId })
            .then((r) => { this.viz = r; })
            .catch((e) => { this.error = (e && e.body && e.body.message) || 'Could not load.'; });
    }

    get heading() {
        return TITLE[this.variant] || 'At a glance';
    }

    get loading() {
        return !this.viz && !this.error;
    }

    get tiles() {
        return (this.viz && this.viz.tiles) || [];
    }

    get bars() {
        return ((this.viz && this.viz.bars) || []).map((b) => ({
            label: b.label,
            display: b.display,
            style: `width:${Math.max(b.pct || 0, 2)}%`
        }));
    }

    get notes() {
        return (this.viz && this.viz.notes) || [];
    }

    get barTitle() {
        return this.viz && this.viz.barTitle;
    }

    get caption() {
        return this.viz && this.viz.caption;
    }
}
