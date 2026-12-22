import { LightningElement, wire } from 'lwc';
import { gql, graphql } from 'lightning/uiGraphQLApi';

const OPEN_STAGES = new Set([
    'Qualification', 'Value Proposition', 'Proposal/Price Quote', 'Negotiation/Review',
    'Prospecting', 'Needs Analysis', 'Id. Decision Makers', 'Perception Analysis'
]);

export default class AcademyGtmHome extends LightningElement {
    mrr = 0;
    arr = 0;
    activeCount = 0;
    churnedCount = 0;
    pipeline = 0;
    openCount = 0;
    renewalsDueCount = 0;
    renewals = [];
    loaded = false;
    errorMsg;

    @wire(graphql, {
        query: gql`
            query GtmHome {
                uiapi {
                    query {
                        Academy_Subscription__c(first: 200) {
                            edges {
                                node {
                                    Id
                                    Name { value }
                                    Status__c { value }
                                    MRR__c { value }
                                    Renewal_Date__c { value }
                                    Account__r { Name { value } }
                                }
                            }
                        }
                        Opportunity(first: 300, where: { External_Id__c: { like: "gtm-%" } }) {
                            edges {
                                node {
                                    Id
                                    StageName { value }
                                    Amount { value }
                                }
                            }
                        }
                    }
                }
            }
        `
    })
    wiredData({ data, errors }) {
        if (errors) {
            this.errorMsg = Array.isArray(errors) ? errors.map((e) => e.message).join('; ') : String(errors);
            this.loaded = true;
            return;
        }
        if (!data) {
            return;
        }
        const subEdges = data.uiapi.query.Academy_Subscription__c.edges || [];
        const oppEdges = data.uiapi.query.Opportunity.edges || [];

        let mrr = 0;
        let active = 0;
        let churned = 0;
        const today = new Date();
        const in90 = new Date();
        in90.setDate(in90.getDate() + 90);
        const due = [];

        subEdges.forEach(({ node }) => {
            const status = node.Status__c && node.Status__c.value;
            const amt = (node.MRR__c && node.MRR__c.value) || 0;
            if (status === 'Active') {
                active += 1;
                mrr += amt;
                const rd = node.Renewal_Date__c && node.Renewal_Date__c.value;
                if (rd) {
                    const d = new Date(rd);
                    if (d >= today && d <= in90) {
                        due.push({
                            id: node.Id,
                            name: node.Name && node.Name.value,
                            account: node.Account__r && node.Account__r.Name && node.Account__r.Name.value,
                            renewal: rd,
                            mrr: amt
                        });
                    }
                }
            } else if (status === 'Churned') {
                churned += 1;
            }
        });

        let pipeline = 0;
        let openCount = 0;
        oppEdges.forEach(({ node }) => {
            const stage = node.StageName && node.StageName.value;
            if (OPEN_STAGES.has(stage)) {
                openCount += 1;
                pipeline += (node.Amount && node.Amount.value) || 0;
            }
        });

        due.sort((a, b) => (a.renewal < b.renewal ? -1 : 1));

        this.mrr = mrr;
        this.arr = mrr * 12;
        this.activeCount = active;
        this.churnedCount = churned;
        this.pipeline = pipeline;
        this.openCount = openCount;
        this.renewalsDueCount = due.length;
        this.renewals = due.slice(0, 8);
        this.loaded = true;
    }

    get mrrFmt() {
        return this.money(this.mrr);
    }
    get arrFmt() {
        return this.money(this.arr);
    }
    get pipelineFmt() {
        return this.money(this.pipeline);
    }
    get hasRenewals() {
        return this.renewals.length > 0;
    }
    get notLoaded() {
        return !this.loaded;
    }
    money(n) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(n || 0);
    }
}
