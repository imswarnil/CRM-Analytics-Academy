/**
 * The Academy's offer, in one place (read by /pro, checkout, the admin
 * console and Salesforce). Two things to buy since 2026-12-25:
 *
 *   Individual  PRICES.monthly, self-serve: POST /api/billing/checkout
 *               { plan: 'monthly' } → a subscription, cancelled any time
 *   Teams       seats for a company team, a college or a training institute,
 *               SEAT_USD per seat per month (less than Individual): a request
 *               from an organisation email (POST /api/leads) → an org created
 *               in /admin → members join with a code or their email domain
 *
 * Free lessons need neither. `yearly` and `lifetime` are no longer offered on
 * /pro; they stay here because existing customers hold them and the checkout
 * and webhook code reads them. Points are gamification only.
 */
export type Access = 'free' | 'pro'
export type PlanId = 'free' | 'monthly' | 'yearly' | 'lifetime' | 'teams'

export const WELCOME_POINTS = 1000

export interface Price {
  /** Stripe lookup_key — the stable id code and Salesforce use. */
  key: string
  /** USD, whole dollars. */
  usd: number
  interval?: 'month' | 'year'
}

export const PRICES = {
  monthly: { key: 'crma_pro_monthly', usd: 19, interval: 'month' },
  yearly: { key: 'crma_pro_yearly', usd: 119, interval: 'year' },
  lifetime: { key: 'crma_pro_lifetime', usd: 249 }
} as const satisfies Record<string, Price>
export type PaidPlan = keyof typeof PRICES
/** The paid plans that renew (Stripe subscriptions). */
export const SUBSCRIPTION_PLANS = ['monthly', 'yearly'] as const
export type SubscriptionPlan = typeof SUBSCRIPTION_PLANS[number]
export const isSubscriptionPlan = (v: unknown): v is SubscriptionPlan => v === 'monthly' || v === 'yearly'

export interface Plan {
  id: PlanId
  icon: string
  /** 'b2c' plans are bought on the page; 'b2b' starts a conversation. */
  audience: 'b2c' | 'b2b'
  /** How many feature lines exist under plans.<id>.f1…fN in en.json. */
  features: number
  featured?: boolean
}

export const PLANS: Plan[] = [
  { id: 'free', icon: 'i-lucide-book-open', audience: 'b2c', features: 4 },
  { id: 'monthly', icon: 'i-lucide-calendar-sync', audience: 'b2c', features: 5 },
  { id: 'yearly', icon: 'i-lucide-calendar-check', audience: 'b2c', features: 5, featured: true },
  { id: 'lifetime', icon: 'i-lucide-infinity', audience: 'b2c', features: 5 },
  { id: 'teams', icon: 'i-lucide-building-2', audience: 'b2b', features: 5 }
]

/**
 * Seats: the Individual plan for every member of a company team, a college
 * or a training institute, at a lower price per seat than one person pays.
 * One flat price per seat per month; /pro's calculator multiplies it. At
 * SEAT_CUSTOM_FROM seats and above there is no public price.
 */
export const SEAT_USD = 12
export const SEAT_MIN = 2
export const SEAT_CUSTOM_FROM = 250
export function seatQuote(seats: number) {
  const n = Math.max(SEAT_MIN, Math.floor(seats) || SEAT_MIN)
  const list = PRICES.monthly.usd
  return { seats: n, list, perSeat: SEAT_USD, off: Math.round((1 - SEAT_USD / list) * 100), total: SEAT_USD * n, custom: n >= SEAT_CUSTOM_FROM }
}

/**
 * Seats are requested from an organisation's own address (you@company.com,
 * you@college.edu). This short list gives the form an instant answer for the
 * common personal mailboxes; POST /api/leads is the rule (server/utils/score.ts
 * knows every free and disposable provider) and refuses the rest.
 */
export const COMMON_PERSONAL_MAIL = ['gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.in', 'yahoo.co.in', 'hotmail.com', 'outlook.com', 'live.com', 'icloud.com', 'me.com', 'aol.com', 'proton.me', 'protonmail.com', 'rediffmail.com', 'gmx.com', 'mail.com', 'yandex.com', 'zohomail.com'] as const
export const ORG_EMAIL_ERROR = 'Use your organisation email, like you@your-company.com. Personal addresses such as Gmail are not accepted for team seats.'
export function looksPersonalEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split('@')[1] ?? ''
  return (COMMON_PERSONAL_MAIL as readonly string[]).includes(domain)
}

/** Whether someone holding `has` may open a lesson marked `needs`. */
export function canOpen(has: Access, needs: Access): boolean {
  return has === 'pro' || needs === 'free'
}

/** A lesson's access level from its frontmatter (anything unknown is free). */
export function accessOf(value: unknown): Access {
  return value === 'pro' ? 'pro' : 'free'
}

/** Organisations that buy seats. */
export const ORG_KINDS = ['company', 'college', 'team'] as const
export type OrgKind = typeof ORG_KINDS[number]

/** Anything a lead can be about. ('enroll' = interest in a demo campus cohort.) */
export const LEAD_INTERESTS = ['seats', 'sponsorship', 'salesforce-setup', 'consulting', 'mentoring', 'enroll'] as const
