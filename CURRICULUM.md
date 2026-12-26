# Curriculum

The full plan for CRM Analytics Academy: every section and every lesson title,
in the order they are taught. Titles only. A lesson is written when it is
recorded.

**Method: first principles.** Start with the business: its words, its sales,
marketing and service cycles. Then how Salesforce stores that business. Then
how each Salesforce idea carries over into CRM Analytics. Each section starts
from the question it answers and adds one idea per lesson. Nothing is used
before it has been built once by hand.

**One company, one org.** Everything is built in the learner's own Salesforce
org on the same sales company: its objects, its data, its recipes, its
datasets, its dashboards and its apps. The data architecture grows section by
section and every project reuses what came before.

**Shape.** 12 parts, 79 sections, 946 lessons. A section is one
idea family and can be 5 lessons or 30. Sections marked *(function reference)*
are one short lesson per function.

| Part | Sections | Lessons | What it covers |
|---|---|---|---|
| A | 1–6 | 95 | The business |
| B | 7–16 | 147 | Salesforce core |
| C | 17–23 | 84 | CRM Analytics building blocks |
| D | 24–38 | 185 | Data Prep |
| E | 39–45 | 93 | Explore and visualize |
| F | 46–55 | 112 | SAQL and SQL |
| G | 56–62 | 78 | Interactions and bindings |
| H | 63–65 | 26 | Security |
| I | 66–70 | 49 | Projects |
| J | 71–75 | 43 | Embed, act and ship |
| K | 76–78 | 24 | Einstein Discovery |
| L | 79 | 10 | Capstone |

---

## Part A — The business

### 1. Start
1. Welcome *(article)*
2. What CRM Analytics is
3. Reports vs CRM Analytics
4. How this training works *(article)*
5. Meet the business *(article)*
6. Get your free org
7. Turn on CRM Analytics
8. Permission sets and licences
9. Load the Academy data
10. Tour of Analytics Studio
11. Your first dashboard in ten minutes

### 2. Business terms
1. Customer, prospect, lead
2. Account and contact
3. Deal and opportunity
4. Pipeline
5. Funnel
6. Stage
7. Forecast
8. Quota and target
9. Attainment
10. Bookings, billings, revenue
11. ARR and MRR
12. ACV and TCV
13. Churn and retention
14. Expansion and contraction
15. Win rate
16. Conversion rate
17. Sales cycle length
18. Average deal size
19. Sales velocity
20. CAC and LTV
21. Territory and segment
22. Ideal customer profile
23. SLA
24. Metric vs KPI
25. Leading vs lagging
26. Cohort
27. Snapshot vs trend

### 3. The sales cycle
1. The cycle on one page
2. Prospecting
3. Inbound and outbound
4. Qualifying
5. Qualification frameworks
6. Discovery
7. Demo and proposal
8. Quote and pricing
9. Negotiation
10. Closed won, closed lost
11. Handoff to success
12. Renewal
13. Upsell and cross-sell
14. Sales stages
15. Stage exit criteria
16. Forecast categories
17. Commit, best case, pipeline
18. Sales motions
19. SDR, AE, AM
20. Managers and sales ops
21. Pipeline review
22. What each role asks

### 4. The marketing cycle
1. Campaigns
2. Channels
3. MQL and SQL
4. Lead scoring
5. Lead routing
6. Marketing to sales handoff
7. Attribution
8. Marketing metrics
9. What marketing asks

### 5. The service cycle
1. Support on one page
2. Cases
3. Channels
4. Queues and assignment
5. Priority and severity
6. Case status
7. Escalation
8. SLAs and entitlements
9. First response
10. Resolution time
11. Reopens
12. Backlog
13. CSAT and NPS
14. Knowledge and deflection
15. Service roles
16. Service metrics
17. What service leaders ask

### 6. Revenue operations
1. What RevOps is
2. The revenue team's data
3. Annual planning
4. Quotas
5. Territories
6. Capacity
7. The forecast call
8. Quarterly business review
9. Compensation
10. Data quality
11. Where analytics fits

---

## Part B — Salesforce core

