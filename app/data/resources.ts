import type { ResourceType } from '#shared/utils/resources'

/**
 * The curated half of /resources: links worth a learner's time, each checked
 * by hand (2026-12-25). The other half is community submissions approved in
 * /admin, loaded in the browser from /api/resources. Add an entry here only
 * with a link you have opened; `by` is the author or publisher.
 */
export interface Resource {
  type: ResourceType
  title: string
  url: string
  by: string
  note: string
  /** The day it was listed, YYYY-MM-DD. The curated ones default to CURATED_ON. */
  added?: string
}

/** When the curated list below was put together. */
export const CURATED_ON = '2026-12-25'

export const RESOURCES: Resource[] = [
  // Official documentation
  { type: 'docs', title: 'CRM Analytics in Salesforce Help', url: 'https://help.salesforce.com/s/articleView?id=sf.bi.htm&type=5', by: 'Salesforce', note: 'The product documentation: setup, data, recipes, dashboards and security. The first place to check how a feature behaves.' },
  { type: 'docs', title: 'SAQL Developer Guide', url: 'https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_saql.meta/bi_dev_guide_saql/bi_saql_intro.htm', by: 'Salesforce Developers', note: 'The reference for the query language behind every lens and dashboard: statements, functions and examples.' },
  { type: 'docs', title: 'Dashboard JSON Overview', url: 'https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_json.meta/bi_dev_guide_json/bi_dbjson_intro.htm', by: 'Salesforce Developers', note: 'What the dashboard designer cannot do, done in JSON: steps, widgets, layouts and their properties.' },
  { type: 'docs', title: 'Bindings: bind parts of a query', url: 'https://developer.salesforce.com/docs/analytics/bi-dev-guide-bindings/guide/bi-dashboard-bindings-wave-designer-use-case-query-parts.html', by: 'Salesforce Developers', note: 'A worked use case from the Bindings Developer Guide: one query changing another query\'s grouping, measure and filters.' },
  { type: 'docs', title: 'CRM Analytics Developer Center', url: 'https://developer.salesforce.com/developer-centers/crm-analytics', by: 'Salesforce Developers', note: 'Every developer guide in one place: SAQL, bindings, dashboard JSON, the REST API and templates.' },

  // Trailhead
  { type: 'course', title: 'Explore with CRM Analytics', url: 'https://trailhead.salesforce.com/content/learn/trails/wave_analytics_explorer', by: 'Trailhead', note: 'The beginner trail: finding your way around, exploring data in a lens, and using dashboards on desktop and mobile.' },
  { type: 'course', title: 'Build and Administer CRM Analytics', url: 'https://trailhead.salesforce.com/content/learn/trails/wave_analytics_enable_and_produce', by: 'Trailhead', note: 'The admin trail: setup, data integration, building dashboards and security, with hands-on challenges.' },
  { type: 'course', title: 'Quick Start: CRM Analytics', url: 'https://trailhead.salesforce.com/content/learn/projects/quick-start-einstein-analytics', by: 'Trailhead', note: 'A short project: sign up for an analytics-enabled org and build a first dashboard.' },
  { type: 'tool', title: 'A free org with CRM Analytics switched on', url: 'https://trailhead.salesforce.com/promo/orgs/analytics-de', by: 'Trailhead', note: 'The Developer Edition sign-up used in this training. It is yours alone, so nothing you try can break anything.' },

  // Books
  { type: 'book', title: 'Getting Started with Salesforce CRM Analytics (2nd edition)', url: 'https://www.barnesandnoble.com/w/getting-started-with-salesforce-crm-analytics-johan-yu/1145656830', by: 'Johan Yu · Apress, 2024', note: 'A beginner\'s guide from permissions and loading data to dashboards, SAQL and bindings.' },
  { type: 'book', title: 'Creating Actionable Insights Using CRM Analytics', url: 'https://subscription.packtpub.com/book/data/9781801074391/1', by: 'Mark Tossell · Packt', note: 'Datasets, lenses, dashboards and dashboard actions, with a chapter on bindings and an introduction to SAQL.' },

  // Blogs and posts
  { type: 'blog', title: 'Salesforce Blogger', url: 'https://www.salesforceblogger.com/', by: 'Rikke Hovgaard', note: 'Years of detailed CRM Analytics posts: recipes, bindings, SAQL patterns and dashboard techniques.' },
  { type: 'blog', title: 'Salesforce Ben on CRM Analytics', url: 'https://www.salesforceben.com/?s=crm+analytics', by: 'Salesforce Ben', note: 'Guides, comparisons and release summaries for admins and consultants.' },
  { type: 'article', title: 'Six tools to learn how to navigate and use Einstein Analytics', url: 'https://www.salesforce.com/blog/2019/01/tools-for-getting-started-with-einstein-analytics', by: 'Salesforce Blog', note: 'An older post (the product was still called Einstein Analytics) whose list of starting points still holds up.' },

  // Channels
  { type: 'channel', title: 'CRM Analytics Academy', url: 'https://www.youtube.com/@crmanalyticsacademy', by: 'CRM Analytics Academy', note: 'The videos behind this training. New lessons are published here first.' },
  { type: 'channel', title: 'Salesforce Developers', url: 'https://www.youtube.com/@SalesforceDevs', by: 'Salesforce', note: 'The official developer channel: platform, data and analytics sessions and release highlights.' },

  // Tools
  { type: 'tool', title: 'Analytics extensions for Visual Studio Code', url: 'https://github.com/forcedotcom/analyticsdx-vscode', by: 'Salesforce (open source)', note: 'Editor support for CRM Analytics templates and SFDX projects.' }
]
