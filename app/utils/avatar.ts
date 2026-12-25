/**
 * The picture to show for a person: their own when they set one, otherwise
 * one of the two drawn avatars in public/avatars/. Nobody is asked which one
 * they are, so the choice is made from their name and stays the same for them.
 */
export function avatarFor(image: string | null | undefined, seed: string): string {
  if (image && /^https:\/\//.test(image)) return image
  let h = 0
  for (const ch of seed) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return h % 2 ? '/avatars/b.svg' : '/avatars/a.svg'
}

/** A site's favicon, from its host name. Falls back to an icon when it fails to load. */
export function faviconFor(url: string): string {
  try {
    return `https://www.google.com/s2/favicons?domain=${new URL(url).hostname}&sz=64`
  } catch {
    return ''
  }
}
