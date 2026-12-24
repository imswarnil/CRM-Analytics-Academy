<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const { seo } = useAppConfig()
const { locale, locales: allLocales } = useI18n()

// Navigation: the current locale's tree only, with paths rewritten to
// localized routes.
//
// This used to query every locale and pick one branch client-side, which put
// all twelve trees — 12 × 161 titles, in scripts from Bengali to Arabic — into
// every page's payload: ~380KB fetched on every client-side navigation, and
// the main reason moving between lessons felt slow. Filtering in the query
// keeps the payload to the one tree the page renders. A locale with no
// translated content yet still falls back to the English tree below.
const { data: navTree, refresh: refreshNav } = await useAsyncData(
  () => `navigation-${locale.value}`,
  async () => {
    // The Worker has no content database: querying it there fails and logs
    // one error per content row (it once used most of the daily Workers Logs
    // allowance). Prerendered pages resolve this at build time; pages the
    // Worker renders borrow the tree in the browser (onMounted below).
    if (import.meta.server && !import.meta.prerender && !import.meta.dev) return []
    const own = await queryCollectionNavigation('docs', ['comingSoon']).where('path', 'LIKE', `/${locale.value}/%`)
    if (own?.length || locale.value === DEFAULT_LOCALE) return own
    return queryCollectionNavigation('docs', ['comingSoon']).where('path', 'LIKE', `/${DEFAULT_LOCALE}/%`)
  },
  { watch: [locale] }
)

// On a prerendered page this resolved at build time and arrives in the
// payload. On a route the Worker renders at runtime — /dashboard, /admin —
// there is no content database bound to the Worker, so the query comes back
// empty. Rather than query the client-side database (a 4.5 MB download of all
// twelve locales), borrow the tree from a prerendered page's payload, which
// already carries exactly this locale's navigation.
const localePathFn = useLocalePath()
onMounted(async () => {
  if (navTree.value?.length) return
  const payload = await loadPayload(localePathFn('/training')).catch(() => null) as { data?: Record<string, ContentNavigationItem[]> } | null
  const tree = payload?.data?.[`navigation-${locale.value}`]
  if (tree?.length) navTree.value = tree
  else refreshNav()
})

// Session bootstrap. app.vue is on every page, which is what makes it the
// right place for the single fetch; progress loads once a session exists.
const { isSignedIn, restoreSession } = useAuth()
const { load: loadProgress } = useProgress()
onMounted(() => {
  restoreSession()
})
watch(isSignedIn, ok => ok && loadProgress(), { immediate: true })
// The sections sit under content/<locale>/training/ (URLs /training/<section>/…),
// so the tree is /<locale> → /<locale>/training → sections. Everything that
// injects `navigation` wants the sections, so the course level is unwrapped.
const sectionsOf = (code: string) => {
  const branch = navTree.value?.find(item => item.path === `/${code}`)
  const course = branch?.children?.find(item => item.path === `/${code}${COURSE_BASE}`)
  return (course?.children ?? []) as ContentNavigationItem[]
}
const navigation = computed<ContentNavigationItem[]>(() => {
  const own = sectionsOf(locale.value)
  if (own.length) return localizeNavigation(own)

  // A locale with no translated content yet borrows the English tree, pointed at
  // its own URLs. Without this the prerenderer never discovers those routes —
  // crawlLinks only follows links that exist — so every lesson 404s in that
  // language and the hreflang alternates advertise dead pages. The routes do
  // render: [...slug].vue already falls back to the English document.
  const english = sectionsOf(DEFAULT_LOCALE)
  return english.length ? localizeNavigation(english, locale.value) : []
})

// Site search. The sections come from public/search/<locale>.json, built by
// scripts/build-search-index.mjs, and are fetched the first time the dialog
// opens — never on page load. (The previous client-side content query pulled
// the entire 12-locale database into every page view; see that script.)
type SearchFile = { id: string, title: string, titles: string[], level: number, content: string }
const { open: searchOpen } = useContentSearch()
const files = ref<SearchFile[]>([])
const searchLocale = ref<string | null>(null)
watch([searchOpen, locale], async ([open, code]) => {
  if (!open || searchLocale.value === code) return
  searchLocale.value = code
  files.value = await $fetch<SearchFile[]>(`/search/${code}.json`).catch(() => [])
})

const route = useRoute()

