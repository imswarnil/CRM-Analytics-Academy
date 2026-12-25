import type { H3Event } from 'h3'

/**
 * The Worker's per-request Cloudflare objects, typed in one place.
 *
 * Nitro puts them on `event.context.cloudflare` under the cloudflare_module
 * preset, but the generated server types do not always describe that field
 * (it depends on how `.nuxt` was last generated), so every route that read it
 * directly broke typecheck. Absent in dev and during prerender.
 */
export interface CloudflareContext {
  // What Cloudflare derives from the client address (the address itself is
  // never read for this): used by enrich.ts.
  request?: { cf?: { country?: string, region?: string, city?: string, timezone?: string, asn?: number, asOrganization?: string } }
  env?: Record<string, unknown>
  context?: { waitUntil?: (p: Promise<unknown>) => void }
}

export function cloudflareOf(event: H3Event): CloudflareContext {
  return ((event.context as Record<string, unknown>).cloudflare ?? {}) as CloudflareContext
}
