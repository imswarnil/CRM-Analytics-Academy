<p align="center"><img src="public/icon-512.png" alt="CRM Analytics Academy logo" width="88"></p>

<h1 align="center">CRM Analytics Academy</h1>

<p align="center">
  <strong>Learn Salesforce CRM Analytics, step by step.</strong><br>
  Short video lessons and articles you follow in your own free Salesforce org.
</p>

<p align="center">
  <a href="https://crmanalytics.imswarnil.com/training"><strong>Training</strong></a> ·
  <a href="https://crmanalytics.imswarnil.com/training"><strong>Start here</strong></a> ·
  <a href="https://crmanalytics.imswarnil.com/resources"><strong>Resources</strong></a> ·
  <a href="https://crmanalytics.imswarnil.com/pro"><strong>Pricing</strong></a> ·
  <a href="https://www.youtube.com/@crmanalyticsacademy"><strong>YouTube</strong></a>
</p>

<p align="center">
  <a href="https://github.com/imswarnil/CRM-Analytics-Academy/actions/workflows/deploy-cloudflare.yml"><img src="https://github.com/imswarnil/CRM-Analytics-Academy/actions/workflows/deploy-cloudflare.yml/badge.svg" alt="Deploy"></a>
  <img src="https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt&labelColor=032D60" alt="Nuxt 4">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-032D60" alt="MIT"></a>
</p>

---

## What you will learn

The training is one plan in twelve parts, taken in order. The plan itself is [`CURRICULUM.md`](CURRICULUM.md).

| Part | |
| --- | --- |
| **A · The business** | What the numbers on a dashboard mean before you build one |
| **B · Salesforce core** | The platform, its data model, users and sharing, reports |
| **C · CRM Analytics building blocks** | Data sync, datasets, dataset metadata |
| **D · Data Prep** | Recipes: joins, aggregates, formulas, dates, buckets, windows, reshaping |
| **E · Explore and visualize** | Lenses, charts, tables, dashboards, layout and design |
| **F · SAQL and SQL** | The query language behind every widget |
| **G · Interactions and bindings** | Faceting, selection and results bindings, dashboard JSON |
| **H · Security** | Who sees what: access, row-level security, security design |
| **I · Projects** | Complete dashboards, built end to end |
| **J · Embed, act and ship** | Embedding, actions, subscriptions, shipping and performance |
| **K · Einstein Discovery** | Stories, models and predictions in use |
| **L · Capstone** | One build of your own, start to finish |

## What is on the site

| | |
| --- | --- |
| **Training** (`/training`) | "Start here" (the one-time setup), then every part, section and lesson with its kind (video or article) and length. Progress for signed-in learners. Lessons at `/training/<section>/<lesson>` |
| **Resources** (`/resources`) | Docs, Trailhead, books, blogs and channels, picked by hand and shared by learners |
| **Datasets** (`/datasets`) | The practice data the lessons use |
| **Pricing** (`/pro`) | Individual, billed monthly and self-serve; seats per month for companies, colleges and training institutes, requested from an organisation email |
| **Dashboard** (`/dashboard`) | Your progress, streak and saved lessons |

The site is in English and works offline as an installed app.

## How it is built

```
content/en/**.md
        │
        ▼
Nuxt 4 + Nuxt Content 3 ──► prerendered HTML ──► Cloudflare Workers (static assets)
                                                              │
                     a small Worker for /api/** ◄─────────────┘
                     Neon Postgres + Neon Auth · Stripe · Web-to-Lead into Salesforce
```

- **Static first.** Every course page is prerendered. The Worker only answers `/api/**`, sign-in and private pages, so
  a visitor reading a lesson costs no server work.
- **URLs do not break.** Lessons live under `/training/<section>/`; every older lesson and section URL,
  `/course`, `/start` and `/curriculum` 301 to the new ones (the map is
  [`shared/utils/coursePaths.ts`](shared/utils/coursePaths.ts), read by `nuxt.config.ts`).
- **English only.** The site was translated into six more languages until 2026-12-24; those URLs (`/es/…`, `/de/…`, `/pt/…`, `/fr/…`, `/ja/…`, `/hi/…`) 301 to the same page without the prefix.
- **Pro lessons are gated at build time.** `scripts/gate-content.mjs` moves a Pro body into the Worker bundle;
  `scripts/verify-gating.mjs` fails the build if any of it is public.
