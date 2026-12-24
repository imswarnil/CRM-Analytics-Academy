# Curriculum

The full plan for CRM Analytics Academy: every section and every lesson title,
in the order they are taught. Titles only. A lesson is written when it is
recorded.

**Method: first principles.** Each section starts from the question it answers
and the smallest thing that works, then adds one idea per lesson. Nothing is
used before it has been built once by hand.

**One company, one org.** Everything is built in the learner's own Salesforce
org on the same sales company: its objects, its data, its recipes, its
datasets, its dashboards and its apps. The data architecture grows section by
section and every project reuses what came before.

**Shape.** 11 parts, 65 sections, 719 lessons. A section is one idea family and can be 5
lessons or 30. Sections marked *(function reference)* are one short lesson per
function.

| Part | Sections | What it covers |
|---|---|---|
| A | 1–5 | Salesforce, the sales org and its data model, querying it |
| B | 6–10 | CRM Analytics building blocks, getting data in, datasets |
| C | 11–24 | Data Prep: recipes, joins, every transform, architecture |
| D | 25–31 | Lenses, charts, tables, dashboards, design |
| E | 32–41 | SAQL and SQL |
| F | 42–48 | Queries, faceting, bindings, dashboard JSON |
| G | 49–51 | Security: who sees what |
| H | 52–56 | Projects: the dashboards and apps a revenue team runs on |
| I | 57–61 | Embedding, actions, shipping, performance, APIs |
| J | 62–64 | Einstein Discovery |
| K | 65 | Capstone |

---

## Part A — Salesforce and the sales org

### 1. Start
1. What CRM Analytics is
2. Reports vs CRM Analytics
3. How this training works
4. Get your free org
5. Turn on CRM Analytics
6. Permission sets and licences
7. Load the Academy data
8. Tour of Analytics Studio
9. Your first dashboard in ten minutes

### 2. The data model
1. Objects, records, fields
2. Standard and custom objects
3. Field types
4. Ids
5. Lookup relationships
6. Master-detail relationships
7. Many-to-many and junction objects
8. Hierarchies
9. Record types
10. Picklists
11. Formula fields
12. Roll-up summaries
13. Schema Builder
14. Reading an object model

### 3. The sales org
1. The company we model
2. Leads
3. Lead conversion
4. Accounts
5. Contacts
6. Opportunities
7. Stages and probability
8. Opportunity contact roles
9. Products and price books
10. Opportunity products
11. Quotes
12. Campaigns
13. Campaign members
14. Activities: tasks and events
15. Cases
16. Users
17. Roles and the hierarchy
18. Territories
19. Forecasts and quotas
20. History and field tracking
21. The whole model on one page

### 4. Sales data questions
1. Grain: what one row means
2. Measures, dimensions, dates
3. Funnel questions
4. Pipeline questions
5. Forecast questions
6. Activity questions
7. Customer questions
8. From question to dataset

### 5. Query Salesforce
1. SOQL basics
2. Filters
3. Sort and limit
4. Parent fields
5. Child subqueries
6. Aggregates
7. Group by
8. Date literals
9. Null and empty
10. Many-to-many queries
11. What SOQL cannot do
12. Where CRM Analytics takes over

---

## Part B — CRM Analytics building blocks

### 6. The pieces
1. Apps
2. Datasets
3. Lenses
4. Dashboards
5. Recipes
6. Connections
7. How the pieces fit
8. Data Manager tour
9. Limits to know early

### 7. Data Sync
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

### 8. External data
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

### 9. Datasets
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

### 10. Dataset metadata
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

## Part C — Data Prep

### 11. Recipe basics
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

### 12. Joins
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

### 13. Append and aggregate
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

### 14. Formulas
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

### 15. Number functions *(function reference)*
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

### 16. Text functions *(function reference)*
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

### 17. Dates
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

### 18. Buckets and flags
1. Bucket a dimension
2. Bucket a measure
3. Bucket a date
4. Flags
5. Tiers and bands
6. Other and unknown

### 19. Window functions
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

### 20. Reshape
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

### 21. Smart transforms
1. Predict missing values
2. Detect sentiment
3. Cluster
4. Time series forecast
5. Discovery predict
6. Fuzzy match

### 22. Outputs and runs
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

### 23. Dataflows
1. What a dataflow is
2. Dataflow vs recipe
3. Read a dataflow
4. Common dataflow nodes
5. Convert to a recipe
6. When you still meet them

