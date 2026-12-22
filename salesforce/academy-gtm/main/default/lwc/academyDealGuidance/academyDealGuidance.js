import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';

const QUOTE_FIELDS = [
  'Academy_Quote__c.Discount_Percent__c',
  'Academy_Quote__c.Grand_Total__c',
  'Academy_Quote__c.Status__c'
];
const OPP_FIELDS = [
  'Opportunity.Amount',
  'Opportunity.StageName',
  'Opportunity.Probability',
  'Opportunity.CloseDate'
];

const QUOTE_NEXT = {
  Draft: 'Add line items, then send the order for signature.',
  'In Review': 'Route the discount for approval, then present it.',
  Presented: 'Follow up with the buyer and confirm the terms.',
  Accepted: 'Provision the order and hand off to onboarding.',
  Declined: 'Log the loss reason and offer a revised option.',
  Expired: 'Re-quote with fresh pricing and a new expiry.'
};

const OPP_NEXT = {
  Prospecting: 'Qualify the account and build the first quote.',
  Qualification: 'Confirm budget and authority, then scope seats.',
  'Needs Analysis': 'Map the needs to products and size the deal.',
  'Value Proposition': 'Show ROI and align on the package.',
  'Id. Decision Makers': 'Confirm the buying committee and champion.',
  'Perception Analysis': 'Address objections and firm up the quote.',
  'Proposal/Price Quote': 'Send the quote for signature.',
  'Negotiation/Review': 'Confirm terms and get the quote signed.',
  'Closed Won': 'Hand off to onboarding and provision seats.',
  'Closed Lost': 'Record the loss reason for the pipeline review.'
};

export default class AcademyDealGuidance extends LightningElement {
  @api recordId;
  @api objectApiName;

  record;
  error;

  get isQuote() {
    return this.objectApiName === 'Academy_Quote__c';
  }

  get isOpportunity() {
    return this.objectApiName === 'Opportunity';
  }

  get fieldList() {
    return this.isQuote ? QUOTE_FIELDS : OPP_FIELDS;
  }

  @wire(getRecord, { recordId: '$recordId', fields: '$fieldList' })
  wired({ data, error }) {
    if (data) {
      this.record = data;
      this.error = undefined;
    } else if (error) {
      this.error = Array.isArray(error?.body) ? error.body[0]?.message : error?.body?.message || 'Could not load the record.';
      this.record = undefined;
    }
  }

  get ready() {
    return !!this.record && !this.error;
  }

  // ----- Quote -----
  get discount() {
    const v = this.record ? getFieldValue(this.record, 'Academy_Quote__c.Discount_Percent__c') : null;
    return v == null ? 0 : v;
  }

  get discountLabel() {
    return `${this.discount}%`;
  }

  get grandTotal() {
    return this.record ? getFieldValue(this.record, 'Academy_Quote__c.Grand_Total__c') : null;
  }

  get quoteStatus() {
    return this.record ? getFieldValue(this.record, 'Academy_Quote__c.Status__c') : null;
  }

  get approvalTier() {
    const d = this.discount;
    if (d <= 10) {
      return 'Auto-approved';
    }
    if (d <= 25) {
      return 'Manager approval';
    }
    return 'VP approval';
  }

  get approvalClass() {
    const d = this.discount;
    if (d <= 10) {
      return 'tier tier-ok';
    }
    if (d <= 25) {
      return 'tier tier-warn';
    }
    return 'tier tier-stop';
  }

  get meterStyle() {
    // policy scale caps at 50%
    const pct = Math.min((this.discount / 50) * 100, 100);
    return `width: ${pct}%`;
  }

  get quoteNextStep() {
    return QUOTE_NEXT[this.quoteStatus] || 'Keep the quote moving toward signature.';
  }

  // ----- Opportunity -----
  get amount() {
    return this.record ? getFieldValue(this.record, 'Opportunity.Amount') : null;
  }

  get stage() {
    return this.record ? getFieldValue(this.record, 'Opportunity.StageName') : null;
  }

  get probability() {
    const v = this.record ? getFieldValue(this.record, 'Opportunity.Probability') : null;
    return v == null ? 0 : v;
  }

  get probabilityStyle() {
    return `width: ${Math.min(Math.max(this.probability, 0), 100)}%`;
  }

  get closeDate() {
    return this.record ? getFieldValue(this.record, 'Opportunity.CloseDate') : null;
  }

  get daysToClose() {
    const cd = this.closeDate;
    if (!cd) {
      return null;
    }
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const close = new Date(cd);
    return Math.round((close.getTime() - today.getTime()) / 86400000);
  }

  get closeLabel() {
    const d = this.daysToClose;
    if (d == null) {
      return 'No close date set';
    }
    if (d < 0) {
      return `${Math.abs(d)} days overdue`;
    }
    if (d === 0) {
      return 'Closes today';
    }
    return `${d} days to close`;
  }

  get closeClass() {
    const d = this.daysToClose;
    if (d == null) {
      return 'chip';
    }
    if (d < 0) {
      return 'chip chip-stop';
    }
    if (d <= 14) {
      return 'chip chip-warn';
    }
    return 'chip chip-ok';
  }

  get oppNextStep() {
    return OPP_NEXT[this.stage] || 'Advance the deal to the next stage.';
  }
}
