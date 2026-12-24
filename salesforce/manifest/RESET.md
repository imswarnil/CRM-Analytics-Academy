# Full org reset

This wipes the custom build out of the learning org so it can be rebuilt simply
(Founder / Manager / Sales Rep). It is **destructive**. Run it yourself against
the org — nothing here logs in for you.

`destructiveChanges.xml` lists the 248 components to delete (every custom object,
field on a standard object, app, tab, flexipage, Apex class/trigger, LWC, flow,
permission set, approval/workflow, report, and all 27 CRM Analytics sample
dashboards + Wave apps/dataflows/lenses). `package.xml` is the required empty
companion.

## What a metadata deploy CANNOT delete (do these by hand in the org)
- **Standard objects** (Account, Contact, Lead, Opportunity, Case, Campaign,
  Contract, Product2…) and **standard profiles** — they stay; only the custom
  fields/list views/record types we added to them are removed.
- **Users** — Salesforce never deletes users. Deactivate the extra ones in
  Setup → Users (you cannot deactivate yourself).
- **Data records** — not metadata. Mass-delete them (Setup → Mass Delete Records,
  or Data Loader) if you also want the sample leads/accounts/opps/quotes gone.
- **Standard sample data** (stock products, price book entries) — delete as data.

## Before you deploy (these cause the deploy to fail if skipped)
1. **Deactivate every flow** — an active flow cannot be deleted. Setup → Flows →
   deactivate, or they drop out of this deploy.
2. **Clear record-type defaults** on Opportunity/Lead/Case/Account — a default or
   in-use record type blocks its own deletion.
3. Expect it to take **1–2 passes**; re-run after the org reports what still
   blocks a delete.

## Deploy
```bash
cd salesforce
# 1) dry-run (validate only, nothing changes):
sf project deploy start --manifest manifest/package.xml \
  --post-destructive-changes manifest/destructiveChanges.xml \
  --dry-run --target-org crma-learning --wait 30
# 2) for real:
sf project deploy start --manifest manifest/package.xml \
  --post-destructive-changes manifest/destructiveChanges.xml \
  --target-org crma-learning --wait 30
```

## Keep THIS org — don't spin up a fresh one
The site's lead capture (`server/utils/salesforce.ts` Web-to-Lead and
`sf-sync.ts`) is wired to **org `00Dg500000KBfkHEAT`**. A brand-new org has a
different id and would break that integration until rewired. Clean this org
rather than replacing it.

## After the reset
Rebuild minimally: three permission sets **Founder / Manager / Sales Rep**, the
few objects the four apps actually need, and a coherent GTM dataset. The repo
source has been emptied for this (git history keeps the old build).
