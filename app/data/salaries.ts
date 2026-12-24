/**
 * Median base pay for two Salesforce roles, by country and level — copied
 * figure for figure from the SF Ben Salesforce Salary Survey 2025-26 (2,316
 * respondents, 76 countries). The survey bands by level (junior, intermediate,
 * senior), not by years, and prints no value where it had too few answers:
 * those cells are `null` here and show as a dash. Never fill a gap with an
 * estimate; update from the source pages and bump `checked`.
 */
export interface SalaryRow {
  /** ISO country code — the flag and the i18n-free country name come from it. */
  country: string
  currency: string
  junior: number | null
  mid: number | null
  senior: number | null
}

export const SALARY_SOURCE = {
  name: 'SF Ben Salesforce Salary Survey 2025-26',
  respondents: 2316,
  checked: '2026-12-24',
  developer: 'https://www.salesforceben.com/salesforce-developer-salary/',
  analyst: 'https://www.salesforceben.com/salesforce-business-analyst-salary/'
} as const

export const SALARIES: Record<'developer' | 'analyst', SalaryRow[]> = {
  developer: [
    { country: 'US', currency: 'USD', junior: 94500, mid: 120000, senior: 140000 },
    { country: 'IN', currency: 'INR', junior: 500000, mid: 1000000, senior: 2700000 },
    { country: 'GB', currency: 'GBP', junior: null, mid: 56500, senior: 70000 },
    { country: 'DE', currency: 'EUR', junior: null, mid: null, senior: 83750 },
    { country: 'CA', currency: 'CAD', junior: null, mid: 99150, senior: 100000 },
    { country: 'AU', currency: 'AUD', junior: null, mid: 93100, senior: 147000 },
    { country: 'BR', currency: 'BRL', junior: null, mid: 141000, senior: 221750 }
  ],
  analyst: [
    { country: 'US', currency: 'USD', junior: 85000, mid: 99000, senior: 107500 },
    { country: 'IN', currency: 'INR', junior: null, mid: 1000000, senior: 3000000 },
    { country: 'GB', currency: 'GBP', junior: 43500, mid: 47700, senior: 66500 },
    { country: 'FR', currency: 'EUR', junior: null, mid: 46500, senior: 73500 },
    { country: 'CA', currency: 'CAD', junior: null, mid: 95000, senior: 118000 },
    { country: 'AU', currency: 'AUD', junior: null, mid: 111500, senior: 150000 }
  ]
}

/**
 * Units of each currency per 1 US dollar: European Central Bank reference
 * rates (via frankfurter.dev) on the date below. Only used when a reader asks
 * to see every row in one currency; refresh them with the survey figures.
 */
export const FX = {
  date: '2026-12-23',
  perUsd: { USD: 1, INR: 92.85, GBP: 0.78357, EUR: 0.9365, CAD: 1.4381, AUD: 1.5393, BRL: 5.652 } as Record<string, number>
}
