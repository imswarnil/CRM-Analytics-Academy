/**
 * Route path ↔ Nuxt Content path.
 *
 * Content lives under content/en/…, while URLs have no language segment
 * (/training/saql/…). These map between the two.
 */

export const DEFAULT_LOCALE = 'en'

/** Route path (/training/saql) → content path (/en/training/saql). */
export function routeToContentPath(routePath: string): string {
  return `/${DEFAULT_LOCALE}${routePath === '/' ? '' : routePath.replace(/\/+$/, '')}`
}

/** Content path (/en/training/saql) → route path (/training/saql). */
export function contentToRoutePath(contentPath: string): string {
  const segments = contentPath.split('/').filter(Boolean)
  if (segments[0] === DEFAULT_LOCALE) {
    const rest = segments.slice(1).join('/')
    return rest ? `/${rest}` : '/'
  }
  return contentPath
}

/** Recursively rewrite a Nuxt Content navigation tree's paths to route paths. */
export function localizeNavigation<T extends { path?: string, children?: T[] }>(items: T[]): T[] {
  return items.map(item => ({
    ...item,
    path: item.path ? contentToRoutePath(item.path) : item.path,
    children: item.children ? localizeNavigation(item.children) : undefined
  }))
}
