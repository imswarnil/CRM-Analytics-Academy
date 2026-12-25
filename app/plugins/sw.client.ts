// Registers the service worker (public/sw.js) once the app has loaded.
// Client-only by filename convention (`.client.ts`); safe no-op in
// unsupported browsers.
//
// The whole course is saved for offline use only by the INSTALLED app, and
// only on a connection that is not metered or slow: it is about two thousand
// small requests, which a visitor reading one lesson in a tab never asked for.
export default defineNuxtPlugin(() => {
  if (import.meta.dev) return
  if (!('serviceWorker' in navigator)) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {})

    const installed = window.matchMedia('(display-mode: standalone)').matches
      || (navigator as Navigator & { standalone?: boolean }).standalone === true
    const net = (navigator as Navigator & { connection?: { saveData?: boolean, effectiveType?: string } }).connection
    const frugal = Boolean(net?.saveData) || /(^|-)2g$/.test(net?.effectiveType ?? '')
    if (!installed || frugal) return
    const save = () => navigator.serviceWorker.ready.then(reg => reg.active?.postMessage('save-course')).catch(() => {})
    // After the page has settled, so the first lesson is never competing with it.
    if ('requestIdleCallback' in window) window.requestIdleCallback(save, { timeout: 10_000 })
    else setTimeout(save, 5000)
  })
})