### 7. The platform
1. Clouds
2. Orgs and editions
3. Production and sandboxes
4. Setup
5. Apps and tabs
6. Record pages
7. List views
8. Search
9. Metadata vs data
10. Labels and API names
11. Custom suffixes
12. Platform limits

### 8. The data model
1. Objects, records, fields
2. Standard and custom objects
3. Field types
4. Text fields
5. Number and currency fields
6. Date and date-time fields
7. Checkbox fields
8. Picklists
9. Multi-select picklists
10. Ids
11. External Ids
12. System fields
13. Lookup relationships
14. Master-detail relationships
15. Many-to-many and junction objects
16. Hierarchies
17. Polymorphic lookups
18. Record types
19. Formula fields
20. Roll-up summaries
21. Multi-currency
22. Person accounts
23. Schema Builder
24. Reading an object model

### 9. The sales org
1. The company we model
2. Leads
3. Lead status and source
4. Lead conversion
5. Accounts
6. Account hierarchy
7. Contacts
8. Opportunities
9. Stages and probability
10. Forecast category
11. Opportunity contact roles
12. Opportunity teams and splits
13. Products and price books
14. Opportunity products
15. Quotes
16. Contracts and orders
17. Campaigns
18. Campaign members
19. Tasks and events
20. Users
21. Roles and the hierarchy
22. Territories
23. Forecasts and quotas
24. Opportunity history
25. Field history
26. The whole model on one page

### 10. The service org
1. Cases
2. Case fields
3. Case origin
4. Case status and closure
5. Case owner and queues
6. Case teams
7. Case comments and emails
8. Entitlements
9. Milestones
10. Knowledge articles
11. Case history
12. Assets
13. The service model on one page

### 11. Users and sharing
1. Users
2. Profiles
3. Permission sets
4. Permission set groups
5. Object permissions
6. Field-level security
7. Org-wide defaults
8. The role hierarchy
9. Sharing rules
10. Manual sharing
11. Teams
12. Territory sharing
13. Public groups
14. Queues
15. View all and modify all
16. Who can see this record

### 12. Automation and data
1. Validation rules
2. Required fields
3. Default values
4. Flows
5. Triggers
6. Stored vs calculated
7. Assignment rules
8. Duplicate rules
9. Why records and dashboards disagree

### 13. Data quality and loading
1. Data Import Wizard
2. Data Loader
3. Insert, update, upsert
4. Dedupe
5. Picklist hygiene
6. Blank vs null
7. Deleted and archived records
8. Data volumes
9. A data dictionary

### 14. Reports and dashboards
1. Report types
2. Tabular, summary, matrix
3. Joined reports
4. Filters and cross filters
5. Bucket fields
6. Row-level formulas
7. Summary formulas
8. Historical trending
9. Reporting snapshots
10. Dashboards
11. Dynamic dashboards
12. Where reports stop

### 15. Sales data questions
1. Grain: what one row means
2. Measures, dimensions, dates
3. Funnel questions
4. Pipeline questions
5. Forecast questions
6. Activity questions
7. Customer questions
8. Service questions
9. From question to dataset

### 16. Query Salesforce
1. SOQL basics
2. Where to run a query
3. Filters
4. Sort and limit
5. Relationship names
6. Parent fields
7. Child subqueries
8. Semi-joins and anti-joins
9. Aggregates
10. Group by and having
11. Date literals
12. Null and empty
13. Polymorphic queries
14. Many-to-many queries
15. Deleted rows
16. What SOQL cannot do
17. Where CRM Analytics takes over

---

## Part C — CRM Analytics building blocks

### 17. From Salesforce to CRM Analytics
1. Object to dataset
2. Record to row
3. Field to column
4. Text and picklist to dimension
5. Number and currency to measure
6. Date to date parts
7. Relationship to join
8. Report type to recipe
9. Formula field to recipe formula
10. Roll-up to aggregate
11. Record type to filter
12. Sharing to row security
13. Role hierarchy to flatten
14. History to snapshot
15. Report to lens
16. Dashboard to dashboard
17. The vocabulary on one page

### 18. The pieces
1. Apps
2. Datasets
3. Lenses
4. Dashboards
5. Recipes
6. Connections
7. How the pieces fit
8. Data Manager tour
9. Limits to know early

