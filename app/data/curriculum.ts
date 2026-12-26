/**
 * The training plan: parts, sections and lessons, in teaching order.
 * Generated from CURRICULUM.md together with content/en/training/. Edit the
 * plan there, not here.
 */
export interface PlanLesson {
  slug: string
  title: string
  kind: 'video' | 'article'
}
export interface PlanSection {
  n: number
  slug: string
  title: string
  icon: string
  lessons: PlanLesson[]
}
export interface PlanPart {
  letter: string
  title: string
  slug: string
  icon: string
  tone: string
  sections: PlanSection[]
}

export const PLAN: PlanPart[] = [
  {
    letter: 'A',
    title: 'The business',
    slug: 'the-business',
    icon: 'i-lucide-briefcase',
    tone: 'signal',
    sections: [
      {
        n: 1,
        slug: 'start',
        title: 'Start',
        icon: 'i-lucide-flag',
        lessons: [
          {
            slug: 'welcome',
            title: 'Welcome',
            kind: 'article'
          },
          {
            slug: 'what-crm-analytics-is',
            title: 'What CRM Analytics is',
            kind: 'video'
          },
          {
            slug: 'reports-vs-crm-analytics',
            title: 'Reports vs CRM Analytics',
            kind: 'video'
          },
          {
            slug: 'how-this-training-works',
            title: 'How this training works',
            kind: 'article'
          },
          {
            slug: 'meet-the-business',
            title: 'Meet the business',
            kind: 'article'
          },
          {
            slug: 'get-your-free-org',
            title: 'Get your free org',
            kind: 'video'
          },
          {
            slug: 'turn-on-crm-analytics',
            title: 'Turn on CRM Analytics',
            kind: 'video'
          },
          {
            slug: 'permission-sets-and-licences',
            title: 'Permission sets and licences',
            kind: 'video'
          },
          {
            slug: 'load-the-academy-data',
            title: 'Load the Academy data',
            kind: 'video'
          },
          {
            slug: 'tour-of-analytics-studio',
            title: 'Tour of Analytics Studio',
            kind: 'video'
          },
          {
            slug: 'your-first-dashboard-in-ten-minutes',
            title: 'Your first dashboard in ten minutes',
            kind: 'video'
          }
        ]
      },
      {
        n: 2,
        slug: 'business-terms',
        title: 'Business terms',
        icon: 'i-lucide-book-a',
        lessons: [
          {
            slug: 'customer-prospect-lead',
            title: 'Customer, prospect, lead',
            kind: 'video'
          },
          {
            slug: 'account-and-contact',
            title: 'Account and contact',
            kind: 'video'
          },
          {
            slug: 'deal-and-opportunity',
            title: 'Deal and opportunity',
            kind: 'video'
          },
          {
            slug: 'pipeline',
            title: 'Pipeline',
            kind: 'video'
          },
          {
            slug: 'funnel',
            title: 'Funnel',
            kind: 'video'
          },
          {
            slug: 'stage',
            title: 'Stage',
            kind: 'video'
          },
          {
            slug: 'forecast',
            title: 'Forecast',
            kind: 'video'
          },
          {
            slug: 'quota-and-target',
            title: 'Quota and target',
            kind: 'video'
          },
          {
            slug: 'attainment',
            title: 'Attainment',
            kind: 'video'
          },
          {
            slug: 'bookings-billings-revenue',
            title: 'Bookings, billings, revenue',
            kind: 'video'
          },
          {
            slug: 'arr-and-mrr',
            title: 'ARR and MRR',
            kind: 'video'
          },
          {
            slug: 'acv-and-tcv',
            title: 'ACV and TCV',
            kind: 'video'
          },
          {
            slug: 'churn-and-retention',
            title: 'Churn and retention',
            kind: 'video'
          },
          {
            slug: 'expansion-and-contraction',
            title: 'Expansion and contraction',
            kind: 'video'
          },
          {
            slug: 'win-rate',
            title: 'Win rate',
            kind: 'video'
          },
          {
            slug: 'conversion-rate',
            title: 'Conversion rate',
            kind: 'video'
          },
          {
            slug: 'sales-cycle-length',
            title: 'Sales cycle length',
            kind: 'video'
          },
          {
            slug: 'average-deal-size',
            title: 'Average deal size',
            kind: 'video'
          },
          {
            slug: 'sales-velocity',
            title: 'Sales velocity',
            kind: 'video'
          },
          {
            slug: 'cac-and-ltv',
            title: 'CAC and LTV',
            kind: 'video'
          },
          {
            slug: 'territory-and-segment',
            title: 'Territory and segment',
            kind: 'video'
          },
          {
            slug: 'ideal-customer-profile',
            title: 'Ideal customer profile',
            kind: 'video'
          },
          {
            slug: 'sla',
            title: 'SLA',
            kind: 'video'
          },
          {
            slug: 'metric-vs-kpi',
            title: 'Metric vs KPI',
            kind: 'video'
          },
          {
            slug: 'leading-vs-lagging',
            title: 'Leading vs lagging',
            kind: 'video'
          },
          {
            slug: 'cohort',
            title: 'Cohort',
            kind: 'video'
          },
          {
            slug: 'snapshot-vs-trend',
            title: 'Snapshot vs trend',
            kind: 'video'
          }
        ]
      },
      {
        n: 3,
        slug: 'the-sales-cycle',
        title: 'The sales cycle',
        icon: 'i-lucide-refresh-cw',
        lessons: [
          {
            slug: 'the-cycle-on-one-page',
            title: 'The cycle on one page',
            kind: 'article'
          },
          {
            slug: 'prospecting',
            title: 'Prospecting',
            kind: 'video'
          },
          {
            slug: 'inbound-and-outbound',
            title: 'Inbound and outbound',
            kind: 'video'
          },
          {
            slug: 'qualifying',
            title: 'Qualifying',
            kind: 'video'
          },
          {
            slug: 'qualification-frameworks',
            title: 'Qualification frameworks',
            kind: 'video'
          },
          {
            slug: 'discovery',
            title: 'Discovery',
            kind: 'video'
          },
          {
            slug: 'demo-and-proposal',
            title: 'Demo and proposal',
            kind: 'video'
          },
          {
            slug: 'quote-and-pricing',
            title: 'Quote and pricing',
            kind: 'video'
          },
          {
            slug: 'negotiation',
            title: 'Negotiation',
            kind: 'video'
          },
          {
            slug: 'closed-won-closed-lost',
            title: 'Closed won, closed lost',
            kind: 'video'
          },
          {
            slug: 'handoff-to-success',
            title: 'Handoff to success',
            kind: 'video'
          },
          {
            slug: 'renewal',
            title: 'Renewal',
            kind: 'video'
          },
          {
            slug: 'upsell-and-cross-sell',
            title: 'Upsell and cross-sell',
            kind: 'video'
          },
          {
            slug: 'sales-stages',
            title: 'Sales stages',
            kind: 'video'
          },
          {
            slug: 'stage-exit-criteria',
            title: 'Stage exit criteria',
            kind: 'video'
          },
          {
            slug: 'forecast-categories',
            title: 'Forecast categories',
            kind: 'video'
          },
          {
            slug: 'commit-best-case-pipeline',
            title: 'Commit, best case, pipeline',
            kind: 'video'
          },
          {
            slug: 'sales-motions',
            title: 'Sales motions',
            kind: 'video'
          },
          {
            slug: 'sdr-ae-am',
            title: 'SDR, AE, AM',
            kind: 'video'
          },
          {
            slug: 'managers-and-sales-ops',
            title: 'Managers and sales ops',
            kind: 'video'
          },
          {
            slug: 'pipeline-review',
            title: 'Pipeline review',
            kind: 'video'
          },
          {
            slug: 'what-each-role-asks',
            title: 'What each role asks',
            kind: 'video'
          }
        ]
      },
      {
        n: 4,
        slug: 'the-marketing-cycle',
        title: 'The marketing cycle',
        icon: 'i-lucide-megaphone',
        lessons: [
          {
            slug: 'campaigns',
            title: 'Campaigns',
            kind: 'video'
          },
          {
            slug: 'channels',
            title: 'Channels',
            kind: 'video'
          },
          {
            slug: 'mql-and-sql',
            title: 'MQL and SQL',
            kind: 'video'
          },
          {
            slug: 'lead-scoring',
            title: 'Lead scoring',
            kind: 'video'
          },
          {
            slug: 'lead-routing',
            title: 'Lead routing',
            kind: 'video'
          },
          {
            slug: 'marketing-to-sales-handoff',
            title: 'Marketing to sales handoff',
            kind: 'video'
          },
          {
            slug: 'attribution',
            title: 'Attribution',
            kind: 'video'
          },
          {
            slug: 'marketing-metrics',
            title: 'Marketing metrics',
            kind: 'video'
          },
          {
            slug: 'what-marketing-asks',
            title: 'What marketing asks',
            kind: 'video'
          }
        ]
      },
      {
        n: 5,
        slug: 'the-service-cycle',
        title: 'The service cycle',
        icon: 'i-lucide-headset',
        lessons: [
          {
            slug: 'support-on-one-page',
            title: 'Support on one page',
            kind: 'article'
          },
          {
            slug: 'cases',
            title: 'Cases',
            kind: 'video'
          },
          {
            slug: 'channels',
            title: 'Channels',
            kind: 'video'
          },
          {
            slug: 'queues-and-assignment',
            title: 'Queues and assignment',
            kind: 'video'
          },
          {
            slug: 'priority-and-severity',
            title: 'Priority and severity',
            kind: 'video'
          },
          {
            slug: 'case-status',
            title: 'Case status',
            kind: 'video'
          },
          {
            slug: 'escalation',
            title: 'Escalation',
            kind: 'video'
          },
          {
            slug: 'slas-and-entitlements',
            title: 'SLAs and entitlements',
            kind: 'video'
          },
          {
            slug: 'first-response',
            title: 'First response',
            kind: 'video'
          },
          {
            slug: 'resolution-time',
            title: 'Resolution time',
            kind: 'video'
          },
          {
            slug: 'reopens',
            title: 'Reopens',
            kind: 'video'
          },
          {
            slug: 'backlog',
            title: 'Backlog',
            kind: 'video'
          },
          {
            slug: 'csat-and-nps',
            title: 'CSAT and NPS',
            kind: 'video'
          },
          {
            slug: 'knowledge-and-deflection',
            title: 'Knowledge and deflection',
            kind: 'video'
          },
          {
            slug: 'service-roles',
            title: 'Service roles',
            kind: 'video'
          },
          {
            slug: 'service-metrics',
            title: 'Service metrics',
            kind: 'video'
          },
          {
            slug: 'what-service-leaders-ask',
            title: 'What service leaders ask',
            kind: 'video'
          }
        ]
      },
      {
        n: 6,
        slug: 'revenue-operations',
        title: 'Revenue operations',
        icon: 'i-lucide-trending-up',
        lessons: [
          {
            slug: 'what-revops-is',
            title: 'What RevOps is',
            kind: 'video'
          },
          {
            slug: 'the-revenue-team-s-data',
            title: 'The revenue team\'s data',
            kind: 'video'
          },
          {
            slug: 'annual-planning',
            title: 'Annual planning',
            kind: 'video'
          },
          {
            slug: 'quotas',
            title: 'Quotas',
            kind: 'video'
          },
          {
            slug: 'territories',
            title: 'Territories',
            kind: 'video'
          },
          {
            slug: 'capacity',
            title: 'Capacity',
            kind: 'video'
          },
          {
            slug: 'the-forecast-call',
            title: 'The forecast call',
            kind: 'video'
          },
          {
            slug: 'quarterly-business-review',
            title: 'Quarterly business review',
            kind: 'video'
          },
          {
            slug: 'compensation',
            title: 'Compensation',
            kind: 'video'
          },
          {
            slug: 'data-quality',
            title: 'Data quality',
            kind: 'video'
          },
          {
            slug: 'where-analytics-fits',
            title: 'Where analytics fits',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'B',
    title: 'Salesforce core',
    slug: 'salesforce-core',
    icon: 'i-lucide-cloud',
    tone: 'sky',
    sections: [
      {
        n: 7,
        slug: 'the-platform',
        title: 'The platform',
        icon: 'i-lucide-cloud',
        lessons: [
          {
            slug: 'clouds',
            title: 'Clouds',
            kind: 'video'
          },
          {
            slug: 'orgs-and-editions',
            title: 'Orgs and editions',
            kind: 'video'
          },
          {
            slug: 'production-and-sandboxes',
            title: 'Production and sandboxes',
            kind: 'video'
          },
          {
            slug: 'setup',
            title: 'Setup',
            kind: 'video'
          },
          {
            slug: 'apps-and-tabs',
            title: 'Apps and tabs',
            kind: 'video'
          },
          {
            slug: 'record-pages',
            title: 'Record pages',
            kind: 'video'
          },
          {
            slug: 'list-views',
            title: 'List views',
            kind: 'video'
          },
          {
            slug: 'search',
            title: 'Search',
            kind: 'video'
          },
          {
            slug: 'metadata-vs-data',
            title: 'Metadata vs data',
            kind: 'video'
          },
          {
            slug: 'labels-and-api-names',
            title: 'Labels and API names',
            kind: 'video'
          },
          {
            slug: 'custom-suffixes',
            title: 'Custom suffixes',
            kind: 'video'
          },
          {
            slug: 'platform-limits',
            title: 'Platform limits',
            kind: 'video'
          }
        ]
      },
      {
        n: 8,
        slug: 'the-data-model',
        title: 'The data model',
        icon: 'i-lucide-database',
        lessons: [
          {
            slug: 'objects-records-fields',
            title: 'Objects, records, fields',
            kind: 'video'
          },
          {
            slug: 'standard-and-custom-objects',
            title: 'Standard and custom objects',
            kind: 'video'
          },
          {
            slug: 'field-types',
            title: 'Field types',
            kind: 'video'
          },
          {
            slug: 'text-fields',
            title: 'Text fields',
            kind: 'video'
          },
          {
            slug: 'number-and-currency-fields',
            title: 'Number and currency fields',
            kind: 'video'
          },
          {
            slug: 'date-and-date-time-fields',
            title: 'Date and date-time fields',
            kind: 'video'
          },
          {
            slug: 'checkbox-fields',
            title: 'Checkbox fields',
            kind: 'video'
          },
          {
            slug: 'picklists',
            title: 'Picklists',
            kind: 'video'
          },
          {
            slug: 'multi-select-picklists',
            title: 'Multi-select picklists',
            kind: 'video'
          },
          {
            slug: 'ids',
            title: 'Ids',
            kind: 'video'
          },
          {
            slug: 'external-ids',
            title: 'External Ids',
            kind: 'video'
          },
          {
            slug: 'system-fields',
            title: 'System fields',
            kind: 'video'
          },
          {
            slug: 'lookup-relationships',
            title: 'Lookup relationships',
            kind: 'video'
          },
          {
            slug: 'master-detail-relationships',
            title: 'Master-detail relationships',
            kind: 'video'
          },
          {
            slug: 'many-to-many-and-junction-objects',
            title: 'Many-to-many and junction objects',
            kind: 'video'
          },
          {
            slug: 'hierarchies',
            title: 'Hierarchies',
            kind: 'video'
          },
          {
            slug: 'polymorphic-lookups',
            title: 'Polymorphic lookups',
            kind: 'video'
          },
          {
            slug: 'record-types',
            title: 'Record types',
            kind: 'video'
          },
          {
            slug: 'formula-fields',
            title: 'Formula fields',
            kind: 'video'
          },
          {
            slug: 'roll-up-summaries',
            title: 'Roll-up summaries',
            kind: 'video'
          },
          {
            slug: 'multi-currency',
            title: 'Multi-currency',
            kind: 'video'
          },
          {
            slug: 'person-accounts',
            title: 'Person accounts',
            kind: 'video'
          },
          {
            slug: 'schema-builder',
            title: 'Schema Builder',
            kind: 'video'
          },
          {
            slug: 'reading-an-object-model',
            title: 'Reading an object model',
            kind: 'video'
          }
        ]
      },
      {
        n: 9,
        slug: 'the-sales-org',
        title: 'The sales org',
        icon: 'i-lucide-building-2',
        lessons: [
          {
            slug: 'the-company-we-model',
            title: 'The company we model',
            kind: 'video'
          },
          {
            slug: 'leads',
            title: 'Leads',
            kind: 'video'
          },
          {
            slug: 'lead-status-and-source',
            title: 'Lead status and source',
            kind: 'video'
          },
          {
            slug: 'lead-conversion',
            title: 'Lead conversion',
            kind: 'video'
          },
          {
            slug: 'accounts',
            title: 'Accounts',
            kind: 'video'
          },
          {
            slug: 'account-hierarchy',
            title: 'Account hierarchy',
            kind: 'video'
          },
          {
            slug: 'contacts',
            title: 'Contacts',
            kind: 'video'
          },
          {
            slug: 'opportunities',
            title: 'Opportunities',
            kind: 'video'
          },
          {
            slug: 'stages-and-probability',
            title: 'Stages and probability',
            kind: 'video'
          },
          {
            slug: 'forecast-category',
            title: 'Forecast category',
            kind: 'video'
          },
          {
            slug: 'opportunity-contact-roles',
            title: 'Opportunity contact roles',
            kind: 'video'
          },
          {
            slug: 'opportunity-teams-and-splits',
            title: 'Opportunity teams and splits',
            kind: 'video'
          },
          {
            slug: 'products-and-price-books',
            title: 'Products and price books',
            kind: 'video'
          },
          {
            slug: 'opportunity-products',
            title: 'Opportunity products',
            kind: 'video'
          },
          {
            slug: 'quotes',
            title: 'Quotes',
            kind: 'video'
          },
          {
            slug: 'contracts-and-orders',
            title: 'Contracts and orders',
            kind: 'video'
          },
          {
            slug: 'campaigns',
            title: 'Campaigns',
            kind: 'video'
          },
          {
            slug: 'campaign-members',
            title: 'Campaign members',
            kind: 'video'
          },
          {
            slug: 'tasks-and-events',
            title: 'Tasks and events',
            kind: 'video'
          },
          {
            slug: 'users',
            title: 'Users',
            kind: 'video'
          },
          {
            slug: 'roles-and-the-hierarchy',
            title: 'Roles and the hierarchy',
            kind: 'video'
          },
          {
            slug: 'territories',
            title: 'Territories',
            kind: 'video'
          },
          {
            slug: 'forecasts-and-quotas',
            title: 'Forecasts and quotas',
            kind: 'video'
          },
          {
            slug: 'opportunity-history',
            title: 'Opportunity history',
            kind: 'video'
          },
          {
            slug: 'field-history',
            title: 'Field history',
            kind: 'video'
          },
          {
            slug: 'the-whole-model-on-one-page',
            title: 'The whole model on one page',
            kind: 'article'
          }
        ]
      },
      {
        n: 10,
        slug: 'the-service-org',
        title: 'The service org',
        icon: 'i-lucide-life-buoy',
        lessons: [
          {
            slug: 'cases',
            title: 'Cases',
            kind: 'video'
          },
          {
            slug: 'case-fields',
            title: 'Case fields',
            kind: 'video'
          },
          {
            slug: 'case-origin',
            title: 'Case origin',
            kind: 'video'
          },
          {
            slug: 'case-status-and-closure',
            title: 'Case status and closure',
            kind: 'video'
          },
          {
            slug: 'case-owner-and-queues',
            title: 'Case owner and queues',
            kind: 'video'
          },
          {
            slug: 'case-teams',
            title: 'Case teams',
            kind: 'video'
          },
          {
            slug: 'case-comments-and-emails',
            title: 'Case comments and emails',
            kind: 'video'
          },
          {
            slug: 'entitlements',
            title: 'Entitlements',
            kind: 'video'
          },
          {
            slug: 'milestones',
            title: 'Milestones',
            kind: 'video'
          },
          {
            slug: 'knowledge-articles',
            title: 'Knowledge articles',
            kind: 'video'
          },
          {
            slug: 'case-history',
            title: 'Case history',
            kind: 'video'
          },
          {
            slug: 'assets',
            title: 'Assets',
            kind: 'video'
          },
          {
            slug: 'the-service-model-on-one-page',
            title: 'The service model on one page',
            kind: 'article'
          }
        ]
      },
      {
        n: 11,
        slug: 'users-and-sharing',
        title: 'Users and sharing',
        icon: 'i-lucide-users',
        lessons: [
          {
            slug: 'users',
            title: 'Users',
            kind: 'video'
          },
          {
            slug: 'profiles',
            title: 'Profiles',
            kind: 'video'
          },
          {
            slug: 'permission-sets',
            title: 'Permission sets',
            kind: 'video'
          },
          {
            slug: 'permission-set-groups',
            title: 'Permission set groups',
            kind: 'video'
          },
          {
            slug: 'object-permissions',
            title: 'Object permissions',
            kind: 'video'
          },
          {
            slug: 'field-level-security',
            title: 'Field-level security',
            kind: 'video'
          },
          {
            slug: 'org-wide-defaults',
            title: 'Org-wide defaults',
            kind: 'video'
          },
          {
            slug: 'the-role-hierarchy',
            title: 'The role hierarchy',
            kind: 'video'
          },
          {
            slug: 'sharing-rules',
            title: 'Sharing rules',
            kind: 'video'
          },
          {
            slug: 'manual-sharing',
            title: 'Manual sharing',
            kind: 'video'
          },
          {
            slug: 'teams',
            title: 'Teams',
            kind: 'video'
          },
          {
            slug: 'territory-sharing',
            title: 'Territory sharing',
            kind: 'video'
          },
          {
            slug: 'public-groups',
            title: 'Public groups',
            kind: 'video'
          },
          {
            slug: 'queues',
            title: 'Queues',
            kind: 'video'
          },
          {
            slug: 'view-all-and-modify-all',
            title: 'View all and modify all',
            kind: 'video'
          },
          {
            slug: 'who-can-see-this-record',
            title: 'Who can see this record',
            kind: 'video'
          }
        ]
      },
      {
        n: 12,
        slug: 'automation-and-data',
        title: 'Automation and data',
        icon: 'i-lucide-zap',
        lessons: [
          {
            slug: 'validation-rules',
            title: 'Validation rules',
            kind: 'video'
          },
          {
            slug: 'required-fields',
            title: 'Required fields',
            kind: 'video'
          },
          {
            slug: 'default-values',
            title: 'Default values',
            kind: 'video'
          },
          {
            slug: 'flows',
            title: 'Flows',
            kind: 'video'
          },
          {
            slug: 'triggers',
            title: 'Triggers',
            kind: 'video'
          },
          {
            slug: 'stored-vs-calculated',
            title: 'Stored vs calculated',
            kind: 'video'
          },
          {
            slug: 'assignment-rules',
            title: 'Assignment rules',
            kind: 'video'
          },
          {
            slug: 'duplicate-rules',
            title: 'Duplicate rules',
            kind: 'video'
          },
          {
            slug: 'why-records-and-dashboards-disagree',
            title: 'Why records and dashboards disagree',
            kind: 'video'
          }
        ]
      },
      {
        n: 13,
        slug: 'data-quality-and-loading',
        title: 'Data quality and loading',
        icon: 'i-lucide-upload',
        lessons: [
          {
            slug: 'data-import-wizard',
            title: 'Data Import Wizard',
            kind: 'video'
          },
          {
            slug: 'data-loader',
            title: 'Data Loader',
            kind: 'video'
          },
          {
            slug: 'insert-update-upsert',
            title: 'Insert, update, upsert',
            kind: 'video'
          },
          {
            slug: 'dedupe',
            title: 'Dedupe',
            kind: 'video'
          },
          {
            slug: 'picklist-hygiene',
            title: 'Picklist hygiene',
            kind: 'video'
          },
          {
            slug: 'blank-vs-null',
            title: 'Blank vs null',
            kind: 'video'
          },
          {
            slug: 'deleted-and-archived-records',
            title: 'Deleted and archived records',
            kind: 'video'
          },
          {
            slug: 'data-volumes',
            title: 'Data volumes',
            kind: 'video'
          },
          {
            slug: 'a-data-dictionary',
            title: 'A data dictionary',
            kind: 'article'
          }
        ]
      },
      {
        n: 14,
        slug: 'reports-and-dashboards',
        title: 'Reports and dashboards',
        icon: 'i-lucide-file-chart-column',
        lessons: [
          {
            slug: 'report-types',
            title: 'Report types',
            kind: 'video'
          },
          {
            slug: 'tabular-summary-matrix',
            title: 'Tabular, summary, matrix',
            kind: 'video'
          },
          {
            slug: 'joined-reports',
            title: 'Joined reports',
            kind: 'video'
          },
          {
            slug: 'filters-and-cross-filters',
            title: 'Filters and cross filters',
            kind: 'video'
          },
          {
            slug: 'bucket-fields',
            title: 'Bucket fields',
            kind: 'video'
          },
          {
            slug: 'row-level-formulas',
            title: 'Row-level formulas',
            kind: 'video'
          },
          {
            slug: 'summary-formulas',
            title: 'Summary formulas',
            kind: 'video'
          },
          {
            slug: 'historical-trending',
            title: 'Historical trending',
            kind: 'video'
          },
          {
            slug: 'reporting-snapshots',
            title: 'Reporting snapshots',
            kind: 'video'
          },
          {
            slug: 'dashboards',
            title: 'Dashboards',
            kind: 'video'
          },
          {
            slug: 'dynamic-dashboards',
            title: 'Dynamic dashboards',
            kind: 'video'
          },
          {
            slug: 'where-reports-stop',
            title: 'Where reports stop',
            kind: 'video'
          }
        ]
      },
      {
        n: 15,
        slug: 'sales-data-questions',
        title: 'Sales data questions',
        icon: 'i-lucide-circle-help',
        lessons: [
          {
            slug: 'grain-what-one-row-means',
            title: 'Grain: what one row means',
            kind: 'video'
          },
          {
            slug: 'measures-dimensions-dates',
            title: 'Measures, dimensions, dates',
            kind: 'video'
          },
          {
            slug: 'funnel-questions',
            title: 'Funnel questions',
            kind: 'video'
          },
          {
            slug: 'pipeline-questions',
            title: 'Pipeline questions',
            kind: 'video'
          },
          {
            slug: 'forecast-questions',
            title: 'Forecast questions',
            kind: 'video'
          },
          {
            slug: 'activity-questions',
            title: 'Activity questions',
            kind: 'video'
          },
          {
            slug: 'customer-questions',
            title: 'Customer questions',
            kind: 'video'
          },
          {
            slug: 'service-questions',
            title: 'Service questions',
            kind: 'video'
          },
          {
            slug: 'from-question-to-dataset',
            title: 'From question to dataset',
            kind: 'video'
          }
        ]
      },
      {
        n: 16,
        slug: 'query-salesforce',
        title: 'Query Salesforce',
        icon: 'i-lucide-search-code',
        lessons: [
          {
            slug: 'soql-basics',
            title: 'SOQL basics',
            kind: 'video'
          },
          {
            slug: 'where-to-run-a-query',
            title: 'Where to run a query',
            kind: 'video'
          },
          {
            slug: 'filters',
            title: 'Filters',
            kind: 'video'
          },
          {
            slug: 'sort-and-limit',
            title: 'Sort and limit',
            kind: 'video'
          },
          {
            slug: 'relationship-names',
            title: 'Relationship names',
            kind: 'video'
          },
          {
            slug: 'parent-fields',
            title: 'Parent fields',
            kind: 'video'
          },
          {
            slug: 'child-subqueries',
            title: 'Child subqueries',
            kind: 'video'
          },
          {
            slug: 'semi-joins-and-anti-joins',
            title: 'Semi-joins and anti-joins',
            kind: 'video'
          },
          {
            slug: 'aggregates',
            title: 'Aggregates',
            kind: 'video'
          },
          {
            slug: 'group-by-and-having',
            title: 'Group by and having',
            kind: 'video'
          },
          {
            slug: 'date-literals',
            title: 'Date literals',
            kind: 'video'
          },
          {
            slug: 'null-and-empty',
            title: 'Null and empty',
            kind: 'video'
          },
          {
            slug: 'polymorphic-queries',
            title: 'Polymorphic queries',
            kind: 'video'
          },
          {
            slug: 'many-to-many-queries',
            title: 'Many-to-many queries',
            kind: 'video'
          },
          {
            slug: 'deleted-rows',
            title: 'Deleted rows',
            kind: 'video'
          },
          {
            slug: 'what-soql-cannot-do',
            title: 'What SOQL cannot do',
            kind: 'video'
          },
          {
            slug: 'where-crm-analytics-takes-over',
            title: 'Where CRM Analytics takes over',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'C',
    title: 'CRM Analytics building blocks',
    slug: 'crm-analytics-building-blocks',
    icon: 'i-lucide-blocks',
    tone: 'violet',
    sections: [
      {
        n: 17,
        slug: 'from-salesforce-to-crm-analytics',
        title: 'From Salesforce to CRM Analytics',
        icon: 'i-lucide-arrow-right-left',
        lessons: [
          {
            slug: 'object-to-dataset',
            title: 'Object to dataset',
            kind: 'video'
          },
          {
            slug: 'record-to-row',
            title: 'Record to row',
            kind: 'video'
          },
          {
            slug: 'field-to-column',
            title: 'Field to column',
            kind: 'video'
          },
          {
            slug: 'text-and-picklist-to-dimension',
            title: 'Text and picklist to dimension',
            kind: 'video'
          },
          {
            slug: 'number-and-currency-to-measure',
            title: 'Number and currency to measure',
            kind: 'video'
          },
          {
            slug: 'date-to-date-parts',
            title: 'Date to date parts',
            kind: 'video'
          },
          {
            slug: 'relationship-to-join',
            title: 'Relationship to join',
            kind: 'video'
          },
          {
            slug: 'report-type-to-recipe',
            title: 'Report type to recipe',
            kind: 'video'
          },
          {
            slug: 'formula-field-to-recipe-formula',
            title: 'Formula field to recipe formula',
            kind: 'video'
          },
          {
            slug: 'roll-up-to-aggregate',
            title: 'Roll-up to aggregate',
            kind: 'video'
          },
          {
            slug: 'record-type-to-filter',
            title: 'Record type to filter',
            kind: 'video'
          },
          {
            slug: 'sharing-to-row-security',
            title: 'Sharing to row security',
            kind: 'video'
          },
          {
            slug: 'role-hierarchy-to-flatten',
            title: 'Role hierarchy to flatten',
            kind: 'video'
          },
          {
            slug: 'history-to-snapshot',
            title: 'History to snapshot',
            kind: 'video'
          },
          {
            slug: 'report-to-lens',
            title: 'Report to lens',
            kind: 'video'
          },
          {
            slug: 'dashboard-to-dashboard',
            title: 'Dashboard to dashboard',
            kind: 'video'
          },
          {
            slug: 'the-vocabulary-on-one-page',
            title: 'The vocabulary on one page',
            kind: 'article'
          }
        ]
      },
      {
        n: 18,
        slug: 'the-pieces',
        title: 'The pieces',
        icon: 'i-lucide-puzzle',
        lessons: [
          {
            slug: 'apps',
            title: 'Apps',
            kind: 'video'
          },
          {
            slug: 'datasets',
            title: 'Datasets',
            kind: 'video'
          },
          {
            slug: 'lenses',
            title: 'Lenses',
            kind: 'video'
          },
          {
            slug: 'dashboards',
            title: 'Dashboards',
            kind: 'video'
          },
          {
            slug: 'recipes',
            title: 'Recipes',
            kind: 'video'
          },
          {
            slug: 'connections',
            title: 'Connections',
            kind: 'video'
          },
          {
            slug: 'how-the-pieces-fit',
            title: 'How the pieces fit',
            kind: 'video'
          },
          {
            slug: 'data-manager-tour',
            title: 'Data Manager tour',
            kind: 'video'
          },
          {
            slug: 'limits-to-know-early',
            title: 'Limits to know early',
            kind: 'video'
          }
        ]
      },
      {
        n: 19,
        slug: 'data-sync',
        title: 'Data Sync',
        icon: 'i-lucide-refresh-ccw',
        lessons: [
          {
            slug: 'why-data-is-copied',
            title: 'Why data is copied',
            kind: 'video'
          },
          {
            slug: 'the-local-salesforce-connection',
            title: 'The local Salesforce connection',
            kind: 'video'
          },
          {
            slug: 'pick-objects-and-fields',
            title: 'Pick objects and fields',
            kind: 'video'
          },
          {
            slug: 'full-sync',
            title: 'Full sync',
            kind: 'video'
          },
          {
            slug: 'incremental-sync',
            title: 'Incremental sync',
            kind: 'video'
          },
          {
            slug: 'periodic-full-sync',
            title: 'Periodic full sync',
            kind: 'video'
          },
          {
            slug: 'sync-filters',
            title: 'Sync filters',
            kind: 'video'
          },
          {
            slug: 'the-integration-user',
            title: 'The Integration User',
            kind: 'video'
          },
          {
            slug: 'field-access-and-missing-fields',
            title: 'Field access and missing fields',
            kind: 'video'
          },
          {
            slug: 'schedule-and-run-order',
            title: 'Schedule and run order',
            kind: 'video'
          },
          {
            slug: 'monitor-a-sync',
            title: 'Monitor a sync',
            kind: 'video'
          },
          {
            slug: 'fix-a-failed-sync',
            title: 'Fix a failed sync',
            kind: 'video'
          }
        ]
      },
      {
        n: 20,
        slug: 'sync-the-sales-org',
        title: 'Sync the sales org',
        icon: 'i-lucide-folder-sync',
        lessons: [
          {
            slug: 'plan-what-to-sync',
            title: 'Plan what to sync',
            kind: 'video'
          },
          {
            slug: 'sync-account',
            title: 'Sync Account',
            kind: 'video'
          },
          {
            slug: 'sync-contact',
            title: 'Sync Contact',
            kind: 'video'
          },
          {
            slug: 'sync-lead',
            title: 'Sync Lead',
            kind: 'video'
          },
          {
            slug: 'sync-opportunity',
            title: 'Sync Opportunity',
            kind: 'video'
          },
          {
            slug: 'sync-opportunity-products',
            title: 'Sync Opportunity products',
            kind: 'video'
          },
          {
            slug: 'sync-contact-roles',
            title: 'Sync contact roles',
            kind: 'video'
          },
          {
            slug: 'sync-campaign-and-members',
            title: 'Sync Campaign and members',
            kind: 'video'
          },
          {
            slug: 'sync-task-and-event',
            title: 'Sync Task and Event',
            kind: 'video'
          },
          {
            slug: 'sync-case',
            title: 'Sync Case',
            kind: 'video'
          },
          {
            slug: 'sync-user-and-userrole',
            title: 'Sync User and UserRole',
            kind: 'video'
          },
          {
            slug: 'sync-history-objects',
            title: 'Sync history objects',
            kind: 'video'
          },
          {
            slug: 'sync-quotas-and-forecasts',
            title: 'Sync quotas and forecasts',
            kind: 'video'
          },
          {
            slug: 'formula-fields-in-sync',
            title: 'Formula fields in sync',
            kind: 'video'
          },
          {
            slug: 'multi-currency-in-sync',
            title: 'Multi-currency in sync',
            kind: 'video'
          },
          {
            slug: 'check-row-counts',
            title: 'Check row counts',
            kind: 'video'
          }
        ]
      },
      {
        n: 21,
        slug: 'external-data',
        title: 'External data',
        icon: 'i-lucide-plug',
        lessons: [
          {
            slug: 'upload-a-csv',
            title: 'Upload a CSV',
            kind: 'video'
          },
          {
            slug: 'the-csv-schema-file',
            title: 'The CSV schema file',
            kind: 'video'
          },
          {
            slug: 'replace-and-append',
            title: 'Replace and append',
            kind: 'video'
          },
          {
            slug: 'connectors-overview',
            title: 'Connectors overview',
            kind: 'video'
          },
          {
            slug: 'a-second-salesforce-org',
            title: 'A second Salesforce org',
            kind: 'video'
          },
          {
            slug: 'warehouse-connectors',
            title: 'Warehouse connectors',
            kind: 'video'
          },
          {
            slug: 'cloud-storage-connectors',
            title: 'Cloud storage connectors',
            kind: 'video'
          },
          {
            slug: 'output-connectors',
            title: 'Output connectors',
            kind: 'video'
          },
          {
            slug: 'the-external-data-api',
            title: 'The External Data API',
            kind: 'video'
          },
          {
            slug: 'live-datasets',
            title: 'Live datasets',
            kind: 'video'
          }
        ]
      },
      {
        n: 22,
        slug: 'datasets',
        title: 'Datasets',
        icon: 'i-lucide-table-2',
        lessons: [
          {
            slug: 'inside-a-dataset',
            title: 'Inside a dataset',
            kind: 'video'
          },
          {
            slug: 'dimensions',
            title: 'Dimensions',
            kind: 'video'
          },
          {
            slug: 'measures',
            title: 'Measures',
            kind: 'video'
          },
          {
            slug: 'dates',
            title: 'Dates',
            kind: 'video'
          },
          {
            slug: 'multi-value-fields',
            title: 'Multi-value fields',
            kind: 'video'
          },
          {
            slug: 'nulls',
            title: 'Nulls',
            kind: 'video'
          },
          {
            slug: 'grain-and-uniqueness',
            title: 'Grain and uniqueness',
            kind: 'video'
          },
          {
            slug: 'wide-vs-tall',
            title: 'Wide vs tall',
            kind: 'video'
          },
          {
            slug: 'dataset-versions',
            title: 'Dataset versions',
            kind: 'video'
          },
          {
            slug: 'edit-a-dataset',
            title: 'Edit a dataset',
            kind: 'video'
          },
          {
            slug: 'dataset-usage-and-lineage',
            title: 'Dataset usage and lineage',
            kind: 'video'
          }
        ]
      },
      {
        n: 23,
        slug: 'dataset-metadata',
        title: 'Dataset metadata',
        icon: 'i-lucide-tags',
        lessons: [
          {
            slug: 'what-xmd-is',
            title: 'What XMD is',
            kind: 'video'
          },
          {
            slug: 'labels',
            title: 'Labels',
            kind: 'video'
          },
          {
            slug: 'number-formats',
            title: 'Number formats',
            kind: 'video'
          },
          {
            slug: 'value-colours',
            title: 'Value colours',
            kind: 'video'
          },
          {
            slug: 'default-fields',
            title: 'Default fields',
            kind: 'video'
          },
          {
            slug: 'derived-dimensions',
            title: 'Derived dimensions',
            kind: 'video'
          },
          {
            slug: 'derived-measures',
            title: 'Derived measures',
            kind: 'video'
          },
          {
            slug: 'record-actions',
            title: 'Record actions',
            kind: 'video'
          },
          {
            slug: 'date-and-fiscal-settings',
            title: 'Date and fiscal settings',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'D',
    title: 'Data Prep',
    slug: 'data-prep',
    icon: 'i-lucide-workflow',
    tone: 'teal',
    sections: [
      {
        n: 24,
        slug: 'recipe-basics',
        title: 'Recipe basics',
        icon: 'i-lucide-chef-hat',
        lessons: [
          {
            slug: 'what-a-recipe-is',
            title: 'What a recipe is',
            kind: 'video'
          },
          {
            slug: 'the-canvas',
            title: 'The canvas',
            kind: 'video'
          },
          {
            slug: 'input-node',
            title: 'Input node',
            kind: 'video'
          },
          {
            slug: 'preview-and-column-profile',
            title: 'Preview and column profile',
            kind: 'video'
          },
          {
            slug: 'filter-node',
            title: 'Filter node',
            kind: 'video'
          },
          {
            slug: 'transform-node',
            title: 'Transform node',
            kind: 'video'
          },
          {
            slug: 'output-node',
            title: 'Output node',
            kind: 'video'
          },
          {
            slug: 'run-a-recipe',
            title: 'Run a recipe',
            kind: 'video'
          },
          {
            slug: 'read-the-run-log',
            title: 'Read the run log',
            kind: 'video'
          },
          {
            slug: 'name-and-document-nodes',
            title: 'Name and document nodes',
            kind: 'video'
          }
        ]
      },
      {
        n: 25,
        slug: 'joins',
        title: 'Joins',
        icon: 'i-lucide-merge',
        lessons: [
          {
            slug: 'why-join',
            title: 'Why join',
            kind: 'video'
          },
          {
            slug: 'keys',
            title: 'Keys',
            kind: 'video'
          },
          {
            slug: 'lookup',
            title: 'Lookup',
            kind: 'video'
          },
          {
            slug: 'lookup-no-match',
            title: 'Lookup: no match',
            kind: 'video'
          },
          {
            slug: 'lookup-many-matches',
            title: 'Lookup: many matches',
            kind: 'video'
          },
          {
            slug: 'lookup-multiple-values',
            title: 'Lookup multiple values',
            kind: 'video'
          },
          {
            slug: 'left-join',
            title: 'Left join',
            kind: 'video'
          },
          {
            slug: 'right-join',
            title: 'Right join',
            kind: 'video'
          },
          {
            slug: 'inner-join',
            title: 'Inner join',
            kind: 'video'
          },
          {
            slug: 'outer-join',
            title: 'Outer join',
            kind: 'video'
          },
          {
            slug: 'cross-join',
            title: 'Cross join',
            kind: 'video'
          },
          {
            slug: 'multiple-keys',
            title: 'Multiple keys',
            kind: 'video'
          },
          {
            slug: 'row-multiplication',
            title: 'Row multiplication',
            kind: 'video'
          },
          {
            slug: 'fan-out-and-double-counting',
            title: 'Fan-out and double counting',
            kind: 'video'
          },
          {
            slug: 'join-many-to-many',
            title: 'Join many-to-many',
            kind: 'video'
          },
          {
            slug: 'self-join',
            title: 'Self join',
            kind: 'video'
          },
          {
            slug: 'join-order',
            title: 'Join order',
            kind: 'video'
          },
          {
            slug: 'pick-the-right-join',
            title: 'Pick the right join',
            kind: 'video'
          }
        ]
      },
      {
        n: 26,
        slug: 'append-and-aggregate',
        title: 'Append and aggregate',
        icon: 'i-lucide-layers',
        lessons: [
          {
            slug: 'append',
            title: 'Append',
            kind: 'video'
          },
          {
            slug: 'map-columns-in-an-append',
            title: 'Map columns in an append',
            kind: 'video'
          },
          {
            slug: 'disallowed-and-missing-columns',
            title: 'Disallowed and missing columns',
            kind: 'video'
          },
          {
            slug: 'aggregate-node',
            title: 'Aggregate node',
            kind: 'video'
          },
          {
            slug: 'group-columns',
            title: 'Group columns',
            kind: 'video'
          },
          {
            slug: 'sum-average-count',
            title: 'Sum, average, count',
            kind: 'video'
          },
          {
            slug: 'unique-count',
            title: 'Unique count',
            kind: 'video'
          },
          {
            slug: 'min-max-first-last',
            title: 'Min, max, first, last',
            kind: 'video'
          },
          {
            slug: 'hierarchical-aggregates',
            title: 'Hierarchical aggregates',
            kind: 'video'
          },
          {
            slug: 'aggregate-then-join-back',
            title: 'Aggregate then join back',
            kind: 'video'
          }
        ]
      },
      {
        n: 27,
        slug: 'formulas',
        title: 'Formulas',
        icon: 'i-lucide-sigma',
        lessons: [
          {
            slug: 'the-formula-editor',
            title: 'The formula editor',
            kind: 'video'
          },
          {
            slug: 'output-type',
            title: 'Output type',
            kind: 'video'
          },
          {
            slug: 'operators',
            title: 'Operators',
            kind: 'video'
          },
          {
            slug: 'case',
            title: 'Case',
            kind: 'video'
          },
          {
            slug: 'nested-case',
            title: 'Nested case',
            kind: 'video'
          },
          {
            slug: 'null-handling',
            title: 'Null handling',
            kind: 'video'
          },
          {
            slug: 'coalesce',
            title: 'Coalesce',
            kind: 'video'
          },
          {
            slug: 'compare-columns',
            title: 'Compare columns',
            kind: 'video'
          },
          {
            slug: 'boolean-logic',
            title: 'Boolean logic',
            kind: 'video'
          },
          {
            slug: 'multi-row-formulas',
            title: 'Multi-row formulas',
            kind: 'video'
          },
          {
            slug: 'row-offsets',
            title: 'Row offsets',
            kind: 'video'
          },
          {
            slug: 'debug-a-formula',
            title: 'Debug a formula',
            kind: 'video'
          }
        ]
      },
      {
        n: 28,
        slug: 'number-functions',
        title: 'Number functions',
        icon: 'i-lucide-hash',
        lessons: [
          {
            slug: 'round',
            title: 'Round',
            kind: 'article'
          },
          {
            slug: 'floor-and-ceiling',
            title: 'Floor and ceiling',
            kind: 'article'
          },
          {
            slug: 'truncate',
            title: 'Truncate',
            kind: 'article'
          },
          {
            slug: 'absolute-value',
            title: 'Absolute value',
            kind: 'article'
          },
          {
            slug: 'power-and-square-root',
            title: 'Power and square root',
            kind: 'article'
          },
          {
            slug: 'modulo',
            title: 'Modulo',
            kind: 'article'
          },
          {
            slug: 'log-and-exponent',
            title: 'Log and exponent',
            kind: 'article'
          },
          {
            slug: 'greatest-and-least',
            title: 'Greatest and least',
            kind: 'article'
          },
          {
            slug: 'number-to-text',
            title: 'Number to text',
            kind: 'article'
          },
          {
            slug: 'text-to-number',
            title: 'Text to number',
            kind: 'article'
          },
          {
            slug: 'precision-and-scale',
            title: 'Precision and scale',
            kind: 'article'
          },
          {
            slug: 'divide-by-zero',
            title: 'Divide by zero',
            kind: 'article'
          }
        ]
      },
      {
        n: 29,
        slug: 'text-functions',
        title: 'Text functions',
        icon: 'i-lucide-type',
        lessons: [
          {
            slug: 'concat',
            title: 'Concat',
            kind: 'article'
          },
          {
            slug: 'length',
            title: 'Length',
            kind: 'article'
          },
          {
            slug: 'upper-lower-initcap',
            title: 'Upper, lower, initcap',
            kind: 'article'
          },
          {
            slug: 'trim',
            title: 'Trim',
            kind: 'article'
          },
          {
            slug: 'substring',
            title: 'Substring',
            kind: 'article'
          },
          {
            slug: 'left-and-right',
            title: 'Left and right',
            kind: 'article'
          },
          {
            slug: 'position-of-text',
            title: 'Position of text',
            kind: 'article'
          },
          {
            slug: 'replace',
            title: 'Replace',
            kind: 'article'
          },
          {
            slug: 'split',
            title: 'Split',
            kind: 'article'
          },
          {
            slug: 'pad',
            title: 'Pad',
            kind: 'article'
          },
          {
            slug: 'starts-with-ends-with-contains',
            title: 'Starts with, ends with, contains',
            kind: 'article'
          },
          {
            slug: 'regular-expressions',
            title: 'Regular expressions',
            kind: 'article'
          },
          {
            slug: 'clean-messy-text',
            title: 'Clean messy text',
            kind: 'article'
          },
          {
            slug: 'build-keys-from-text',
            title: 'Build keys from text',
            kind: 'article'
          }
        ]
      },
      {
        n: 30,
        slug: 'dates',
        title: 'Dates',
        icon: 'i-lucide-calendar',
        lessons: [
          {
            slug: 'how-dates-are-stored',
            title: 'How dates are stored',
            kind: 'video'
          },
          {
            slug: 'date-vs-date-time',
            title: 'Date vs date-time',
            kind: 'video'
          },
          {
            slug: 'date-formats',
            title: 'Date formats',
            kind: 'video'
          },
          {
            slug: 'text-to-date',
            title: 'Text to date',
            kind: 'video'
          },
          {
            slug: 'date-to-text',
            title: 'Date to text',
            kind: 'video'
          },
          {
            slug: 'date-parts',
            title: 'Date parts',
            kind: 'video'
          },
          {
            slug: 'today-and-now',
            title: 'Today and now',
            kind: 'video'
          },
          {
            slug: 'date-difference',
            title: 'Date difference',
            kind: 'video'
          },
          {
            slug: 'add-days',
            title: 'Add days',
            kind: 'video'
          },
          {
            slug: 'add-months',
            title: 'Add months',
            kind: 'video'
          },
          {
            slug: 'first-and-last-day',
            title: 'First and last day',
            kind: 'video'
          },
          {
            slug: 'day-of-week',
            title: 'Day of week',
            kind: 'video'
          },
          {
            slug: 'week-numbers',
            title: 'Week numbers',
            kind: 'video'
          },
          {
            slug: 'quarters',
            title: 'Quarters',
            kind: 'video'
          },
          {
            slug: 'fiscal-years',
            title: 'Fiscal years',
            kind: 'video'
          },
          {
            slug: 'custom-fiscal-calendars',
            title: 'Custom fiscal calendars',
            kind: 'video'
          },
          {
            slug: 'time-zones',
            title: 'Time zones',
            kind: 'video'
          },
          {
            slug: 'epoch-seconds',
            title: 'Epoch seconds',
            kind: 'video'
          },
          {
            slug: 'age-and-duration',
            title: 'Age and duration',
            kind: 'video'
          },
          {
            slug: 'business-days',
            title: 'Business days',
            kind: 'video'
          },
          {
            slug: 'relative-date-flags',
            title: 'Relative date flags',
            kind: 'video'
          },
          {
            slug: 'period-over-period',
            title: 'Period over period',
            kind: 'video'
          },
          {
            slug: 'a-date-table',
            title: 'A date table',
            kind: 'video'
          }
        ]
      },
      {
        n: 31,
        slug: 'buckets-and-flags',
        title: 'Buckets and flags',
        icon: 'i-lucide-archive',
        lessons: [
          {
            slug: 'bucket-a-dimension',
            title: 'Bucket a dimension',
            kind: 'video'
          },
          {
            slug: 'bucket-a-measure',
            title: 'Bucket a measure',
            kind: 'video'
          },
          {
            slug: 'bucket-a-date',
            title: 'Bucket a date',
            kind: 'video'
          },
          {
            slug: 'flags',
            title: 'Flags',
            kind: 'video'
          },
          {
            slug: 'tiers-and-bands',
            title: 'Tiers and bands',
            kind: 'video'
          },
          {
            slug: 'other-and-unknown',
            title: 'Other and unknown',
            kind: 'video'
          }
        ]
      },
      {
        n: 32,
        slug: 'window-functions',
        title: 'Window functions',
        icon: 'i-lucide-gallery-horizontal',
        lessons: [
          {
            slug: 'what-a-window-is',
            title: 'What a window is',
            kind: 'video'
          },
          {
            slug: 'partition',
            title: 'Partition',
            kind: 'video'
          },
          {
            slug: 'order',
            title: 'Order',
            kind: 'video'
          },
          {
            slug: 'row-number',
            title: 'Row number',
            kind: 'video'
          },
          {
            slug: 'rank',
            title: 'Rank',
            kind: 'video'
          },
          {
            slug: 'dense-rank',
            title: 'Dense rank',
            kind: 'video'
          },
          {
            slug: 'running-total',
            title: 'Running total',
            kind: 'video'
          },
          {
            slug: 'moving-average',
            title: 'Moving average',
            kind: 'video'
          },
          {
            slug: 'lag',
            title: 'Lag',
            kind: 'video'
          },
          {
            slug: 'lead',
            title: 'Lead',
            kind: 'video'
          },
          {
            slug: 'first-and-last-value',
            title: 'First and last value',
            kind: 'video'
          },
          {
            slug: 'percent-of-total',
            title: 'Percent of total',
            kind: 'video'
          },
          {
            slug: 'deduplicate-with-a-window',
            title: 'Deduplicate with a window',
            kind: 'video'
          }
        ]
      },
      {
        n: 33,
        slug: 'reshape',
        title: 'Reshape',
        icon: 'i-lucide-shuffle',
        lessons: [
          {
            slug: 'flatten-a-hierarchy',
            title: 'Flatten a hierarchy',
            kind: 'video'
          },
          {
            slug: 'flatten-for-the-role-hierarchy',
            title: 'Flatten for the role hierarchy',
            kind: 'video'
          },
          {
            slug: 'split',
            title: 'Split',
            kind: 'video'
          },
          {
            slug: 'extract',
            title: 'Extract',
            kind: 'video'
          },
          {
            slug: 'transpose-columns-to-rows',
            title: 'Transpose columns to rows',
            kind: 'video'
          },
          {
            slug: 'pivot-rows-to-columns',
            title: 'Pivot rows to columns',
            kind: 'video'
          },
          {
            slug: 'drop-and-keep-columns',
            title: 'Drop and keep columns',
            kind: 'video'
          },
          {
            slug: 'rename-and-relabel',
            title: 'Rename and relabel',
            kind: 'video'
          },
          {
            slug: 'edit-attributes',
            title: 'Edit attributes',
            kind: 'video'
          },
          {
            slug: 'dimension-to-measure',
            title: 'Dimension to measure',
            kind: 'video'
          },
          {
            slug: 'measure-to-dimension',
            title: 'Measure to dimension',
            kind: 'video'
          }
        ]
      },
      {
        n: 34,
        slug: 'smart-transforms',
        title: 'Smart transforms',
        icon: 'i-lucide-wand-sparkles',
        lessons: [
          {
            slug: 'predict-missing-values',
            title: 'Predict missing values',
            kind: 'video'
          },
          {
            slug: 'detect-sentiment',
            title: 'Detect sentiment',
            kind: 'video'
          },
          {
            slug: 'cluster',
            title: 'Cluster',
            kind: 'video'
          },
          {
            slug: 'time-series-forecast',
            title: 'Time series forecast',
            kind: 'video'
          },
          {
            slug: 'discovery-predict',
            title: 'Discovery predict',
            kind: 'video'
          },
          {
            slug: 'fuzzy-match',
            title: 'Fuzzy match',
            kind: 'video'
          }
        ]
      },
      {
        n: 35,
        slug: 'outputs-and-runs',
        title: 'Outputs and runs',
        icon: 'i-lucide-play',
        lessons: [
          {
            slug: 'output-to-a-dataset',
            title: 'Output to a dataset',
            kind: 'video'
          },
          {
            slug: 'output-to-csv',
            title: 'Output to CSV',
            kind: 'video'
          },
          {
            slug: 'output-to-salesforce-objects',
            title: 'Output to Salesforce objects',
            kind: 'video'
          },
          {
            slug: 'output-to-a-connection',
            title: 'Output to a connection',
            kind: 'video'
          },
          {
            slug: 'schedule-a-recipe',
            title: 'Schedule a recipe',
            kind: 'video'
          },
          {
            slug: 'event-based-schedules',
            title: 'Event-based schedules',
            kind: 'video'
          },
          {
            slug: 'run-order',
            title: 'Run order',
            kind: 'video'
          },
          {
            slug: 'notifications',
            title: 'Notifications',
            kind: 'video'
          },
          {
            slug: 'staged-data',
            title: 'Staged data',
            kind: 'video'
          },
          {
            slug: 'version-and-restore',
            title: 'Version and restore',
            kind: 'video'
          }
        ]
      },
      {
        n: 36,
        slug: 'dataflows',
        title: 'Dataflows',
        icon: 'i-lucide-git-branch',
        lessons: [
          {
            slug: 'what-a-dataflow-is',
            title: 'What a dataflow is',
            kind: 'video'
          },
          {
            slug: 'dataflow-vs-recipe',
            title: 'Dataflow vs recipe',
            kind: 'video'
          },
          {
            slug: 'read-a-dataflow',
            title: 'Read a dataflow',
            kind: 'video'
          },
          {
            slug: 'common-dataflow-nodes',
            title: 'Common dataflow nodes',
            kind: 'video'
          },
          {
            slug: 'convert-to-a-recipe',
            title: 'Convert to a recipe',
            kind: 'video'
          },
          {
            slug: 'when-you-still-meet-them',
            title: 'When you still meet them',
            kind: 'video'
          }
        ]
      },
      {
        n: 37,
        slug: 'data-architecture',
        title: 'Data architecture',
        icon: 'i-lucide-network',
        lessons: [
          {
            slug: 'one-dataset-or-many',
            title: 'One dataset or many',
            kind: 'video'
          },
          {
            slug: 'choose-the-grain',
            title: 'Choose the grain',
            kind: 'video'
          },
          {
            slug: 'the-sales-model-as-datasets',
            title: 'The sales model as datasets',
            kind: 'video'
          },
          {
            slug: 'opportunity-dataset',
            title: 'Opportunity dataset',
            kind: 'video'
          },
          {
            slug: 'opportunity-product-dataset',
            title: 'Opportunity product dataset',
            kind: 'video'
          },
          {
            slug: 'activity-dataset',
            title: 'Activity dataset',
            kind: 'video'
          },
          {
            slug: 'lead-and-funnel-dataset',
            title: 'Lead and funnel dataset',
            kind: 'video'
          },
          {
            slug: 'account-dataset',
            title: 'Account dataset',
            kind: 'video'
          },
          {
            slug: 'quota-and-target-dataset',
            title: 'Quota and target dataset',
            kind: 'video'
          },
          {
            slug: 'user-and-role-dataset',
            title: 'User and role dataset',
            kind: 'video'
          },
          {
            slug: 'snapshots',
            title: 'Snapshots',
            kind: 'video'
          },
          {
            slug: 'trend-datasets',
            title: 'Trend datasets',
            kind: 'video'
          },
          {
            slug: 'history-datasets',
            title: 'History datasets',
            kind: 'video'
          },
          {
            slug: 'shared-dimensions',
            title: 'Shared dimensions',
            kind: 'video'
          },
          {
            slug: 'naming-rules',
            title: 'Naming rules',
            kind: 'article'
          },
          {
            slug: 'recipe-layers',
            title: 'Recipe layers',
            kind: 'video'
          },
          {
            slug: 'limits-and-row-counts',
            title: 'Limits and row counts',
            kind: 'video'
          },
          {
            slug: 'document-the-architecture',
            title: 'Document the architecture',
            kind: 'video'
          }
        ]
      },
      {
        n: 38,
        slug: 'complex-cases',
        title: 'Complex cases',
        icon: 'i-lucide-brain',
        lessons: [
          {
            slug: 'many-to-many-contact-roles',
            title: 'Many-to-many: contact roles',
            kind: 'video'
          },
          {
            slug: 'many-to-many-campaign-influence',
            title: 'Many-to-many: campaign influence',
            kind: 'video'
          },
          {
            slug: 'line-items-without-double-counting',
            title: 'Line items without double counting',
            kind: 'video'
          },
          {
            slug: 'splits-and-teams',
            title: 'Splits and teams',
            kind: 'video'
          },
          {
            slug: 'account-hierarchy-roll-up',
            title: 'Account hierarchy roll-up',
            kind: 'video'
          },
          {
            slug: 'polymorphic-activities',
            title: 'Polymorphic activities',
            kind: 'video'
          },
          {
            slug: 'activities-to-opportunities',
            title: 'Activities to opportunities',
            kind: 'video'
          },
          {
            slug: 'multi-currency-amounts',
            title: 'Multi-currency amounts',
            kind: 'video'
          },
          {
            slug: 'dated-exchange-rates',
            title: 'Dated exchange rates',
            kind: 'video'
          },
          {
            slug: 'quota-vs-actual',
            title: 'Quota vs actual',
            kind: 'video'
          },
          {
            slug: 'open-and-closed-in-one-dataset',
            title: 'Open and closed in one dataset',
            kind: 'video'
          },
          {
            slug: 'stage-history-to-durations',
            title: 'Stage history to durations',
            kind: 'video'
          },
          {
            slug: 'pipeline-snapshots',
            title: 'Pipeline snapshots',
            kind: 'video'
          },
          {
            slug: 'slowly-changing-owners',
            title: 'Slowly changing owners',
            kind: 'video'
          },
          {
            slug: 'late-arriving-data',
            title: 'Late-arriving data',
            kind: 'video'
          },
          {
            slug: 'two-orgs-one-dataset',
            title: 'Two orgs, one dataset',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'E',
    title: 'Explore and visualize',
    slug: 'explore-and-visualize',
    icon: 'i-lucide-chart-column',
    tone: 'pink',
    sections: [
      {
        n: 39,
        slug: 'lenses',
        title: 'Lenses',
        icon: 'i-lucide-scan-search',
        lessons: [
          {
            slug: 'open-a-dataset',
            title: 'Open a dataset',
            kind: 'video'
          },
          {
            slug: 'measures',
            title: 'Measures',
            kind: 'video'
          },
          {
            slug: 'group',
            title: 'Group',
            kind: 'video'
          },
          {
            slug: 'filter',
            title: 'Filter',
            kind: 'video'
          },
          {
            slug: 'sort-and-limit',
            title: 'Sort and limit',
            kind: 'video'
          },
          {
            slug: 'table-mode',
            title: 'Table mode',
            kind: 'video'
          },
          {
            slug: 'chart-mode',
            title: 'Chart mode',
            kind: 'video'
          },
          {
            slug: 'compare-mode',
            title: 'Compare mode',
            kind: 'video'
          },
          {
            slug: 'date-groupings',
            title: 'Date groupings',
            kind: 'video'
          },
          {
            slug: 'save-and-clip',
            title: 'Save and clip',
            kind: 'video'
          },
          {
            slug: 'lens-to-dashboard',
            title: 'Lens to dashboard',
            kind: 'video'
          },
          {
            slug: 'explore-with-natural-language',
            title: 'Explore with natural language',
            kind: 'video'
          }
        ]
      },
      {
        n: 40,
        slug: 'charts',
        title: 'Charts',
        icon: 'i-lucide-chart-pie',
        lessons: [
          {
            slug: 'choose-a-chart',
            title: 'Choose a chart',
            kind: 'video'
          },
          {
            slug: 'bar-and-column',
            title: 'Bar and column',
            kind: 'video'
          },
          {
            slug: 'stacked-bar',
            title: 'Stacked bar',
            kind: 'video'
          },
          {
            slug: 'line',
            title: 'Line',
            kind: 'video'
          },
          {
            slug: 'timeline',
            title: 'Timeline',
            kind: 'video'
          },
          {
            slug: 'area',
            title: 'Area',
            kind: 'video'
          },
          {
            slug: 'combo',
            title: 'Combo',
            kind: 'video'
          },
          {
            slug: 'donut',
            title: 'Donut',
            kind: 'video'
          },
          {
            slug: 'funnel',
            title: 'Funnel',
            kind: 'video'
          },
          {
            slug: 'waterfall',
            title: 'Waterfall',
            kind: 'video'
          },
          {
            slug: 'scatter',
            title: 'Scatter',
            kind: 'video'
          },
          {
            slug: 'bubble',
            title: 'Bubble',
            kind: 'video'
          },
          {
            slug: 'heat-map',
            title: 'Heat map',
            kind: 'video'
          },
          {
            slug: 'treemap',
            title: 'Treemap',
            kind: 'video'
          },
          {
            slug: 'gauge',
            title: 'Gauge',
            kind: 'video'
          },
          {
            slug: 'rating-and-bullet',
            title: 'Rating and bullet',
            kind: 'video'
          },
          {
            slug: 'sankey',
            title: 'Sankey',
            kind: 'video'
          },
          {
            slug: 'origami-and-pyramid',
            title: 'Origami and pyramid',
            kind: 'video'
          },
          {
            slug: 'maps',
            title: 'Maps',
            kind: 'video'
          },
          {
            slug: 'custom-maps',
            title: 'Custom maps',
            kind: 'video'
          },
          {
            slug: 'chart-properties',
            title: 'Chart properties',
            kind: 'video'
          },
          {
            slug: 'axes-and-scales',
            title: 'Axes and scales',
            kind: 'video'
          },
          {
            slug: 'reference-lines',
            title: 'Reference lines',
            kind: 'video'
          },
          {
            slug: 'conditional-formatting',
            title: 'Conditional formatting',
            kind: 'video'
          },
          {
            slug: 'small-multiples',
            title: 'Small multiples',
            kind: 'video'
          }
        ]
      },
      {
        n: 41,
        slug: 'tables',
        title: 'Tables',
        icon: 'i-lucide-table',
        lessons: [
          {
            slug: 'values-table',
            title: 'Values table',
            kind: 'video'
          },
          {
            slug: 'pivot-table',
            title: 'Pivot table',
            kind: 'video'
          },
          {
            slug: 'compare-table',
            title: 'Compare table',
            kind: 'video'
          },
          {
            slug: 'column-formulas',
            title: 'Column formulas',
            kind: 'video'
          },
          {
            slug: 'running-total-column',
            title: 'Running total column',
            kind: 'video'
          },
          {
            slug: 'change-from-previous',
            title: 'Change from previous',
            kind: 'video'
          },
          {
            slug: 'percent-of-total',
            title: 'Percent of total',
            kind: 'video'
          },
          {
            slug: 'rank-column',
            title: 'Rank column',
            kind: 'video'
          },
          {
            slug: 'sliding-window',
            title: 'Sliding window',
            kind: 'video'
          },
          {
            slug: 'totals-and-subtotals',
            title: 'Totals and subtotals',
            kind: 'video'
          },
          {
            slug: 'table-formatting',
            title: 'Table formatting',
            kind: 'video'
          },
          {
            slug: 'conditional-formatting-in-tables',
            title: 'Conditional formatting in tables',
            kind: 'video'
          },
          {
            slug: 'wide-tables-and-export',
            title: 'Wide tables and export',
            kind: 'video'
          }
        ]
      },
      {
        n: 42,
        slug: 'dashboard-basics',
        title: 'Dashboard basics',
        icon: 'i-lucide-layout-dashboard',
        lessons: [
          {
            slug: 'the-dashboard-designer',
            title: 'The dashboard designer',
            kind: 'video'
          },
          {
            slug: 'grid-and-layout',
            title: 'Grid and layout',
            kind: 'video'
          },
          {
            slug: 'add-a-query',
            title: 'Add a query',
            kind: 'video'
          },
          {
            slug: 'number-widget',
            title: 'Number widget',
            kind: 'video'
          },
          {
            slug: 'chart-widget',
            title: 'Chart widget',
            kind: 'video'
          },
          {
            slug: 'table-widget',
            title: 'Table widget',
            kind: 'video'
          },
          {
            slug: 'text-widget',
            title: 'Text widget',
            kind: 'video'
          },
          {
            slug: 'image-widget',
            title: 'Image widget',
            kind: 'video'
          },
          {
            slug: 'container-widget',
            title: 'Container widget',
            kind: 'video'
          },
          {
            slug: 'link-widget',
            title: 'Link widget',
            kind: 'video'
          },
          {
            slug: 'navigation-widget',
            title: 'Navigation widget',
            kind: 'video'
          },
          {
            slug: 'preview-and-save',
            title: 'Preview and save',
            kind: 'video'
          },
          {
            slug: 'versions',
            title: 'Versions',
            kind: 'video'
          }
        ]
      },
      {
        n: 43,
        slug: 'dashboard-filters',
        title: 'Dashboard filters',
        icon: 'i-lucide-list-filter',
        lessons: [
          {
            slug: 'global-filters',
            title: 'Global filters',
            kind: 'video'
          },
          {
            slug: 'list-widget',
            title: 'List widget',
            kind: 'video'
          },
          {
            slug: 'date-widget',
            title: 'Date widget',
            kind: 'video'
          },
          {
            slug: 'range-widget',
            title: 'Range widget',
            kind: 'video'
          },
          {
            slug: 'toggle-widget',
            title: 'Toggle widget',
            kind: 'video'
          },
          {
            slug: 'filter-panel',
            title: 'Filter panel',
            kind: 'video'
          },
          {
            slug: 'initial-selections',
            title: 'Initial selections',
            kind: 'video'
          },
          {
            slug: 'single-vs-multi-select',
            title: 'Single vs multi select',
            kind: 'video'
          },
          {
            slug: 'required-selections',
            title: 'Required selections',
            kind: 'video'
          },
          {
            slug: 'filters-across-datasets',
            title: 'Filters across datasets',
            kind: 'video'
          },
          {
            slug: 'saved-views',
            title: 'Saved views',
            kind: 'video'
          }
        ]
      },
      {
        n: 44,
        slug: 'layout',
        title: 'Layout',
        icon: 'i-lucide-layout-template',
        lessons: [
          {
            slug: 'pages',
            title: 'Pages',
            kind: 'video'
          },
          {
            slug: 'page-navigation',
            title: 'Page navigation',
            kind: 'video'
          },
          {
            slug: 'mobile-layouts',
            title: 'Mobile layouts',
            kind: 'video'
          },
          {
            slug: 'device-selectors',
            title: 'Device selectors',
            kind: 'video'
          },
          {
            slug: 'container-tricks',
            title: 'Container tricks',
            kind: 'video'
          },
          {
            slug: 'show-and-hide-with-pages',
            title: 'Show and hide with pages',
            kind: 'video'
          },
          {
            slug: 'tooltips',
            title: 'Tooltips',
            kind: 'video'
          },
          {
            slug: 'dashboard-components',
            title: 'Dashboard components',
            kind: 'video'
          },
          {
            slug: 'reuse-a-component',
            title: 'Reuse a component',
            kind: 'video'
          }
        ]
      },
      {
        n: 45,
        slug: 'design',
        title: 'Design',
        icon: 'i-lucide-palette',
        lessons: [
          {
            slug: 'one-question-per-screen',
            title: 'One question per screen',
            kind: 'video'
          },
          {
            slug: 'reading-order',
            title: 'Reading order',
            kind: 'video'
          },
          {
            slug: 'numbers-first',
            title: 'Numbers first',
            kind: 'video'
          },
          {
            slug: 'colour-with-meaning',
            title: 'Colour with meaning',
            kind: 'video'
          },
          {
            slug: 'themes',
            title: 'Themes',
            kind: 'video'
          },
          {
            slug: 'text-and-labels',
            title: 'Text and labels',
            kind: 'video'
          },
          {
            slug: 'white-space',
            title: 'White space',
            kind: 'video'
          },
          {
            slug: 'dark-dashboards',
            title: 'Dark dashboards',
            kind: 'video'
          },
          {
            slug: 'accessibility',
            title: 'Accessibility',
            kind: 'video'
          },
          {
            slug: 'design-review-checklist',
            title: 'Design review checklist',
            kind: 'article'
          }
        ]
      }
    ]
  },
  {
    letter: 'F',
    title: 'SAQL and SQL',
    slug: 'saql-and-sql',
    icon: 'i-lucide-code-xml',
    tone: 'leaf',
    sections: [
      {
        n: 46,
        slug: 'saql-basics',
        title: 'SAQL basics',
        icon: 'i-lucide-terminal',
        lessons: [
          {
            slug: 'why-saql',
            title: 'Why SAQL',
            kind: 'video'
          },
          {
            slug: 'where-to-write-it',
            title: 'Where to write it',
            kind: 'video'
          },
          {
            slug: 'load',
            title: 'Load',
            kind: 'video'
          },
          {
            slug: 'streams',
            title: 'Streams',
            kind: 'video'
          },
          {
            slug: 'foreach',
            title: 'Foreach',
            kind: 'video'
          },
          {
            slug: 'projection-and-aliases',
            title: 'Projection and aliases',
            kind: 'video'
          },
          {
            slug: 'filter',
            title: 'Filter',
            kind: 'video'
          },
          {
            slug: 'order',
            title: 'Order',
            kind: 'video'
          },
          {
            slug: 'limit-and-offset',
            title: 'Limit and offset',
            kind: 'video'
          },
          {
            slug: 'read-a-generated-query',
            title: 'Read a generated query',
            kind: 'video'
          },
          {
            slug: 'query-modes',
            title: 'Query modes',
            kind: 'video'
          },
          {
            slug: 'error-messages',
            title: 'Error messages',
            kind: 'video'
          }
        ]
      },
      {
        n: 47,
        slug: 'group-and-aggregate',
        title: 'Group and aggregate',
        icon: 'i-lucide-group',
        lessons: [
          {
            slug: 'group-by',
            title: 'Group by',
            kind: 'video'
          },
          {
            slug: 'group-by-several-fields',
            title: 'Group by several fields',
            kind: 'video'
          },
          {
            slug: 'group-by-all',
            title: 'Group by all',
            kind: 'video'
          },
          {
            slug: 'sum-avg-min-max',
            title: 'Sum, avg, min, max',
            kind: 'video'
          },
          {
            slug: 'count',
            title: 'Count',
            kind: 'video'
          },
          {
            slug: 'unique',
            title: 'Unique',
            kind: 'video'
          },
          {
            slug: 'median-and-percentiles',
            title: 'Median and percentiles',
            kind: 'video'
          },
          {
            slug: 'first-and-last',
            title: 'First and last',
            kind: 'video'
          },
          {
            slug: 'standard-deviation',
            title: 'Standard deviation',
            kind: 'video'
          },
          {
            slug: 'filter-before-grouping',
            title: 'Filter before grouping',
            kind: 'video'
          },
          {
            slug: 'filter-after-grouping',
            title: 'Filter after grouping',
            kind: 'video'
          },
          {
            slug: 'rollup',
            title: 'Rollup',
            kind: 'video'
          },
          {
            slug: 'grouping-flags',
            title: 'Grouping flags',
            kind: 'video'
          },
          {
            slug: 'grand-totals',
            title: 'Grand totals',
            kind: 'video'
          }
        ]
      },
      {
        n: 48,
        slug: 'saql-logic',
        title: 'SAQL logic',
        icon: 'i-lucide-split',
        lessons: [
          {
            slug: 'case',
            title: 'Case',
            kind: 'video'
          },
          {
            slug: 'nested-case',
            title: 'Nested case',
            kind: 'video'
          },
          {
            slug: 'in-and-not-in',
            title: 'In and not in',
            kind: 'video'
          },
          {
            slug: 'null-checks',
            title: 'Null checks',
            kind: 'video'
          },
          {
            slug: 'coalesce',
            title: 'Coalesce',
            kind: 'video'
          },
          {
            slug: 'boolean-logic',
            title: 'Boolean logic',
            kind: 'video'
          },
          {
            slug: 'matches',
            title: 'Matches',
            kind: 'video'
          },
          {
            slug: 'like',
            title: 'Like',
            kind: 'video'
          }
        ]
      },
      {
        n: 49,
        slug: 'saql-numbers',
        title: 'SAQL numbers',
        icon: 'i-lucide-hash',
        lessons: [
          {
            slug: 'round',
            title: 'Round',
            kind: 'article'
          },
          {
            slug: 'floor-and-ceil',
            title: 'Floor and ceil',
            kind: 'article'
          },
          {
            slug: 'trunc',
            title: 'Trunc',
            kind: 'article'
          },
          {
            slug: 'abs',
            title: 'Abs',
            kind: 'article'
          },
          {
            slug: 'power-and-sqrt',
            title: 'Power and sqrt',
            kind: 'article'
          },
          {
            slug: 'log-and-exp',
            title: 'Log and exp',
            kind: 'article'
          },
          {
            slug: 'mod',
            title: 'Mod',
            kind: 'article'
          },
          {
            slug: 'number-to-string',
            title: 'Number to string',
            kind: 'article'
          },
          {
            slug: 'string-to-number',
            title: 'String to number',
            kind: 'article'
          },
          {
            slug: 'safe-division',
            title: 'Safe division',
            kind: 'article'
          }
        ]
      },
      {
        n: 50,
        slug: 'saql-strings',
        title: 'SAQL strings',
        icon: 'i-lucide-quote',
        lessons: [
          {
            slug: 'concat',
            title: 'Concat',
            kind: 'article'
          },
          {
            slug: 'len',
            title: 'Len',
            kind: 'article'
          },
          {
            slug: 'lower-and-upper',
            title: 'Lower and upper',
            kind: 'article'
          },
          {
            slug: 'trim',
            title: 'Trim',
            kind: 'article'
          },
          {
            slug: 'substr',
            title: 'Substr',
            kind: 'article'
          },
          {
            slug: 'replace',
            title: 'Replace',
            kind: 'article'
          },
          {
            slug: 'index-of',
            title: 'Index of',
            kind: 'article'
          },
          {
            slug: 'starts-with-and-ends-with',
            title: 'Starts with and ends with',
            kind: 'article'
          },
          {
            slug: 'multi-value-functions',
            title: 'Multi-value functions',
            kind: 'article'
          },
          {
            slug: 'build-labels',
            title: 'Build labels',
            kind: 'article'
          }
        ]
      },
      {
        n: 51,
        slug: 'saql-dates',
        title: 'SAQL dates',
        icon: 'i-lucide-calendar-clock',
        lessons: [
          {
            slug: 'date-fields-in-a-dataset',
            title: 'Date fields in a dataset',
            kind: 'video'
          },
          {
            slug: 'date-parts',
            title: 'Date parts',
            kind: 'video'
          },
          {
            slug: 'todate',
            title: 'toDate',
            kind: 'video'
          },
          {
            slug: 'tostring',
            title: 'toString',
            kind: 'video'
          },
          {
            slug: 'now',
            title: 'now',
            kind: 'video'
          },
          {
            slug: 'daysbetween',
            title: 'daysBetween',
            kind: 'video'
          },
          {
            slug: 'epoch-fields',
            title: 'Epoch fields',
            kind: 'video'
          },
          {
            slug: 'relative-date-ranges',
            title: 'Relative date ranges',
            kind: 'video'
          },
          {
            slug: 'fiscal-dates',
            title: 'Fiscal dates',
            kind: 'video'
          },
          {
            slug: 'date-diff',
            title: 'date_diff',
            kind: 'video'
          },
          {
            slug: 'date-add',
            title: 'date_add',
            kind: 'video'
          },
          {
            slug: 'first-and-last-day',
            title: 'First and last day',
            kind: 'video'
          },
          {
            slug: 'week-logic',
            title: 'Week logic',
            kind: 'video'
          },
          {
            slug: 'year-to-date',
            title: 'Year to date',
            kind: 'video'
          },
          {
            slug: 'quarter-to-date',
            title: 'Quarter to date',
            kind: 'video'
          },
          {
            slug: 'same-period-last-year',
            title: 'Same period last year',
            kind: 'video'
          },
          {
            slug: 'rolling-periods',
            title: 'Rolling periods',
            kind: 'video'
          },
          {
            slug: 'time-zones',
            title: 'Time zones',
            kind: 'video'
          }
        ]
      },
      {
        n: 52,
        slug: 'cogroup',
        title: 'Cogroup',
        icon: 'i-lucide-combine',
        lessons: [
          {
            slug: 'two-streams',
            title: 'Two streams',
            kind: 'video'
          },
          {
            slug: 'inner-cogroup',
            title: 'Inner cogroup',
            kind: 'video'
          },
          {
            slug: 'left-cogroup',
            title: 'Left cogroup',
            kind: 'video'
          },
          {
            slug: 'right-cogroup',
            title: 'Right cogroup',
            kind: 'video'
          },
          {
            slug: 'full-cogroup',
            title: 'Full cogroup',
            kind: 'video'
          },
          {
            slug: 'cogroup-on-several-keys',
            title: 'Cogroup on several keys',
            kind: 'video'
          },
          {
            slug: 'cogroup-vs-recipe-join',
            title: 'Cogroup vs recipe join',
            kind: 'video'
          },
          {
            slug: 'actual-vs-target',
            title: 'Actual vs target',
            kind: 'video'
          },
          {
            slug: 'different-grains',
            title: 'Different grains',
            kind: 'video'
          },
          {
            slug: 'three-streams',
            title: 'Three streams',
            kind: 'video'
          }
        ]
      },
      {
        n: 53,
        slug: 'union-and-combine',
        title: 'Union and combine',
        icon: 'i-lucide-plus',
        lessons: [
          {
            slug: 'union',
            title: 'Union',
            kind: 'video'
          },
          {
            slug: 'align-columns',
            title: 'Align columns',
            kind: 'video'
          },
          {
            slug: 'totals-row-with-union',
            title: 'Totals row with union',
            kind: 'video'
          },
          {
            slug: 'top-n-and-the-rest',
            title: 'Top N and the rest',
            kind: 'video'
          },
          {
            slug: 'sample',
            title: 'Sample',
            kind: 'video'
          },
          {
            slug: 'subqueries-by-stream',
            title: 'Subqueries by stream',
            kind: 'video'
          }
        ]
      },
      {
        n: 54,
        slug: 'windowing',
        title: 'Windowing',
        icon: 'i-lucide-gallery-vertical',
        lessons: [
          {
            slug: 'the-over-clause',
            title: 'The over clause',
            kind: 'video'
          },
          {
            slug: 'partition',
            title: 'Partition',
            kind: 'video'
          },
          {
            slug: 'window-ranges',
            title: 'Window ranges',
            kind: 'video'
          },
          {
            slug: 'running-total',
            title: 'Running total',
            kind: 'video'
          },
          {
            slug: 'moving-average',
            title: 'Moving average',
            kind: 'video'
          },
          {
            slug: 'rank',
            title: 'Rank',
            kind: 'video'
          },
          {
            slug: 'dense-rank',
            title: 'Dense rank',
            kind: 'video'
          },
          {
            slug: 'row-number',
            title: 'Row number',
            kind: 'video'
          },
          {
            slug: 'percent-of-group',
            title: 'Percent of group',
            kind: 'video'
          },
          {
            slug: 'lag-and-lead',
            title: 'Lag and lead',
            kind: 'video'
          },
          {
            slug: 'first-and-last-in-group',
            title: 'First and last in group',
            kind: 'video'
          },
          {
            slug: 'reset-by-group',
            title: 'Reset by group',
            kind: 'video'
          },
          {
            slug: 'pareto',
            title: 'Pareto',
            kind: 'video'
          }
        ]
      },
      {
        n: 55,
        slug: 'time-series-and-sql',
        title: 'Time series and SQL',
        icon: 'i-lucide-chart-line',
        lessons: [
          {
            slug: 'fill-missing-dates',
            title: 'Fill missing dates',
            kind: 'video'
          },
          {
            slug: 'fill-with-partitions',
            title: 'Fill with partitions',
            kind: 'video'
          },
          {
            slug: 'timeseries',
            title: 'Timeseries',
            kind: 'video'
          },
          {
            slug: 'seasonality',
            title: 'Seasonality',
            kind: 'video'
          },
          {
            slug: 'prediction-intervals',
            title: 'Prediction intervals',
            kind: 'video'
          },
          {
            slug: 'sql-in-crm-analytics',
            title: 'SQL in CRM Analytics',
            kind: 'video'
          },
          {
            slug: 'sql-select-and-where',
            title: 'SQL select and where',
            kind: 'video'
          },
          {
            slug: 'sql-group-by',
            title: 'SQL group by',
            kind: 'video'
          },
          {
            slug: 'sql-joins',
            title: 'SQL joins',
            kind: 'video'
          },
          {
            slug: 'sql-window-functions',
            title: 'SQL window functions',
            kind: 'video'
          },
          {
            slug: 'saql-or-sql',
            title: 'SAQL or SQL',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'G',
    title: 'Interactions and bindings',
    slug: 'interactions-and-bindings',
    icon: 'i-lucide-link-2',
    tone: 'signal',
    sections: [
      {
        n: 56,
        slug: 'queries',
        title: 'Queries',
        icon: 'i-lucide-file-code',
        lessons: [
          {
            slug: 'what-a-query-is',
            title: 'What a query is',
            kind: 'video'
          },
          {
            slug: 'query-types',
            title: 'Query types',
            kind: 'video'
          },
          {
            slug: 'aggregate-queries',
            title: 'Aggregate queries',
            kind: 'video'
          },
          {
            slug: 'values-queries',
            title: 'Values queries',
            kind: 'video'
          },
          {
            slug: 'static-queries',
            title: 'Static queries',
            kind: 'video'
          },
          {
            slug: 'soql-queries',
            title: 'SOQL queries',
            kind: 'video'
          },
          {
            slug: 'apex-queries',
            title: 'Apex queries',
            kind: 'video'
          },
          {
            slug: 'query-properties',
            title: 'Query properties',
            kind: 'video'
          },
          {
            slug: 'query-on-load',
            title: 'Query on load',
            kind: 'video'
          }
        ]
      },
      {
        n: 57,
        slug: 'faceting',
        title: 'Faceting',
        icon: 'i-lucide-filter',
        lessons: [
          {
            slug: 'what-faceting-does',
            title: 'What faceting does',
            kind: 'video'
          },
          {
            slug: 'same-dataset',
            title: 'Same dataset',
            kind: 'video'
          },
          {
            slug: 'connected-data-sources',
            title: 'Connected data sources',
            kind: 'video'
          },
          {
            slug: 'turn-faceting-off',
            title: 'Turn faceting off',
            kind: 'video'
          },
          {
            slug: 'include-and-exclude',
            title: 'Include and exclude',
            kind: 'video'
          },
          {
            slug: 'broadcast-vs-bind',
            title: 'Broadcast vs bind',
            kind: 'video'
          },
          {
            slug: 'debug-faceting',
            title: 'Debug faceting',
            kind: 'video'
          }
        ]
      },
      {
        n: 58,
        slug: 'selection-bindings',
        title: 'Selection bindings',
        icon: 'i-lucide-mouse-pointer-click',
        lessons: [
          {
            slug: 'what-a-binding-is',
            title: 'What a binding is',
            kind: 'video'
          },
          {
            slug: 'binding-syntax',
            title: 'Binding syntax',
            kind: 'video'
          },
          {
            slug: 'cell',
            title: 'cell',
            kind: 'video'
          },
          {
            slug: 'column',
            title: 'column',
            kind: 'video'
          },
          {
            slug: 'row',
            title: 'row',
            kind: 'video'
          },
          {
            slug: 'selection-vs-result',
            title: 'Selection vs result',
            kind: 'video'
          },
          {
            slug: 'bind-a-filter',
            title: 'Bind a filter',
            kind: 'video'
          },
          {
            slug: 'bind-a-grouping',
            title: 'Bind a grouping',
            kind: 'video'
          },
          {
            slug: 'bind-a-measure',
            title: 'Bind a measure',
            kind: 'video'
          },
          {
            slug: 'bind-sort-and-limit',
            title: 'Bind sort and limit',
            kind: 'video'
          },
          {
            slug: 'bind-a-date-range',
            title: 'Bind a date range',
            kind: 'video'
          },
          {
            slug: 'empty-selections',
            title: 'Empty selections',
            kind: 'video'
          }
        ]
      },
      {
        n: 59,
        slug: 'results-bindings',
        title: 'Results bindings',
        icon: 'i-lucide-link',
        lessons: [
          {
            slug: 'when-results-bindings-fit',
            title: 'When results bindings fit',
            kind: 'video'
          },
          {
            slug: 'one-query-feeds-another',
            title: 'One query feeds another',
            kind: 'video'
          },
          {
            slug: 'bind-a-number',
            title: 'Bind a number',
            kind: 'video'
          },
          {
            slug: 'bind-a-list',
            title: 'Bind a list',
            kind: 'video'
          },
          {
            slug: 'bind-a-threshold',
            title: 'Bind a threshold',
            kind: 'video'
          },
          {
            slug: 'chained-queries',
            title: 'Chained queries',
            kind: 'video'
          },
          {
            slug: 'loops-to-avoid',
            title: 'Loops to avoid',
            kind: 'video'
          }
        ]
      },
      {
        n: 60,
        slug: 'binding-functions',
        title: 'Binding functions',
        icon: 'i-lucide-braces',
        lessons: [
          {
            slug: 'asstring',
            title: 'asString',
            kind: 'article'
          },
          {
            slug: 'asobject',
            title: 'asObject',
            kind: 'article'
          },
          {
            slug: 'asequality',
            title: 'asEquality',
            kind: 'article'
          },
          {
            slug: 'asrange',
            title: 'asRange',
            kind: 'article'
          },
          {
            slug: 'asdaterange',
            title: 'asDateRange',
            kind: 'article'
          },
          {
            slug: 'asgrouping',
            title: 'asGrouping',
            kind: 'article'
          },
          {
            slug: 'asprojection',
            title: 'asProjection',
            kind: 'article'
          },
          {
            slug: 'asorder',
            title: 'asOrder',
            kind: 'article'
          },
          {
            slug: 'assaql',
            title: 'asSAQL',
            kind: 'article'
          },
          {
            slug: 'toarray',
            title: 'toArray',
            kind: 'article'
          },
          {
            slug: 'valueat',
            title: 'valueAt',
            kind: 'article'
          },
          {
            slug: 'join',
            title: 'join',
            kind: 'article'
          },
          {
            slug: 'concat',
            title: 'concat',
            kind: 'article'
          },
          {
            slug: 'slice',
            title: 'slice',
            kind: 'article'
          },
          {
            slug: 'flatten',
            title: 'flatten',
            kind: 'article'
          },
          {
            slug: 'coalesce',
            title: 'coalesce',
            kind: 'article'
          },
          {
            slug: 'pluck',
            title: 'pluck',
            kind: 'article'
          }
        ]
      },
      {
        n: 61,
        slug: 'binding-patterns',
        title: 'Binding patterns',
        icon: 'i-lucide-shapes',
        lessons: [
          {
            slug: 'switch-the-measure',
            title: 'Switch the measure',
            kind: 'video'
          },
          {
            slug: 'switch-the-grouping',
            title: 'Switch the grouping',
            kind: 'video'
          },
          {
            slug: 'switch-the-chart',
            title: 'Switch the chart',
            kind: 'video'
          },
          {
            slug: 'top-n-picker',
            title: 'Top N picker',
            kind: 'video'
          },
          {
            slug: 'dynamic-titles',
            title: 'Dynamic titles',
            kind: 'video'
          },
          {
            slug: 'dynamic-reference-lines',
            title: 'Dynamic reference lines',
            kind: 'video'
          },
          {
            slug: 'dynamic-colours',
            title: 'Dynamic colours',
            kind: 'video'
          },
          {
            slug: 'compare-two-periods',
            title: 'Compare two periods',
            kind: 'video'
          },
          {
            slug: 'compare-two-segments',
            title: 'Compare two segments',
            kind: 'video'
          },
          {
            slug: 'cross-dataset-filter',
            title: 'Cross-dataset filter',
            kind: 'video'
          },
          {
            slug: 'what-if-sliders',
            title: 'What-if sliders',
            kind: 'video'
          },
          {
            slug: 'show-and-hide-widgets',
            title: 'Show and hide widgets',
            kind: 'video'
          },
          {
            slug: 'drill-down-a-hierarchy',
            title: 'Drill down a hierarchy',
            kind: 'video'
          },
          {
            slug: 'search-box',
            title: 'Search box',
            kind: 'video'
          },
          {
            slug: 'static-steps-as-menus',
            title: 'Static steps as menus',
            kind: 'video'
          }
        ]
      },
      {
        n: 62,
        slug: 'dashboard-json',
        title: 'Dashboard JSON',
        icon: 'i-lucide-file-json',
        lessons: [
          {
            slug: 'open-the-json',
            title: 'Open the JSON',
            kind: 'video'
          },
          {
            slug: 'the-top-level-shape',
            title: 'The top-level shape',
            kind: 'video'
          },
          {
            slug: 'steps',
            title: 'Steps',
            kind: 'video'
          },
          {
            slug: 'widgets',
            title: 'Widgets',
            kind: 'video'
          },
          {
            slug: 'layouts',
            title: 'Layouts',
            kind: 'video'
          },
          {
            slug: 'grid-layouts-and-pages',
            title: 'Grid layouts and pages',
            kind: 'video'
          },
          {
            slug: 'edit-a-step-by-hand',
            title: 'Edit a step by hand',
            kind: 'video'
          },
          {
            slug: 'edit-a-widget-by-hand',
            title: 'Edit a widget by hand',
            kind: 'video'
          },
          {
            slug: 'bindings-in-json',
            title: 'Bindings in JSON',
            kind: 'video'
          },
          {
            slug: 'copy-between-dashboards',
            title: 'Copy between dashboards',
            kind: 'video'
          },
          {
            slug: 'repair-a-broken-dashboard',
            title: 'Repair a broken dashboard',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'H',
    title: 'Security',
    slug: 'security',
    icon: 'i-lucide-shield-check',
    tone: 'sky',
    sections: [
      {
        n: 63,
        slug: 'analytics-access',
        title: 'Analytics access',
        icon: 'i-lucide-key-round',
        lessons: [
          {
            slug: 'licences',
            title: 'Licences',
            kind: 'video'
          },
          {
            slug: 'permission-sets',
            title: 'Permission sets',
            kind: 'video'
          },
          {
            slug: 'app-sharing',
            title: 'App sharing',
            kind: 'video'
          },
          {
            slug: 'viewer-editor-manager',
            title: 'Viewer, editor, manager',
            kind: 'video'
          },
          {
            slug: 'private-and-shared-apps',
            title: 'Private and shared apps',
            kind: 'video'
          },
          {
            slug: 'asset-visibility',
            title: 'Asset visibility',
            kind: 'video'
          },
          {
            slug: 'the-security-user',
            title: 'The Security User',
            kind: 'video'
          },
          {
            slug: 'field-level-access',
            title: 'Field-level access',
            kind: 'video'
          }
        ]
      },
      {
        n: 64,
        slug: 'row-level-security',
        title: 'Row-level security',
        icon: 'i-lucide-lock',
        lessons: [
          {
            slug: 'why-row-security',
            title: 'Why row security',
            kind: 'video'
          },
          {
            slug: 'security-predicates',
            title: 'Security predicates',
            kind: 'video'
          },
          {
            slug: 'predicate-syntax',
            title: 'Predicate syntax',
            kind: 'video'
          },
          {
            slug: 'owner-based-access',
            title: 'Owner-based access',
            kind: 'video'
          },
          {
            slug: 'role-hierarchy-access',
            title: 'Role hierarchy access',
            kind: 'video'
          },
          {
            slug: 'team-based-access',
            title: 'Team-based access',
            kind: 'video'
          },
          {
            slug: 'territory-based-access',
            title: 'Territory-based access',
            kind: 'video'
          },
          {
            slug: 'account-based-access',
            title: 'Account-based access',
            kind: 'video'
          },
          {
            slug: 'multi-value-predicates',
            title: 'Multi-value predicates',
            kind: 'video'
          },
          {
            slug: 'sharing-inheritance',
            title: 'Sharing inheritance',
            kind: 'video'
          },
          {
            slug: 'inheritance-limits',
            title: 'Inheritance limits',
            kind: 'video'
          },
          {
            slug: 'test-as-another-user',
            title: 'Test as another user',
            kind: 'video'
          }
        ]
      },
      {
        n: 65,
        slug: 'security-design',
        title: 'Security design',
        icon: 'i-lucide-shield',
        lessons: [
          {
            slug: 'security-in-the-recipe',
            title: 'Security in the recipe',
            kind: 'video'
          },
          {
            slug: 'flatten-for-security',
            title: 'Flatten for security',
            kind: 'video'
          },
          {
            slug: 'one-dataset-many-audiences',
            title: 'One dataset, many audiences',
            kind: 'video'
          },
          {
            slug: 'manager-and-executive-views',
            title: 'Manager and executive views',
            kind: 'video'
          },
          {
            slug: 'partner-and-community-users',
            title: 'Partner and community users',
            kind: 'video'
          },
          {
            slug: 'audit-who-sees-what',
            title: 'Audit who sees what',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'I',
    title: 'Projects',
    slug: 'projects',
    icon: 'i-lucide-layout-dashboard',
    tone: 'violet',
    sections: [
      {
        n: 66,
        slug: 'sales-dashboards',
        title: 'Sales dashboards',
        icon: 'i-lucide-chart-no-axes-combined',
        lessons: [
          {
            slug: 'pipeline-overview',
            title: 'Pipeline overview',
            kind: 'video'
          },
          {
            slug: 'pipeline-by-stage',
            title: 'Pipeline by stage',
            kind: 'video'
          },
          {
            slug: 'pipeline-changes',
            title: 'Pipeline changes',
            kind: 'video'
          },
          {
            slug: 'pipeline-coverage',
            title: 'Pipeline coverage',
            kind: 'video'
          },
          {
            slug: 'forecast-vs-quota',
            title: 'Forecast vs quota',
            kind: 'video'
          },
          {
            slug: 'forecast-accuracy',
            title: 'Forecast accuracy',
            kind: 'video'
          },
          {
            slug: 'win-and-loss',
            title: 'Win and loss',
            kind: 'video'
          },
          {
            slug: 'sales-cycle',
            title: 'Sales cycle',
            kind: 'video'
          },
          {
            slug: 'stage-conversion',
            title: 'Stage conversion',
            kind: 'video'
          },
          {
            slug: 'deal-slippage',
            title: 'Deal slippage',
            kind: 'video'
          },
          {
            slug: 'rep-performance',
            title: 'Rep performance',
            kind: 'video'
          },
          {
            slug: 'team-leaderboard',
            title: 'Team leaderboard',
            kind: 'video'
          },
          {
            slug: 'activity-and-effort',
            title: 'Activity and effort',
            kind: 'video'
          },
          {
            slug: 'open-deal-inspection',
            title: 'Open deal inspection',
            kind: 'video'
          },
          {
            slug: 'whitespace-and-cross-sell',
            title: 'Whitespace and cross-sell',
            kind: 'video'
          },
          {
            slug: 'renewals',
            title: 'Renewals',
            kind: 'video'
          }
        ]
      },
      {
        n: 67,
        slug: 'funnel-and-marketing',
        title: 'Funnel and marketing',
        icon: 'i-lucide-funnel',
        lessons: [
          {
            slug: 'lead-funnel',
            title: 'Lead funnel',
            kind: 'video'
          },
          {
            slug: 'lead-source',
            title: 'Lead source',
            kind: 'video'
          },
          {
            slug: 'speed-to-lead',
            title: 'Speed to lead',
            kind: 'video'
          },
          {
            slug: 'lead-to-opportunity',
            title: 'Lead to opportunity',
            kind: 'video'
          },
          {
            slug: 'campaign-performance',
            title: 'Campaign performance',
            kind: 'video'
          },
          {
            slug: 'campaign-influence',
            title: 'Campaign influence',
            kind: 'video'
          },
          {
            slug: 'attribution-models',
            title: 'Attribution models',
            kind: 'video'
          },
          {
            slug: 'cohorts',
            title: 'Cohorts',
            kind: 'video'
          }
        ]
      },
      {
        n: 68,
        slug: 'customers-and-service',
        title: 'Customers and service',
        icon: 'i-lucide-heart-handshake',
        lessons: [
          {
            slug: 'account-360',
            title: 'Account 360',
            kind: 'video'
          },
          {
            slug: 'revenue-by-customer',
            title: 'Revenue by customer',
            kind: 'video'
          },
          {
            slug: 'retention-and-churn',
            title: 'Retention and churn',
            kind: 'video'
          },
          {
            slug: 'expansion',
            title: 'Expansion',
            kind: 'video'
          },
          {
            slug: 'customer-health',
            title: 'Customer health',
            kind: 'video'
          },
          {
            slug: 'case-volume',
            title: 'Case volume',
            kind: 'video'
          },
          {
            slug: 'resolution-time',
            title: 'Resolution time',
            kind: 'video'
          },
          {
            slug: 'backlog-and-sla',
            title: 'Backlog and SLA',
            kind: 'video'
          }
        ]
      },
      {
        n: 69,
        slug: 'revenue-and-leadership',
        title: 'Revenue and leadership',
        icon: 'i-lucide-landmark',
        lessons: [
          {
            slug: 'bookings',
            title: 'Bookings',
            kind: 'video'
          },
          {
            slug: 'recurring-revenue',
            title: 'Recurring revenue',
            kind: 'video'
          },
          {
            slug: 'quarter-in-review',
            title: 'Quarter in review',
            kind: 'video'
          },
          {
            slug: 'year-over-year',
            title: 'Year over year',
            kind: 'video'
          },
          {
            slug: 'targets-and-attainment',
            title: 'Targets and attainment',
            kind: 'video'
          },
          {
            slug: 'executive-summary',
            title: 'Executive summary',
            kind: 'video'
          },
          {
            slug: 'board-view',
            title: 'Board view',
            kind: 'video'
          }
        ]
      },
      {
        n: 70,
        slug: 'build-an-app',
        title: 'Build an app',
        icon: 'i-lucide-app-window',
        lessons: [
          {
            slug: 'plan-the-app',
            title: 'Plan the app',
            kind: 'video'
          },
          {
            slug: 'folder-and-naming',
            title: 'Folder and naming',
            kind: 'video'
          },
          {
            slug: 'datasets-it-needs',
            title: 'Datasets it needs',
            kind: 'video'
          },
          {
            slug: 'home-dashboard',
            title: 'Home dashboard',
            kind: 'video'
          },
          {
            slug: 'detail-dashboards',
            title: 'Detail dashboards',
            kind: 'video'
          },
          {
            slug: 'navigation-between-dashboards',
            title: 'Navigation between dashboards',
            kind: 'video'
          },
          {
            slug: 'shared-filters',
            title: 'Shared filters',
            kind: 'video'
          },
          {
            slug: 'mobile-version',
            title: 'Mobile version',
            kind: 'video'
          },
          {
            slug: 'security-pass',
            title: 'Security pass',
            kind: 'video'
          },
          {
            slug: 'review-and-release',
            title: 'Review and release',
            kind: 'video'
          },
          {
            slug: 'start-from-a-template-instead',
            title: 'Start from a template instead',
            kind: 'video'
          },
          {
            slug: 'the-template-gallery',
            title: 'The template gallery',
            kind: 'video'
          },
          {
            slug: 'revenue-analytics-for-sales',
            title: 'Revenue Analytics for sales',
            kind: 'video'
          },
          {
            slug: 'service-analytics',
            title: 'Service Analytics',
            kind: 'video'
          },
          {
            slug: 'adoption-analytics-and-the-adoption-gap',
            title: 'Adoption Analytics and the adoption gap',
            kind: 'video'
          },
          {
            slug: 'run-the-configuration-wizard',
            title: 'Run the configuration wizard',
            kind: 'video'
          },
          {
            slug: 'what-the-template-built',
            title: 'What the template built',
            kind: 'video'
          },
          {
            slug: 'customise-a-templated-app',
            title: 'Customise a templated app',
            kind: 'video'
          },
          {
            slug: 'template-or-build-from-scratch',
            title: 'Template or build from scratch',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'J',
    title: 'Embed, act and ship',
    slug: 'embed-act-and-ship',
    icon: 'i-lucide-rocket',
    tone: 'teal',
    sections: [
      {
        n: 71,
        slug: 'embedding',
        title: 'Embedding',
        icon: 'i-lucide-picture-in-picture-2',
        lessons: [
          {
            slug: 'where-dashboards-can-live',
            title: 'Where dashboards can live',
            kind: 'video'
          },
          {
            slug: 'lightning-record-pages',
            title: 'Lightning record pages',
            kind: 'video'
          },
          {
            slug: 'filter-by-the-record',
            title: 'Filter by the record',
            kind: 'video'
          },
          {
            slug: 'home-and-app-pages',
            title: 'Home and app pages',
            kind: 'video'
          },
          {
            slug: 'lightning-tabs',
            title: 'Lightning tabs',
            kind: 'video'
          },
          {
            slug: 'experience-cloud',
            title: 'Experience Cloud',
            kind: 'video'
          },
          {
            slug: 'dashboard-component-attributes',
            title: 'Dashboard component attributes',
            kind: 'video'
          },
          {
            slug: 'pass-state-in-a-url',
            title: 'Pass state in a URL',
            kind: 'video'
          },
          {
            slug: 'embed-in-a-web-page',
            title: 'Embed in a web page',
            kind: 'video'
          },
          {
            slug: 'embed-in-slack',
            title: 'Embed in Slack',
            kind: 'video'
          }
        ]
      },
      {
        n: 72,
        slug: 'actions',
        title: 'Actions',
        icon: 'i-lucide-mouse-pointer-2',
        lessons: [
          {
            slug: 'record-actions',
            title: 'Record actions',
            kind: 'video'
          },
          {
            slug: 'open-a-record',
            title: 'Open a record',
            kind: 'video'
          },
          {
            slug: 'quick-actions',
            title: 'Quick actions',
            kind: 'video'
          },
          {
            slug: 'mass-actions',
            title: 'Mass actions',
            kind: 'video'
          },
          {
            slug: 'links-between-dashboards',
            title: 'Links between dashboards',
            kind: 'video'
          },
          {
            slug: 'links-with-filters',
            title: 'Links with filters',
            kind: 'video'
          },
          {
            slug: 'flows-from-a-dashboard',
            title: 'Flows from a dashboard',
            kind: 'video'
          }
        ]
      },
      {
        n: 73,
        slug: 'subscriptions-and-alerts',
        title: 'Subscriptions and alerts',
        icon: 'i-lucide-bell',
        lessons: [
          {
            slug: 'email-subscriptions',
            title: 'Email subscriptions',
            kind: 'video'
          },
          {
            slug: 'notifications',
            title: 'Notifications',
            kind: 'video'
          },
          {
            slug: 'thresholds',
            title: 'Thresholds',
            kind: 'video'
          },
          {
            slug: 'watchlists',
            title: 'Watchlists',
            kind: 'video'
          },
          {
            slug: 'download-and-export',
            title: 'Download and export',
            kind: 'video'
          },
          {
            slug: 'presentations',
            title: 'Presentations',
            kind: 'video'
          }
        ]
      },
      {
        n: 74,
        slug: 'ship-and-maintain',
        title: 'Ship and maintain',
        icon: 'i-lucide-package',
        lessons: [
          {
            slug: 'dev-test-production',
            title: 'Dev, test, production',
            kind: 'video'
          },
          {
            slug: 'change-sets',
            title: 'Change sets',
            kind: 'video'
          },
          {
            slug: 'metadata-and-source-control',
            title: 'Metadata and source control',
            kind: 'video'
          },
          {
            slug: 'packages',
            title: 'Packages',
            kind: 'video'
          },
          {
            slug: 'templates',
            title: 'Templates',
            kind: 'video'
          },
          {
            slug: 'template-wizards',
            title: 'Template wizards',
            kind: 'video'
          },
          {
            slug: 'migrate-datasets',
            title: 'Migrate datasets',
            kind: 'video'
          },
          {
            slug: 'release-checklist',
            title: 'Release checklist',
            kind: 'article'
          },
          {
            slug: 'asset-clean-up',
            title: 'Asset clean-up',
            kind: 'video'
          },
          {
            slug: 'adoption-analytics',
            title: 'Adoption analytics',
            kind: 'video'
          }
        ]
      },
      {
        n: 75,
        slug: 'performance-and-apis',
        title: 'Performance and APIs',
        icon: 'i-lucide-gauge',
        lessons: [
          {
            slug: 'why-a-dashboard-is-slow',
            title: 'Why a dashboard is slow',
            kind: 'video'
          },
          {
            slug: 'the-query-inspector',
            title: 'The query inspector',
            kind: 'video'
          },
          {
            slug: 'fewer-better-queries',
            title: 'Fewer, better queries',
            kind: 'video'
          },
          {
            slug: 'dataset-size-and-shape',
            title: 'Dataset size and shape',
            kind: 'video'
          },
          {
            slug: 'recipe-run-time',
            title: 'Recipe run time',
            kind: 'video'
          },
          {
            slug: 'platform-limits',
            title: 'Platform limits',
            kind: 'video'
          },
          {
            slug: 'the-rest-api',
            title: 'The REST API',
            kind: 'video'
          },
          {
            slug: 'query-api',
            title: 'Query API',
            kind: 'video'
          },
          {
            slug: 'dataset-api',
            title: 'Dataset API',
            kind: 'video'
          },
          {
            slug: 'dashboards-from-apex-and-lwc',
            title: 'Dashboards from Apex and LWC',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'K',
    title: 'Einstein Discovery',
    slug: 'einstein-discovery',
    icon: 'i-lucide-sparkles',
    tone: 'pink',
    sections: [
      {
        n: 76,
        slug: 'stories',
        title: 'Stories',
        icon: 'i-lucide-book-open',
        lessons: [
          {
            slug: 'what-einstein-discovery-does',
            title: 'What Einstein Discovery does',
            kind: 'video'
          },
          {
            slug: 'pick-an-outcome',
            title: 'Pick an outcome',
            kind: 'video'
          },
          {
            slug: 'prepare-the-data',
            title: 'Prepare the data',
            kind: 'video'
          },
          {
            slug: 'create-a-story',
            title: 'Create a story',
            kind: 'video'
          },
          {
            slug: 'insights',
            title: 'Insights',
            kind: 'video'
          },
          {
            slug: 'what-happened',
            title: 'What happened',
            kind: 'video'
          },
          {
            slug: 'why-it-happened',
            title: 'Why it happened',
            kind: 'video'
          },
          {
            slug: 'what-could-happen',
            title: 'What could happen',
            kind: 'video'
          },
          {
            slug: 'improve-the-outcome',
            title: 'Improve the outcome',
            kind: 'video'
          }
        ]
      },
      {
        n: 77,
        slug: 'models',
        title: 'Models',
        icon: 'i-lucide-box',
        lessons: [
          {
            slug: 'what-a-model-is',
            title: 'What a model is',
            kind: 'video'
          },
          {
            slug: 'model-metrics',
            title: 'Model metrics',
            kind: 'video'
          },
          {
            slug: 'thresholds',
            title: 'Thresholds',
            kind: 'video'
          },
          {
            slug: 'bias-and-fairness',
            title: 'Bias and fairness',
            kind: 'video'
          },
          {
            slug: 'leakage',
            title: 'Leakage',
            kind: 'video'
          },
          {
            slug: 'overfitting',
            title: 'Overfitting',
            kind: 'video'
          },
          {
            slug: 'compare-models',
            title: 'Compare models',
            kind: 'video'
          },
          {
            slug: 'refresh-a-model',
            title: 'Refresh a model',
            kind: 'video'
          }
        ]
      },
      {
        n: 78,
        slug: 'predictions-in-use',
        title: 'Predictions in use',
        icon: 'i-lucide-target',
        lessons: [
          {
            slug: 'deploy-a-model',
            title: 'Deploy a model',
            kind: 'video'
          },
          {
            slug: 'predictions-on-a-record',
            title: 'Predictions on a record',
            kind: 'video'
          },
          {
            slug: 'predictions-in-a-recipe',
            title: 'Predictions in a recipe',
            kind: 'video'
          },
          {
            slug: 'predictions-in-a-dashboard',
            title: 'Predictions in a dashboard',
            kind: 'video'
          },
          {
            slug: 'top-factors-and-improvements',
            title: 'Top factors and improvements',
            kind: 'video'
          },
          {
            slug: 'monitor-accuracy',
            title: 'Monitor accuracy',
            kind: 'video'
          },
          {
            slug: 'win-probability-project',
            title: 'Win-probability project',
            kind: 'video'
          }
        ]
      }
    ]
  },
  {
    letter: 'L',
    title: 'Capstone',
    slug: 'capstone',
    icon: 'i-lucide-trophy',
    tone: 'leaf',
    sections: [
      {
        n: 79,
        slug: 'capstone',
        title: 'Capstone',
        icon: 'i-lucide-trophy',
        lessons: [
          {
            slug: 'the-brief',
            title: 'The brief',
            kind: 'video'
          },
          {
            slug: 'model-the-data',
            title: 'Model the data',
            kind: 'video'
          },
          {
            slug: 'build-the-recipes',
            title: 'Build the recipes',
            kind: 'video'
          },
          {
            slug: 'build-the-datasets',
            title: 'Build the datasets',
            kind: 'video'
          },
          {
            slug: 'build-the-dashboards',
            title: 'Build the dashboards',
            kind: 'video'
          },
          {
            slug: 'add-interactions',
            title: 'Add interactions',
            kind: 'video'
          },
          {
            slug: 'secure-it',
            title: 'Secure it',
            kind: 'video'
          },
          {
            slug: 'embed-it',
            title: 'Embed it',
            kind: 'video'
          },
          {
            slug: 'present-it',
            title: 'Present it',
            kind: 'video'
          },
          {
            slug: 'publish-your-work',
            title: 'Publish your work',
            kind: 'video'
          }
        ]
      }
    ]
  }
]

export const PLAN_SECTIONS: PlanSection[] = PLAN.flatMap(p => p.sections)