// i18n SEO: localized <html lang/dir>, canonical, and hreflang alternates.
const i18nHead = useLocaleHead()

useHead({
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    // Matches manifest.webmanifest; a stale value here shows as the wrong
    // colour in the Android status bar of an installed app.
    { name: 'theme-color', content: '#0176D3' }
  ],
  link: [
    { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
    { rel: 'icon', href: '/icon.svg', type: 'image/svg+xml' },
    { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
    { rel: 'manifest', href: '/manifest.webmanifest' }
  ]
})
// GTM integrations that cost the Worker nothing (admin → Integrations):
// Cloudflare Web Analytics loads its own beacon; Search Console reads a meta tag.
const { public: gtm } = useRuntimeConfig()
useHead({
  meta: gtm.gscVerification ? [{ name: 'google-site-verification', content: String(gtm.gscVerification) }] : [],
  script: gtm.cfBeaconToken
    ? [{ 'src': 'https://static.cloudflareinsights.com/beacon.min.js', 'defer': true, 'data-cf-beacon': JSON.stringify({ token: gtm.cfBeaconToken }) }]
    : []
})

// Nuxt 4.6 narrowed useHead's input type; the ref is still accepted at runtime.
useHead(i18nHead as unknown as Parameters<typeof useHead>[0])

// useLocaleHead emits the hreflang alternates and <html lang/dir>, but not a
// canonical, so add one. Every locale prerenders its own copy of a page and each
// copy is its own canonical URL — the alternates above are what ties the twelve
// together, so pointing them all at English would instead ask Google to drop
// eleven of them.
const canonical = computed(() => {
  const path = route.path.replace(/\/+$/, '')
  return `${SITE.url}${path || ''}`
})

useHead({
  link: [{ rel: 'canonical', href: canonical }]
})

/** BCP-47 tag for a locale, in the underscore form Open Graph expects. */
const ogLocale = (code: string) =>
  (allLocales.value.find(l => l.code === code)?.language || code).replace('-', '_')

useSeoMeta({
  titleTemplate: `%s - ${seo?.siteName}`,
  ogSiteName: seo?.siteName,
  ogType: 'website',
  ogUrl: canonical,
  ogLocale: () => ogLocale(locale.value),
  ogLocaleAlternate: () => allLocales.value
    .filter(l => l.code !== locale.value)
    .map(l => ogLocale(l.code)),
  twitterCard: 'summary_large_image'
})

// Site-wide structured data. It must declare the language actually rendered:
// every locale prerenders its own copy of this page, and a hardcoded 'en' told
// search engines all twelve of them were English.
const bcp47 = computed(() => ogLocale(locale.value).replace('_', '-'))

useJsonLd([
  {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'EducationalOrganization'],
    '@id': ORG_ID,
    'name': SITE.name,
    'url': SITE.url,
    'description': SITE.description,
    'logo': { '@type': 'ImageObject', 'url': `${SITE.url}/icon-512.png`, 'width': 512, 'height': 512 },
    'image': `${SITE.url}/icon-512.png`,
    'slogan': 'Build the dashboards your sales team opens every morning.',
    'founder': { '@type': 'Person', 'name': SITE.author },
    'sameAs': [SITE.youtube, SITE.github]
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    'name': SITE.name,
    'publisher': { '@id': ORG_ID },
    'url': SITE.url,
    'description': SITE.description,
    'inLanguage': bcp47.value
  }
])

provide('navigation', navigation)

// Focus mode (a practice paper): the navbar stays; the footer,
// promos and pop-ups step aside so the page can fit the viewport.
// Pages declare it with definePageMeta({ focus: true }) — known before
// anything renders, so the server never sends a footer the page hides; the
// state is for a page that switches it at runtime.
const focusState = useState('exam-focus', () => false)
const focus = computed(() => Boolean(route.meta.focus) || focusState.value)
</script>

<template>
  <UApp>
    <NuxtLoadingIndicator />

    <AppHeader />

    <UMain>
      <NuxtLayout>
        <NuxtPage />
      </NuxtLayout>
    </UMain>

    <AppFooter v-if="!focus" />
    <AppTabBar v-if="!focus" />

    <ClientOnly>
      <LazyUContentSearch
        :files="files"
        :navigation="navigation"
      />
    </ClientOnly>
  </UApp>
</template>
