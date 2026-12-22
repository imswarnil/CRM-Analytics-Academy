# academy-gtm — the Academy's revenue data model

A self-contained SFDX package directory holding the **quote-to-cash and
customer-success** layer of the Academy's own CRM: the objects a go-to-market
team needs once a lead is qualified — a product catalogue, price books, quotes,
subscriptions, seats and support cases. It sits alongside `salesforce/crm/`
(leads, scoring, the site sync and the day-to-day sales process) and extends the
same standard objects without colliding with it.

Like everything in `salesforce/`, this is **education-only and entirely
fictional** — it is never deployed to learners, and it is not part of the site
build.

## What's in it

Six custom objects (all `Academy_*__c`):

| Object | Purpose | Key relationships |
| --- | --- | --- |
| `Academy_Product__c` | A sellable item: a Pro plan, a block of seats, training, services. | — |
| `Academy_Price_Book_Entry__c` | A product's price in a given price book (Standard/Education/Partner/Points). | master-detail → Product |
| `Academy_Quote__c` | A B2B quote: header totals roll up from its lines, discount applied. | lookups → Account, Opportunity, Contact |
| `Academy_Quote_Line__c` | One line of a quote: quantity × net unit price. | master-detail → Quote; lookup → Product |
| `Academy_Subscription__c` | A live subscription after close: plan, seats, MRR, renewal, health. | master-detail → Account; lookups → Opportunity, Product |
| `Academy_Seat_Assignment__c` | A member holding a seat on a subscription. | master-detail → Subscription; lookup → Contact |

Plus GTM fields on the standard objects — **Lead** (segment, region, budget band,
product interest, a priority score/grade), **Account** (segment, region, tier,
health, and the `Total_MRR__c` / `Active_Subscriptions__c` roll-ups), **Contact**
(persona), **Opportunity** (motion, segment, region, ARR, seat count, primary
quote) and **Case** (subscription, severity, category, churn risk) — and
four compact layouts, five list views and three validation rules.

> **Two fields reuse what the org already had.** `Account.Segment__c` and
> `Case.CSAT__c` already existed in the learning org (a Text `Segment` and an
> 18-digit `CSAT` the sample `DataManager` app writes), so this package does **not**
> define them — redefining would have narrowed the existing field and broken that
> app. The model simply uses the org's fields. If you want `Account.Segment__c` to
> be a picklist like Lead's and Opportunity's, delete the org's Text field first,
> then add the picklist.

The roll-ups and formulas are the point of the model: `Account.Total_MRR__c` sums
active subscriptions, `Quote.Subtotal__c`/`Line_Count__c` roll up the lines,
`Quote.Grand_Total__c` applies the header discount, `Subscription.Seats_Used__c`
counts seat assignments, `Lead.Priority_Grade__c` grades the score.

### Where it does *not* overlap `crm/`

No field API name is shared with `salesforce/crm/` on any standard object (checked
with `comm`). Per-member seat holding on the *site's* org model lives in
`crm/Seat_Assignment__c`; this package's `Academy_Seat_Assignment__c` is the seat
of a sold `Academy_Subscription__c`. Keep them distinct.

## UI exposure

`Academy_GTM_Access` (permission set) grants object CRUD on the six objects, FLS on
every GTM field (read-only on the formula/roll-up/auto-number ones), and the five
tabs. The tabs are added to the existing **Sales** app (Product, Price Book Entry,
Quote, Subscription) and **Service** app (Subscription, Seat Assignment), which are
defined in `salesforce/crm/` — so deploy this package together with `crm/`. Tab
icons reuse the two motifs already proven in the org; restyle them in Setup if you
like.

## Deploy (org was frozen once — one deliberate run)

From `salesforce/`, after `sf org login web`. This package plus the two edited app
files is all that's needed; `--source-dir crm` would also work but redeploys the
rest of the `crm` package too.

```bash
# Deploy. This package has no Apex, so a metadata deploy runs no tests:
sf project deploy start --source-dir academy-gtm \
  --source-dir crm/main/default/applications --target-org crma-learning

# Grant the admin FLS on the new fields, then load fictional demo data.
# The permset must be assigned BEFORE the seed: anonymous Apex compiles against
# the running user's field access, and a freshly deployed field has none yet.
sf org assign permset --name Academy_GTM_Access --target-org crma-learning
sf apex run --file scripts/apex/gtm-seed.apex --target-org crma-learning
```

> **Don't use `sf project deploy validate` on this org.** Validate force-runs the
> org's local Apex tests, and the learning org's sample `DataManager` classes sit
> below the 75% coverage bar (≈47%) with pre-existing failures — so validate fails
> for reasons unrelated to this package. A plain `deploy start` of metadata with no
> Apex is the right path and runs no tests.

See `salesforce/data/README.md` conventions and `academy-gtm/data/README.md` for the
seed, and `scripts/apex/gtm-seed-remove.apex` to undo it.
