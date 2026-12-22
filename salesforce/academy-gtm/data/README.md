# Sample data

The sample data for this package is an **Apex seed**, not CSV, because the model
is relational: Price Book Entries are master-detail to Product, Quote Lines to
Quote, Seat Assignments to Subscription, and several fields are roll-up summaries
or formulas (`Account.Total_MRR__c`, `Quote.Subtotal__c`, `Subscription.Seats_Used__c`,
…) that must be computed by the platform, not loaded. `sf data import tree` cannot
express those relationships or attach to the existing Accounts/Opportunities, so a
single idempotent Apex run is the right tool.

Seed and remove (after `sf org login web`, from `salesforce/`):

```bash
sf apex run --file scripts/apex/gtm-seed.apex        --target-org crma-learning
sf apex run --file scripts/apex/gtm-seed-remove.apex --target-org crma-learning
```

Everything it creates is fictional and marked: account websites and emails are on
`example.com`, and every record's External Id starts `gtm-demo-` (products use the
`ACAD-` code prefix). The remove script matches only those markers.
