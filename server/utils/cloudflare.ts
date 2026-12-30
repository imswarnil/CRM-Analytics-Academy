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
  env?: Record<string, unknown>
}

export function cloudflareOf(event: H3Event): CloudflareContext {
  return ((event.context as Record<string, unknown>).cloudflare ?? {}) as CloudflareContext
}
