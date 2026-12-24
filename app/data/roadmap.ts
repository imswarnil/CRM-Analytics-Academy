import { PLAN_SECTIONS } from '~/data/curriculum'

/**
 * The sections of the training as a flat list, for the places that only need
 * a section's name, icon and size. The plan itself is app/data/curriculum.ts.
 * `key` and `slug` are both the section's URL slug (/training/<slug>).
 */
export interface RoadmapSection {
  key: string
  slug: string
  icon: string
  title: string
  lessons: number
}

export const ROADMAP: RoadmapSection[] = PLAN_SECTIONS.map(s => ({
  key: s.slug,
  slug: s.slug,
  icon: s.icon,
  title: s.title,
  lessons: s.lessons.length
}))

export const sectionTitle = (key: string) => ROADMAP.find(s => s.key === key)?.title ?? key