- **No tracking cookies.** Traffic is Cloudflare Web Analytics; the app records only milestones (sign-up, lesson complete, checkout).
- **Leads, first-party.** Sign-ups, requests, checkouts and milestones are enriched after the response (`waitUntil`) into `app.enrichment` (geo and AS organisation from Cloudflare, never the IP; email domain kind; the company's own home page cached in `app.company_domain`; product signals) and scored 0–100 with every reason. Leads reach Salesforce by Web-to-Lead with the score; active learners, team orgs and seats are upserted hourly by external ID (`app.sf_sync` keeps a payload hash so only changes are sent; `app.sf_sync_run` logs each run). Admin: `GET /api/admin/leads?view=requests|accounts`, `GET`/`POST /api/admin/salesforce` (status / sync now). `pnpm gtm:check` tests it all against fixtures and mocked Salesforce.
- **Security:** CSRF origin check, rate limits, a proof-of-work captcha, escaped JSON-LD, security headers in `nuxt.config.ts` and `public/_headers`.

| Layer | Choice |
| --- | --- |
| Framework | Nuxt 4, Nuxt Content 3, Nuxt UI v4, Tailwind CSS 4 |
| Hosting | Cloudflare Workers, deployed by GitHub Actions on every push to `main` |
| Data | Neon Postgres (schema `app`, [`server/db/schema.sql`](server/db/schema.sql)), Neon Auth |
| Payments | Stripe over `fetch` (subscriptions, one-off, customer portal, webhook) |
| CRM | Salesforce Web-to-Lead for leads (no credentials) + an hourly account sync over the REST API (OAuth client credentials, optional); org metadata in [`salesforce/crm/`](salesforce/crm/) |
| Leads | First-party enrichment and a transparent lead score (`server/utils/enrich.ts`, `score.ts`): Cloudflare geo + network, email domain, company home page, product signals. No IP stored, no data brokers |
| Search, LLMs | ⌘K search index, `llms.txt`, `llms-full.txt`, raw markdown, a read-only MCP server at `/mcp` |

## Run it locally

Node 22+ and [pnpm](https://pnpm.io).

```bash
pnpm install
cp .env.example .env        # optional: Neon values turn on accounts; without them the course still renders
pnpm dev                    # http://localhost:3000
```

| Command | Does |
| --- | --- |
| `pnpm new-lesson` | Scaffold a lesson with full frontmatter |
| `pnpm lesson:check` | Numbering, frontmatter, internal links |
| `pnpm gtm:check` | Score, enrichment parsing, Web-to-Lead and the Salesforce sync against fixtures (no network) |
| `pnpm lint` · `pnpm typecheck` | The checks to run before every commit |
| `pnpm build` | Build the search and LLM indexes, prerender, verify gating |
| `pnpm preview` | Run the production Worker bundle locally |

## Repository map

| Path | What |
| --- | --- |
| `content/en/` | Lessons (`training/<NN.section>/`). The only place course text is written |
| `app/pages/`, `app/components/` | The site |
| `server/api/`, `server/utils/`, `server/db/` | The Worker: accounts, progress, billing, leads, admin |
| `shared/utils/products.ts` | Plans and prices |
| `i18n/locales/en.json` | Every UI string |
| `scripts/` | Build steps: search index, gating, Stripe setup |
| `salesforce/` | The learning org's SFDX project and the Academy CRM (`crm/`) |

## Publishing a lesson

1. Write or edit `content/en/training/<NN.section>/<NN.lesson>.md` (or use Nuxt Studio at `/_studio`). It renders at
   `/training/<section>/<lesson>`; link other lessons by that full path.
2. `pnpm build` checks everything.
3. Commit and push. GitHub Actions deploys to Cloudflare.

## Why I made this

I have spent seven years building CRM Analytics dashboards for sales, marketing and RevOps teams. Most of what
made them work (the data model under them, the metric definitions people argued about, the reasons a dashboard
got opened every Monday or never at all) is not in any official course. This is the course I wish I had had. — Swarnil

## Contributing

Fix a typo with **Edit this page** on any lesson, or suggest a lesson at
[/submit](https://crmanalytics.imswarnil.com/submit). Star the repo if it helped you.

CRM Analytics Academy is independent and not affiliated with Salesforce, Inc.

## License

[MIT](./LICENSE)
