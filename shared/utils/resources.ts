/**
 * What a resource on /resources can be. The page's filter and
 * the cards read this one list.
 */
export const RESOURCE_TYPES = [
  { value: 'docs', label: 'Official docs', icon: 'i-lucide-book-open' },
  { value: 'course', label: 'Trailhead', icon: 'i-lucide-mountain' },
  { value: 'book', label: 'Book', icon: 'i-lucide-book-marked' },
  { value: 'blog', label: 'Blog', icon: 'i-lucide-rss' },
  { value: 'article', label: 'Blog post', icon: 'i-lucide-file-text' },
  { value: 'channel', label: 'YouTube channel', icon: 'i-simple-icons-youtube' },
  { value: 'video', label: 'Video', icon: 'i-lucide-circle-play' },
  { value: 'person', label: 'Author or Trailblazer', icon: 'i-lucide-user-round' },
  { value: 'tool', label: 'Tool', icon: 'i-lucide-wrench' }
] as const

export type ResourceType = typeof RESOURCE_TYPES[number]['value']

export const resourceType = (v: unknown) => RESOURCE_TYPES.find(t => t.value === v) ?? RESOURCE_TYPES[4]