### 19. Data Sync
1. Why data is copied
2. The local Salesforce connection
3. Pick objects and fields
4. Full sync
5. Incremental sync
6. Periodic full sync
7. Sync filters
8. The Integration User
9. Field access and missing fields
10. Schedule and run order
11. Monitor a sync
12. Fix a failed sync

### 20. Sync the sales org
1. Plan what to sync
2. Sync Account
3. Sync Contact
4. Sync Lead
5. Sync Opportunity
6. Sync Opportunity products
7. Sync contact roles
8. Sync Campaign and members
9. Sync Task and Event
10. Sync Case
11. Sync User and UserRole
12. Sync history objects
13. Sync quotas and forecasts
14. Formula fields in sync
15. Multi-currency in sync
16. Check row counts

### 21. External data
1. Upload a CSV
2. The CSV schema file
3. Replace and append
4. Connectors overview
5. A second Salesforce org
6. Warehouse connectors
7. Cloud storage connectors
8. Output connectors
9. The External Data API
10. Live datasets

### 22. Datasets
1. Inside a dataset
2. Dimensions
3. Measures
4. Dates
5. Multi-value fields
6. Nulls
7. Grain and uniqueness
8. Wide vs tall
9. Dataset versions
10. Edit a dataset
11. Dataset usage and lineage

### 23. Dataset metadata
1. What XMD is
2. Labels
3. Number formats
4. Value colours
5. Default fields
6. Derived dimensions
7. Derived measures
8. Record actions
9. Date and fiscal settings

---

## Part D — Data Prep

### 24. Recipe basics
1. What a recipe is
2. The canvas
3. Input node
4. Preview and column profile
5. Filter node
6. Transform node
7. Output node
8. Run a recipe
9. Read the run log
10. Name and document nodes

### 25. Joins
1. Why join
2. Keys
3. Lookup
4. Lookup: no match
5. Lookup: many matches
6. Lookup multiple values
7. Left join
8. Right join
9. Inner join
10. Outer join
11. Cross join
12. Multiple keys
13. Row multiplication
14. Fan-out and double counting
15. Join many-to-many
16. Self join
17. Join order
18. Pick the right join

### 26. Append and aggregate
1. Append
2. Map columns in an append
3. Disallowed and missing columns
4. Aggregate node
5. Group columns
6. Sum, average, count
7. Unique count
8. Min, max, first, last
9. Hierarchical aggregates
10. Aggregate then join back

### 27. Formulas
1. The formula editor
2. Output type
3. Operators
4. Case
5. Nested case
6. Null handling
7. Coalesce
8. Compare columns
9. Boolean logic
10. Multi-row formulas
11. Row offsets
12. Debug a formula

### 28. Number functions *(function reference)*
1. Round
2. Floor and ceiling
3. Truncate
4. Absolute value
5. Power and square root
6. Modulo
7. Log and exponent
8. Greatest and least
9. Number to text
10. Text to number
11. Precision and scale
12. Divide by zero

### 29. Text functions *(function reference)*
1. Concat
2. Length
3. Upper, lower, initcap
4. Trim
5. Substring
6. Left and right
7. Position of text
8. Replace
9. Split
10. Pad
11. Starts with, ends with, contains
12. Regular expressions
13. Clean messy text
14. Build keys from text

### 30. Dates
1. How dates are stored
2. Date vs date-time
3. Date formats
4. Text to date
5. Date to text
6. Date parts
7. Today and now
8. Date difference
9. Add days
10. Add months
11. First and last day
12. Day of week
13. Week numbers
14. Quarters
15. Fiscal years
16. Custom fiscal calendars
17. Time zones
18. Epoch seconds
19. Age and duration
20. Business days
21. Relative date flags
22. Period over period
23. A date table

### 31. Buckets and flags
1. Bucket a dimension
2. Bucket a measure
3. Bucket a date
4. Flags
5. Tiers and bands
6. Other and unknown

### 32. Window functions
1. What a window is
2. Partition
3. Order
4. Row number
5. Rank
6. Dense rank
7. Running total
8. Moving average
9. Lag
10. Lead
11. First and last value
12. Percent of total
13. Deduplicate with a window

