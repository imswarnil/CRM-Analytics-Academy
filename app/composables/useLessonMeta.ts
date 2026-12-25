import meta from '~/data/lesson-meta.json'

export interface LessonMeta {
  minutes: number
  type: 'video' | 'article'
  /** Members only (`access: pro` on the English lesson). */
  pro?: boolean
  /** A member-only lesson (`members: true`): the page points at the plans on /pro. */
  members?: boolean
}

const table = meta as Record<string, LessonMeta>
const FALLBACK: LessonMeta = { minutes: 8, type: 'article' }

/**
 * Length and kind for any lesson route. Generated from the lessons by
 * scripts/lesson-meta.mjs.
 */
export function useLessonMeta() {
  const { normalise } = useProgress()
  const of = (path: string): LessonMeta => table[normalise(path)] ?? FALLBACK
  return { of, all: table }
}
