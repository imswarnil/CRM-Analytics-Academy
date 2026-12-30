const STORE = 'crma-done'

/**
 * Lessons marked complete, kept in this browser (localStorage). There are no
 * accounts: nothing is sent anywhere, and clearing site data resets it.
 * Shared by the training page, the course contents and the lesson page.
 *
 * Paths are stored without a language prefix (/training/…).
 */
export function useProgress() {
  const completed = useState<string[]>('progress-completed', () => [])

  function normalise(path: string) {
    return path.replace(/^\/en(?=\/|$)/, '').replace(/\/+$/, '') || '/'
  }

  /** Reads the saved lessons. Called once, from app.vue, after hydration. */
  function load() {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(STORE) ?? '[]')
      if (Array.isArray(saved)) completed.value = saved.filter((p): p is string => typeof p === 'string')
    } catch {
      // Storage blocked or unreadable: lessons still work, ticks do not persist.
    }
  }

  const done = computed(() => new Set(completed.value))
  const isDone = (path: string) => done.value.has(normalise(path))

  function setDone(path: string, value = true) {
    const key = normalise(path)
    completed.value = [...completed.value.filter(p => p !== key), ...(value ? [key] : [])]
    try {
      localStorage.setItem(STORE, JSON.stringify(completed.value))
    } catch {
      // Same as above: the tick lasts for this visit only.
    }
  }

  return { load, isDone, setDone, normalise }
}