### 24. Data architecture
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

---

## Part D — Explore and visualize

### 25. Lenses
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

### 26. Charts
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

### 27. Tables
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

### 28. Dashboard basics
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

### 29. Filters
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

### 30. Layout
1. Pages
2. Page navigation
3. Mobile layouts
4. Device selectors
5. Container tricks
6. Show and hide with pages
7. Tooltips
8. Dashboard components
9. Reuse a component

### 31. Design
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

## Part E — SAQL and SQL

### 32. SAQL basics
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

### 33. Group and aggregate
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

### 34. Logic
1. Case
2. Nested case
3. In and not in
4. Null checks
5. Coalesce
6. Boolean logic
7. Matches
8. Like

### 35. Number functions *(function reference)*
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

### 36. String functions *(function reference)*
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

### 37. Date functions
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

### 38. Cogroup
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

### 39. Union and combine
1. Union
2. Align columns
3. Totals row with union
4. Top N and the rest
5. Sample
6. Subqueries by stream

### 40. Windowing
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

### 41. Time series and SQL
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

## Part F — Interactions and bindings

### 42. Queries
1. What a query is
2. Query types
3. Aggregate queries
4. Values queries
5. Static queries
6. SOQL queries
7. Apex queries
8. Query properties
9. Query on load

### 43. Faceting
1. What faceting does
2. Same dataset
3. Connected data sources
4. Turn faceting off
5. Include and exclude
6. Broadcast vs bind
7. Debug faceting

### 44. Selection bindings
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

### 45. Results bindings
1. When results bindings fit
2. One query feeds another
3. Bind a number
4. Bind a list
5. Bind a threshold
6. Chained queries
7. Loops to avoid

### 46. Binding functions *(function reference)*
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

### 47. Binding patterns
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

### 48. Dashboard JSON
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

## Part G — Security

### 49. Access
1. Licences
2. Permission sets
3. App sharing
4. Viewer, editor, manager
5. Private and shared apps
6. Asset visibility
7. The Security User
8. Field-level access

### 50. Row-level security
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

### 51. Security design
1. Security in the recipe
2. Flatten for security
3. One dataset, many audiences
4. Manager and executive views
5. Partner and community users
6. Audit who sees what

---

## Part H — Projects

### 52. Sales dashboards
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

### 53. Funnel and marketing
1. Lead funnel
2. Lead source
3. Speed to lead
4. Lead to opportunity
5. Campaign performance
6. Campaign influence
7. Attribution models
8. Cohorts

### 54. Customers and service
1. Account 360
2. Revenue by customer
3. Retention and churn
4. Expansion
5. Customer health
6. Case volume
7. Resolution time
8. Backlog and SLA

### 55. Revenue and leadership
1. Bookings
2. Recurring revenue
3. Quarter in review
4. Year over year
5. Targets and attainment
6. Executive summary
7. Board view

### 56. Build an app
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

---

## Part I — Embed, act and ship

### 57. Embedding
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

### 58. Actions
1. Record actions
2. Open a record
3. Quick actions
4. Mass actions
5. Links between dashboards
6. Links with filters
7. Flows from a dashboard

### 59. Subscriptions and alerts
1. Email subscriptions
2. Notifications
3. Thresholds
4. Watchlists
5. Download and export
6. Presentations

### 60. Ship and maintain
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

### 61. Performance and APIs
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

## Part J — Einstein Discovery

### 62. Stories
1. What Einstein Discovery does
2. Pick an outcome
3. Prepare the data
4. Create a story
5. Insights
6. What happened
7. Why it happened
8. What could happen
9. Improve the outcome

### 63. Models
1. What a model is
2. Model metrics
3. Thresholds
4. Bias and fairness
5. Leakage
6. Overfitting
7. Compare models
8. Refresh a model

### 64. Predictions in use
1. Deploy a model
2. Predictions on a record
3. Predictions in a recipe
4. Predictions in a dashboard
5. Top factors and improvements
6. Monitor accuracy
7. Win-probability project

---

## Part K — Capstone

### 65. Capstone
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

---

## From this plan to the site

The site today shows seven courses (Foundations, Data Prep, Visualization,
SAQL, Interactions and Bindings, Sharing and Embedding, Einstein Discovery)
with 34 lesson files. They map onto parts A–J above. The folders and URLs are
not changed by this plan; sections are added to the site as their first
lessons are recorded.
