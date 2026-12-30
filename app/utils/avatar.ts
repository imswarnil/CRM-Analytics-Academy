/** A site's favicon, from its host name. Falls back to an icon when it fails to load. */
export function faviconFor(url: string): string {
  try {
    return `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=64`
  } catch {
    return ''
  }
}
