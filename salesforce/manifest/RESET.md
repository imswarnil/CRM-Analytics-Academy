# Org reset — done 2026-12-24

The learning org (`crma-learning`) was emptied so it can be rebuilt small.
`destructiveChanges.xml` is the exact list that was deleted in one transaction
(306 components, validated check-only first): every Apex class, trigger,
Visualforce page and LWC, 17 custom objects with their records, 102 custom
fields on standard objects, all custom tabs and apps, the Academy Lightning
pages, permission sets, reports, report types, static resources and the Wave
apps, dataflow, recipe and datasets. `package.xml` is the empty package the
deploy needs beside it.

This org rolls a deploy back when any one component fails (`--ignore-errors`
has no effect here), so the list only contains what validates together.
Records in the standard objects (leads, accounts, contacts, opportunities,
cases, campaigns, contracts, tasks, events, products, price book entries) were
deleted with anonymous Apex, one object per run.

## Left for Setup (Salesforce does not allow these through the API)

1. **Theme**: Setup → Themes and Branding → activate "Lightning Lite", then
   delete the "Academy" theme (its branding set goes with it).
2. **Home pages**: Setup → Lightning App Builder → `Academy_Sales_Home` and
   `Academy_GTM_Home` (both already emptied) → Activation → remove the
   assignments, then delete the pages.
3. **Record types**: Object Manager → Opportunity → Record Types → delete
   New Business, Expansion, Renewal; then Lead → B2B, Self Serve; then the two
   sales/lead processes they used.
4. **Deleted objects**: Object Manager → Deleted Objects → Erase (they
   otherwise sit there for 15 days), and empty the Recycle Bin for the records.
5. **Trailhead Data Manager app**: a profile uses it as its default app;
   change that default, then delete the app.
6. **Users**: users cannot be deleted. The Trailhead sample users are already
   inactive; Julie Chavez and Laura Garza are still active Standard Users.

Stock Salesforce sample items that other stock items reference were left
alone: four custom links, `Account.SLA__c`, `Opportunity.TrackingNumber__c`,
the `colorTest` page with two static resources, and the sample reports.
