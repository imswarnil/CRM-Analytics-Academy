// Fictional "CRM Analytics Academy" training campuses — a SIDE-PROJECT demo for
// building the GTM stack, NOT a real institution. No enrolment or payment is
// ever taken; the interest form writes a sample Salesforce lead for learning.
// Data (English, with local currency) — not i18n, like companies.json.

export type Region = 'India' | 'Europe' | 'USA' | 'China'

export interface Campus {
  id: string
  city: string
  country: string
  region: Region
  tz: string
  nextCohort: string
  currency: string
  cohort: number
  mentor: number
  seatsLeft: number
  blurb: string
}

// Famous markets, two campuses each. Prices are illustrative and fictional.
export const CAMPUSES: Campus[] = [
  { id: 'bengaluru', city: 'Bengaluru', country: 'India', region: 'India', tz: 'IST', nextCohort: 'Feb 2027', currency: '₹', cohort: 24999, mentor: 79999, seatsLeft: 12, blurb: 'India\u2019s Salesforce capital — the largest demo cohort.' },
  { id: 'mumbai', city: 'Mumbai', country: 'India', region: 'India', tz: 'IST', nextCohort: 'Mar 2027', currency: '₹', cohort: 24999, mentor: 79999, seatsLeft: 9, blurb: 'Evening cohorts built around working professionals.' },
  { id: 'london', city: 'London', country: 'United Kingdom', region: 'Europe', tz: 'GMT', nextCohort: 'Feb 2027', currency: '£', cohort: 649, mentor: 1899, seatsLeft: 8, blurb: 'The EMEA hub — RevOps and consulting focused.' },
  { id: 'berlin', city: 'Berlin', country: 'Germany', region: 'Europe', tz: 'CET', nextCohort: 'Apr 2027', currency: '€', cohort: 699, mentor: 1999, seatsLeft: 10, blurb: 'Product-led growth and data engineering slant.' },
  { id: 'san-francisco', city: 'San Francisco', country: 'United States', region: 'USA', tz: 'PT', nextCohort: 'Feb 2027', currency: '$', cohort: 799, mentor: 2399, seatsLeft: 6, blurb: 'Bay Area SaaS — forecast, pipeline and NRR dashboards.' },
  { id: 'new-york', city: 'New York', country: 'United States', region: 'USA', tz: 'ET', nextCohort: 'Mar 2027', currency: '$', cohort: 799, mentor: 2399, seatsLeft: 7, blurb: 'Finance and enterprise sales analytics.' },
  { id: 'shanghai', city: 'Shanghai', country: 'China', region: 'China', tz: 'CST', nextCohort: 'Mar 2027', currency: '¥', cohort: 4999, mentor: 14999, seatsLeft: 11, blurb: 'Mandarin-friendly cohort for APAC go-to-market teams.' },
  { id: 'shenzhen', city: 'Shenzhen', country: 'China', region: 'China', tz: 'CST', nextCohort: 'Apr 2027', currency: '¥', cohort: 4999, mentor: 14999, seatsLeft: 10, blurb: 'Hardware and commerce analytics, weekend intensive.' }
]

export const REGION_ORDER: Region[] = ['India', 'Europe', 'USA', 'China']

// The three ways to take the course at a campus. Self-paced is the real, free
// site; cohort and mentored are the demo's paid tiers.
export interface CampusPlan {
  id: 'self' | 'cohort' | 'mentor'
  name: string
  tagline: string
  includes: string[]
  featured?: boolean
}

export const CAMPUS_PLANS: CampusPlan[] = [
  {
    id: 'self',
    name: 'Self-paced',
    tagline: 'Free, forever — the real site.',
    includes: ['All 34 lessons and notes', 'Practice datasets', 'Community and leaderboard']
  },
  {
    id: 'cohort',
    name: 'Cohort',
    tagline: 'Six weeks, live, with a group.',
    includes: ['Weekly live builds', 'A real capstone dashboard', 'Peer review and a cohort channel', 'Certificate of completion'],
    featured: true
  },
  {
    id: 'mentor',
    name: 'Mentored',
    tagline: 'One-to-one, on your own data.',
    includes: ['Everything in Cohort', 'Weekly 1:1 mentoring', 'A build on your org\u2019s data', 'Interview and portfolio prep']
  }
]