### 33. Reshape
1. Flatten a hierarchy
2. Flatten for the role hierarchy
3. Split
4. Extract
5. Transpose columns to rows
6. Pivot rows to columns
7. Drop and keep columns
8. Rename and relabel
9. Edit attributes
10. Dimension to measure
11. Measure to dimension

### 34. Smart transforms
1. Predict missing values
2. Detect sentiment
3. Cluster
4. Time series forecast
5. Discovery predict
6. Fuzzy match

### 35. Outputs and runs
1. Output to a dataset
2. Output to CSV
3. Output to Salesforce objects
4. Output to a connection
5. Schedule a recipe
6. Event-based schedules
7. Run order
8. Notifications
9. Staged data
10. Version and restore

### 36. Dataflows
1. What a dataflow is
2. Dataflow vs recipe
3. Read a dataflow
4. Common dataflow nodes
5. Convert to a recipe
6. When you still meet them

### 37. Data architecture
1. One dataset or many
2. Choose the grain
3. The sales model as datasets
4. Opportunity dataset
5. Opportunity product dataset
6. Activity dataset
7. Lead and funnel dataset
8. Account dataset
9. Quota and target dataset
10. User and role dataset
11. Snapshots
12. Trend datasets
13. History datasets
14. Shared dimensions
15. Naming rules
16. Recipe layers
17. Limits and row counts
18. Document the architecture

### 38. Complex cases
1. Many-to-many: contact roles
2. Many-to-many: campaign influence
3. Line items without double counting
4. Splits and teams
5. Account hierarchy roll-up
6. Polymorphic activities
7. Activities to opportunities
8. Multi-currency amounts
9. Dated exchange rates
10. Quota vs actual
11. Open and closed in one dataset
12. Stage history to durations
13. Pipeline snapshots
14. Slowly changing owners
15. Late-arriving data
16. Two orgs, one dataset

---

## Part E — Explore and visualize

### 39. Lenses
1. Open a dataset
2. Measures
3. Group
4. Filter
5. Sort and limit
6. Table mode
7. Chart mode
8. Compare mode
9. Date groupings
10. Save and clip
11. Lens to dashboard
12. Explore with natural language

### 40. Charts
1. Choose a chart
2. Bar and column
3. Stacked bar
4. Line
5. Timeline
6. Area
7. Combo
8. Donut
9. Funnel
10. Waterfall
11. Scatter
12. Bubble
13. Heat map
14. Treemap
15. Gauge
16. Rating and bullet
17. Sankey
18. Origami and pyramid
19. Maps
20. Custom maps
21. Chart properties
22. Axes and scales
23. Reference lines
24. Conditional formatting
25. Small multiples

### 41. Tables
1. Values table
2. Pivot table
3. Compare table
4. Column formulas
5. Running total column
6. Change from previous
7. Percent of total
8. Rank column
9. Sliding window
10. Totals and subtotals
11. Table formatting
12. Conditional formatting in tables
13. Wide tables and export

### 42. Dashboard basics
1. The dashboard designer
2. Grid and layout
3. Add a query
4. Number widget
5. Chart widget
6. Table widget
7. Text widget
8. Image widget
9. Container widget
10. Link widget
11. Navigation widget
12. Preview and save
13. Versions

### 43. Dashboard filters
1. Global filters
2. List widget
3. Date widget
4. Range widget
5. Toggle widget
6. Filter panel
7. Initial selections
8. Single vs multi select
9. Required selections
10. Filters across datasets
11. Saved views

### 44. Layout
1. Pages
2. Page navigation
3. Mobile layouts
4. Device selectors
5. Container tricks
6. Show and hide with pages
7. Tooltips
8. Dashboard components
9. Reuse a component

### 45. Design
1. One question per screen
2. Reading order
3. Numbers first
4. Colour with meaning
5. Themes
6. Text and labels
7. White space
8. Dark dashboards
9. Accessibility
10. Design review checklist

---

## Part F — SAQL and SQL

### 46. SAQL basics
1. Why SAQL
2. Where to write it
3. Load
4. Streams
5. Foreach
6. Projection and aliases
7. Filter
8. Order
9. Limit and offset
10. Read a generated query
11. Query modes
12. Error messages

