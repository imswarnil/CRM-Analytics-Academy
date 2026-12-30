/**
 * Where the training lives, and where it used to live.
 *
 * Since 2026-12-24 every lesson is at /training/<section>/<lesson> (files
 * under content/<locale>/training/<NN.section>/) and /training lists the
 * courses. From 2026-11-23 until then the base was /course; before that,
 * sections sat at the site root under longer slugs (/salesforce-foundations/…)
 * and the course page was /start. All of those URLs are indexed and shared, so
 * they 301 (nuxt.config.ts).
 *
 * Lesson slugs never changed; only the part of the path before them did.
 */
export const COURSE_BASE = '/training'
/** The base from 2026-11-23 to 2026-12-24. */
export const OLD_COURSE_BASE = '/course'

/** Old top-level section slug → section slug under the training base. */
export const LEGACY_SECTIONS: Record<string, string> = {
  'salesforce-foundations': 'foundations',
  'data-prep': 'data-prep',
  'visualization': 'visualization',
  'saql': 'saql',
  'interactions-and-bindings': 'bindings',
  'sharing-and-embedding': 'sharing',
  'einstein-discovery': 'einstein-discovery'
}

const LEGACY_RE = new RegExp(`^/(${Object.keys(LEGACY_SECTIONS).join('|')})(?=/|$)`)

/**
 * A locale-stripped lesson path written before the move (/saql/windowing),
 * or in the /course era (/course/saql/windowing), pointed at its current URL
 * (/training/saql/windowing). Anything else is
 * returned unchanged, so it is safe to run over every stored path.
 */
export function currentLessonPath(path: string): string {
  if (path === OLD_COURSE_BASE || path.startsWith(`${OLD_COURSE_BASE}/`)) return COURSE_BASE + path.slice(OLD_COURSE_BASE.length)
  return path.replace(LEGACY_RE, (_, slug: string) => `${COURSE_BASE}/${LEGACY_SECTIONS[slug]}`)
}
