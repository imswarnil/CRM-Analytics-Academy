import { useEventListener } from '@vueuse/core'

export interface LessonTocLink {
  id: string
  text: string
  depth: number
}

interface ContentTocLink {
  id: string
  text: string
  depth: number
  children?: ContentTocLink[]
}

/** Nuxt Content's nested TOC as one flat list of h2 and h3. */
export function flattenToc(links?: ContentTocLink[]): LessonTocLink[] {
  const out: LessonTocLink[] = []
  for (const l of links ?? []) {
    out.push({ id: l.id, text: l.text, depth: l.depth })
    for (const c of l.children ?? []) out.push({ id: c.id, text: c.text, depth: c.depth })
  }
  return out
}

/**
 * The open lesson's headings and the one being read, shared between the
 * lesson page (which owns them) and the course contents (which lists them
 * under the current lesson). The page calls `track()` once from onMounted;
 * the listener is registered in setup so it goes away with the page.
 */
export function useLessonToc(spy = false) {
  const links = useState<LessonTocLink[]>('lesson-toc', () => [])
  const active = useState<string>('lesson-toc-active', () => '')

  // The heading being read is the last one whose top has passed a line a
  // third of the way down the window — low enough that a heading jumped to
  // from the contents (it lands just under the header) counts as read.
  // Read on scroll, one frame at a time.
  let frame = 0
  function update() {
    frame = 0
    const offset = window.innerHeight * 0.33
    let id = ''
    for (const l of links.value) {
      const el = document.getElementById(l.id)
      if (el && el.getBoundingClientRect().top <= offset) id = l.id
    }
    // At the very bottom the last heading may never reach the line.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && links.value.length) {
      id = links.value[links.value.length - 1]!.id
    }
    active.value = id
  }
  function track() {
    update()
  }
  if (spy && import.meta.client) {
    useEventListener(window, 'scroll', () => {
      if (!frame) frame = requestAnimationFrame(update)
    }, { passive: true })
    watch(links, () => nextTick(update))
  }

  return { links, active, track }
}