### 47. Group and aggregate
1. Group by
2. Group by several fields
3. Group by all
4. Sum, avg, min, max
5. Count
6. Unique
7. Median and percentiles
8. First and last
9. Standard deviation
10. Filter before grouping
11. Filter after grouping
12. Rollup
13. Grouping flags
14. Grand totals

### 48. SAQL logic
1. Case
2. Nested case
3. In and not in
4. Null checks
5. Coalesce
6. Boolean logic
7. Matches
8. Like

### 49. SAQL numbers *(function reference)*
1. Round
2. Floor and ceil
3. Trunc
4. Abs
5. Power and sqrt
6. Log and exp
7. Mod
8. Number to string
9. String to number
10. Safe division

### 50. SAQL strings *(function reference)*
1. Concat
2. Len
3. Lower and upper
4. Trim
5. Substr
6. Replace
7. Index of
8. Starts with and ends with
9. Multi-value functions
10. Build labels

### 51. SAQL dates
1. Date fields in a dataset
2. Date parts
3. toDate
4. toString
5. now
6. daysBetween
7. Epoch fields
8. Relative date ranges
9. Fiscal dates
10. date_diff
11. date_add
12. First and last day
13. Week logic
14. Year to date
15. Quarter to date
16. Same period last year
17. Rolling periods
18. Time zones

### 52. Cogroup
1. Two streams
2. Inner cogroup
3. Left cogroup
4. Right cogroup
5. Full cogroup
6. Cogroup on several keys
7. Cogroup vs recipe join
8. Actual vs target
9. Different grains
10. Three streams

### 53. Union and combine
1. Union
2. Align columns
3. Totals row with union
4. Top N and the rest
5. Sample
6. Subqueries by stream

### 54. Windowing
1. The over clause
2. Partition
3. Window ranges
4. Running total
5. Moving average
6. Rank
7. Dense rank
8. Row number
9. Percent of group
10. Lag and lead
11. First and last in group
12. Reset by group
13. Pareto

### 55. Time series and SQL
1. Fill missing dates
2. Fill with partitions
3. Timeseries
4. Seasonality
5. Prediction intervals
6. SQL in CRM Analytics
7. SQL select and where
8. SQL group by
9. SQL joins
10. SQL window functions
11. SAQL or SQL

---

## Part G — Interactions and bindings

### 56. Queries
1. What a query is
2. Query types
3. Aggregate queries
4. Values queries
5. Static queries
6. SOQL queries
7. Apex queries
8. Query properties
9. Query on load

### 57. Faceting
1. What faceting does
2. Same dataset
3. Connected data sources
4. Turn faceting off
5. Include and exclude
6. Broadcast vs bind
7. Debug faceting

### 58. Selection bindings
1. What a binding is
2. Binding syntax
3. cell
4. column
5. row
6. Selection vs result
7. Bind a filter
8. Bind a grouping
9. Bind a measure
10. Bind sort and limit
11. Bind a date range
12. Empty selections

### 59. Results bindings
1. When results bindings fit
2. One query feeds another
3. Bind a number
4. Bind a list
5. Bind a threshold
6. Chained queries
7. Loops to avoid

### 60. Binding functions *(function reference)*
1. asString
2. asObject
3. asEquality
4. asRange
5. asDateRange
6. asGrouping
7. asProjection
8. asOrder
9. asSAQL
10. toArray
11. valueAt
12. join
13. concat
14. slice
15. flatten
16. coalesce
17. pluck

### 61. Binding patterns
1. Switch the measure
2. Switch the grouping
3. Switch the chart
4. Top N picker
5. Dynamic titles
6. Dynamic reference lines
7. Dynamic colours
8. Compare two periods
9. Compare two segments
10. Cross-dataset filter
11. What-if sliders
12. Show and hide widgets
13. Drill down a hierarchy
14. Search box
15. Static steps as menus

### 62. Dashboard JSON
1. Open the JSON
2. The top-level shape
3. Steps
4. Widgets
5. Layouts
6. Grid layouts and pages
7. Edit a step by hand
8. Edit a widget by hand
9. Bindings in JSON
10. Copy between dashboards
11. Repair a broken dashboard

---

## Part H — Security

