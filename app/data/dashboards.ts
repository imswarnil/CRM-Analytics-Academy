// The dashboard catalogue: what you build in the course and how. Authored as
// data (English) rather than i18n, like companies.json — the build steps carry
// SAQL and field names, which don't machine-translate well. Page chrome stays
// in i18n. Each entry is a real CRM Analytics dashboard you can rebuild on the
// academy's dummy data.

export type DashboardCategory = 'gtm' | 'generic'
export type DashboardLevel = 'Starter' | 'Intermediate' | 'Advanced'

export interface DashboardSpec {
  id: string
  title: string
  category: DashboardCategory
  level: DashboardLevel
  icon: string
  blurb: string
  uses: string[]
  steps: string[]
  ai: string
}

export const DASHBOARDS: DashboardSpec[] = [
  {
    id: 'pipeline-health',
    title: 'Pipeline Health',
    category: 'gtm',
    level: 'Starter',
    icon: 'i-lucide-git-branch',
    blurb: 'Open pipeline by stage, amount and age — the one board sales checks every morning.',
    uses: ['Opportunity', 'User', 'Account'],
    steps: [
      'Recipe: load Opportunity, filter to open deals, join the owner and account.',
      'SAQL: group by StageName, sum Amount, count deals and average age in stage.',
      'Build a funnel for stage counts and a bar for amount by stage.',
      'Add a selector on team or region and bind it to every chart.'
    ],
    ai: 'Ask AI to draft the stage-rollup recipe and the SAQL, then explain which deals are stalling.'
  },
  {
    id: 'win-loss',
    title: 'Win / Loss Analysis',
    category: 'gtm',
    level: 'Intermediate',
    icon: 'i-lucide-swords',
    blurb: 'Why you win and why you lose — by competitor, reason, segment and rep.',
    uses: ['Opportunity', 'Opportunity Field History'],
    steps: [
      'Recipe: load closed opportunities, derive a Won/Lost flag and the loss reason.',
      'SAQL: win rate as won divided by total, grouped by segment and reason.',
      'Chart win rate as a bar, loss reasons as a treemap.',
      'Add a toggle to compare this quarter with last.'
    ],
    ai: 'Have AI cluster the free-text loss reasons into a clean picklist before you group on them.'
  },
  {
    id: 'forecast',
    title: 'Sales Forecast',
    category: 'gtm',
    level: 'Advanced',
    icon: 'i-lucide-target',
    blurb: 'Commit, best case and pipeline against quota, with how the call has moved week to week.',
    uses: ['Opportunity', 'Forecasting', 'Quota'],
    steps: [
      'Recipe: load opportunities with forecast category, join the rep quota.',
      'SAQL: sum amount by forecast category, compare against quota.',
      'Build a bullet-style chart of attainment and a waterfall of changes.',
      'Snapshot weekly so you can trend the forecast over time.'
    ],
    ai: 'Use Einstein to score each deal and let AI flag where the human call and the model disagree.'
  },
  {
    id: 'lead-funnel',
    title: 'Lead Funnel & Conversion',
    category: 'gtm',
    level: 'Intermediate',
    icon: 'i-lucide-filter',
    blurb: 'Lead to MQL to SQL to opportunity to won — conversion and time at every step.',
    uses: ['Lead', 'Campaign', 'Opportunity'],
    steps: [
      'Recipe: union leads and converted opportunities, stamp each stage date.',
      'SAQL: count records and conversion rate between consecutive stages.',
      'Build a funnel chart and a cohort of conversion by source.',
      'Bind a source selector so marketing can slice by channel.'
    ],
    ai: 'Ask AI for the SAQL that measures days between stages, then to summarise where the funnel leaks.'
  },
  {
    id: 'rep-scorecard',
    title: 'Rep Scorecard',
    category: 'gtm',
    level: 'Starter',
    icon: 'i-lucide-trophy',
    blurb: 'Activity, pipeline created, quota attainment and win rate, rep by rep.',
    uses: ['User', 'Opportunity', 'Task', 'Event'],
    steps: [
      'Recipe: load activities and opportunities, roll both up to the owner.',
      'SAQL: per rep, count activities, sum pipeline created, compute win rate.',
      'Build a sortable table and a scatter of activity against attainment.',
      'Add a manager selector that filters to their team.'
    ],
    ai: 'Let AI write the rollup and suggest a fair activity-to-outcome ratio to benchmark against.'
  },
  {
    id: 'customer-health',
    title: 'Customer Health & Churn',
    category: 'gtm',
    level: 'Advanced',
    icon: 'i-lucide-heart-pulse',
    blurb: 'Usage, support load and renewal risk, so success knows who to call first.',
    uses: ['Account', 'Case', 'Contract', 'Usage data'],
    steps: [
      'Recipe: join accounts, open cases, product usage and renewal dates.',
      'SAQL: a health score from usage, tickets and days to renewal.',
      'Build a heatmap of accounts by health and value.',
      'Bind a risk selector so CS can work the red accounts.'
    ],
    ai: 'Train an Einstein Discovery model on past churn, then let AI explain the top risk factors per account.'
  },
  {
    id: 'exec-overview',
    title: 'Executive KPI Overview',
    category: 'generic',
    level: 'Starter',
    icon: 'i-lucide-gauge',
    blurb: 'The handful of numbers leadership actually reads, each with its trend and target.',
    uses: ['Any dataset'],
    steps: [
      'Pick five to seven KPIs and compute each as a single number.',
      'SAQL: current value, prior period and percent change for each.',
      'Lay out number widgets with a sparkline and a target line.',
      'Add one global date filter bound to every tile.'
    ],
    ai: 'Ask AI which KPIs suit your business and to draft the period-over-period SAQL for each.'
  },
  {
    id: 'cohort-retention',
    title: 'Cohort Retention',
    category: 'generic',
    level: 'Intermediate',
    icon: 'i-lucide-grid-3x3',
    blurb: 'How each sign-up cohort sticks around, month after month — the classic retention grid.',
    uses: ['Any event or usage dataset'],
    steps: [
      'Recipe: stamp each record with its cohort month and an activity month.',
      'SAQL: count active users by cohort and months-since-signup.',
      'Render the matrix as a values table or a heatmap.',
      'Add a cohort-size filter to hide thin cohorts.'
    ],
    ai: 'Have AI generate the date-bucketing recipe steps and read the retention curve back in plain words.'
  },
  {
    id: 'trends',
    title: 'Time-Series Trends',
    category: 'generic',
    level: 'Starter',
    icon: 'i-lucide-trending-up',
    blurb: 'Any metric over time, with period-over-period compare and a moving average.',
    uses: ['Any dated dataset'],
    steps: [
      'Recipe: ensure a clean date field and the measure you want to trend.',
      'SAQL: group by day, week or month and add a trailing average.',
      'Build a line chart with a compare-to-previous overlay.',
      'Bind a grain selector to switch day, week and month.'
    ],
    ai: 'Ask AI for the windowing SAQL for a moving average, then to point out the inflection points.'
  }
]

export const DASHBOARD_CATEGORIES: { key: DashboardCategory, icon: string }[] = [
  { key: 'gtm', icon: 'i-lucide-rocket' },
  { key: 'generic', icon: 'i-lucide-shapes' }
]
