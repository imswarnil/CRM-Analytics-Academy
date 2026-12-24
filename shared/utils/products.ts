/**
 * The Academy's offer, in one place (read by /pro, the lesson gate, Stripe,
 * the admin console and Salesforce).
 *
 *   B2C  free       every `access: free` lesson (the default), with ads
 *        monthly    Pro — everything, no ads — a monthly Stripe subscription
 *        yearly     Pro for a year — a yearly Stripe subscription
 *        lifetime   Pro, forever — one Stripe payment
 *   B2B  teams      Pro for every seat of a company, college or team — a
 *                   sales conversation (POST /api/leads) → an org created in
 *                   /admin → members join with a code (and, for colleges,
 *                   a matching email domain)
 *
 * PLANS is data: /pro renders it, so adding or re-pricing a plan is an edit
 * here (and `pnpm stripe:setup` for a self-serve one). Points are
 * gamification only.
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
 * Seats: Pro for every member, billed yearly. The list price is Pro Yearly;
 * the discount grows with the count. /pro's calculator shows this as an
 * estimate — the quote itself comes from the sales conversation. At
 * SEAT_CUSTOM_FROM seats and above there is no public price.
 */
export const SEAT_TIERS = [
  { from: 100, off: 40 },
  { from: 25, off: 30 },
  { from: 10, off: 20 },
  { from: 2, off: 10 }
] as const
export const SEAT_CUSTOM_FROM = 250
export function seatQuote(seats: number) {
  const n = Math.max(2, Math.floor(seats) || 2)
  const off = SEAT_TIERS.find(t => n >= t.from)?.off ?? 0
  const perSeat = Math.round(PRICES.yearly.usd * (1 - off / 100))
  return { seats: n, off, list: PRICES.yearly.usd, perSeat, total: perSeat * n, custom: n >= SEAT_CUSTOM_FROM }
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
