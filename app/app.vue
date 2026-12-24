<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'

const { seo } = useAppConfig()

// Navigation: the course tree, with content paths (/en/training/…) rewritten
// to routes (/training/…).
const { data: navTree, refresh: refreshNav } = await useAsyncData(
  'navigation',
  async () => {
    // The Worker has no content database: querying it there fails and logs
    // one error per content row (it once used most of the daily Workers Logs
    // allowance). Prerendered pages resolve this at build time; pages the
    // Worker renders borrow the tree in the browser (onMounted below).
    if (import.meta.server && !import.meta.prerender && !import.meta.dev) return []
    return queryCollectionNavigation('docs', ['comingSoon']).where('path', 'LIKE', `/${DEFAULT_LOCALE}/%`)
  }
)

// On a prerendered page this resolved at build time and arrives in the
// payload. On a route the Worker renders at runtime — /dashboard, /admin —
// there is no content database bound to the Worker, so the query comes back
// empty. Rather than query the client-side database, borrow the tree from a
// prerendered page's payload, which already carries the navigation.
onMounted(async () => {
  if (navTree.value?.length) return
  const payload = await loadPayload('/training').catch(() => null) as { data?: Record<string, ContentNavigationItem[]> } | null
  const tree = payload?.data?.navigation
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
// The sections sit under content/en/training/ (URLs /training/<section>/…),
// so the tree is /en → /en/training → sections. Everything that injects
// `navigation` wants the sections, so the course level is unwrapped.
const navigation = computed<ContentNavigationItem[]>(() => {
  const branch = navTree.value?.find(item => item.path === `/${DEFAULT_LOCALE}`)
  const course = branch?.children?.find(item => item.path === `/${DEFAULT_LOCALE}${COURSE_BASE}`)
  return localizeNavigation((course?.children ?? []) as ContentNavigationItem[])
})

// Site search. The sections come from public/search/en.json, built by
// scripts/build-search-index.mjs, and are fetched the first time the dialog
// opens — never on page load.
type SearchFile = { id: string, title: string, titles: string[], level: number, content: string }
const { open: searchOpen } = useContentSearch()
const files = ref<SearchFile[]>([])
let searchLoaded = false
watch(searchOpen, async (open) => {
  if (!open || searchLoaded) return
  searchLoaded = true
  files.value = await $fetch<SearchFile[]>('/search/en.json').catch(() => [])
})

const route = useRoute()

useHead({
  htmlAttrs: { lang: 'en-US', dir: 'ltr' },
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

const canonical = computed(() => {
  const path = route.path.replace(/\/+$/, '')
  return `${SITE.url}${path || ''}`
})

useHead({
  link: [{ rel: 'canonical', href: canonical }]
})

useSeoMeta({
  titleTemplate: `%s - ${seo?.siteName}`,
  ogSiteName: seo?.siteName,
  ogType: 'website',
  ogUrl: canonical,
  ogLocale: 'en_US',
  twitterCard: 'summary_large_image'
})

// Site-wide structured data.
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
    'inLanguage': 'en-US'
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