### 63. Analytics access
1. Licences
2. Permission sets
3. App sharing
4. Viewer, editor, manager
5. Private and shared apps
6. Asset visibility
7. The Security User
8. Field-level access

### 64. Row-level security
1. Why row security
2. Security predicates
3. Predicate syntax
4. Owner-based access
5. Role hierarchy access
6. Team-based access
7. Territory-based access
8. Account-based access
9. Multi-value predicates
10. Sharing inheritance
11. Inheritance limits
12. Test as another user

### 65. Security design
1. Security in the recipe
2. Flatten for security
3. One dataset, many audiences
4. Manager and executive views
5. Partner and community users
6. Audit who sees what

---

## Part I — Projects

### 66. Sales dashboards
1. Pipeline overview
2. Pipeline by stage
3. Pipeline changes
4. Pipeline coverage
5. Forecast vs quota
6. Forecast accuracy
7. Win and loss
8. Sales cycle
9. Stage conversion
10. Deal slippage
11. Rep performance
12. Team leaderboard
13. Activity and effort
14. Open deal inspection
15. Whitespace and cross-sell
16. Renewals

### 67. Funnel and marketing
1. Lead funnel
2. Lead source
3. Speed to lead
4. Lead to opportunity
5. Campaign performance
6. Campaign influence
7. Attribution models
8. Cohorts

### 68. Customers and service
1. Account 360
2. Revenue by customer
3. Retention and churn
4. Expansion
5. Customer health
6. Case volume
7. Resolution time
8. Backlog and SLA

### 69. Revenue and leadership
1. Bookings
2. Recurring revenue
3. Quarter in review
4. Year over year
5. Targets and attainment
6. Executive summary
7. Board view

### 70. Build an app
1. Plan the app
2. Folder and naming
3. Datasets it needs
4. Home dashboard
5. Detail dashboards
6. Navigation between dashboards
7. Shared filters
8. Mobile version
9. Security pass
10. Review and release
11. Start from a template instead
12. The template gallery
13. Revenue Analytics for sales
14. Service Analytics
15. Adoption Analytics and the adoption gap
16. Run the configuration wizard
17. What the template built
18. Customise a templated app
19. Template or build from scratch

---

## Part J — Embed, act and ship

### 71. Embedding
1. Where dashboards can live
2. Lightning record pages
3. Filter by the record
4. Home and app pages
5. Lightning tabs
6. Experience Cloud
7. Dashboard component attributes
8. Pass state in a URL
9. Embed in a web page
10. Embed in Slack

### 72. Actions
1. Record actions
2. Open a record
3. Quick actions
4. Mass actions
5. Links between dashboards
6. Links with filters
7. Flows from a dashboard

### 73. Subscriptions and alerts
1. Email subscriptions
2. Notifications
3. Thresholds
4. Watchlists
5. Download and export
6. Presentations

### 74. Ship and maintain
1. Dev, test, production
2. Change sets
3. Metadata and source control
4. Packages
5. Templates
6. Template wizards
7. Migrate datasets
8. Release checklist
9. Asset clean-up
10. Adoption analytics

### 75. Performance and APIs
1. Why a dashboard is slow
2. The query inspector
3. Fewer, better queries
4. Dataset size and shape
5. Recipe run time
6. Platform limits
7. The REST API
8. Query API
9. Dataset API
10. Dashboards from Apex and LWC

---

## Part K — Einstein Discovery

### 76. Stories
1. What Einstein Discovery does
2. Pick an outcome
3. Prepare the data
4. Create a story
5. Insights
6. What happened
7. Why it happened
8. What could happen
9. Improve the outcome

### 77. Models
1. What a model is
2. Model metrics
3. Thresholds
4. Bias and fairness
5. Leakage
6. Overfitting
7. Compare models
8. Refresh a model

### 78. Predictions in use
1. Deploy a model
2. Predictions on a record
3. Predictions in a recipe
4. Predictions in a dashboard
5. Top factors and improvements
6. Monitor accuracy
7. Win-probability project

---

## Part L — Capstone

### 79. Capstone
1. The brief
2. Model the data
3. Build the recipes
4. Build the datasets
5. Build the dashboards
6. Add interactions
7. Secure it
8. Embed it
9. Present it
10. Publish your work
