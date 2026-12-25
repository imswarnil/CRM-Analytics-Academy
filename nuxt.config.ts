import { realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { COURSE_BASE, LEGACY_SECTIONS, OLD_COURSE_BASE } from './shared/utils/coursePaths'

// https://nuxt.com/docs/api/configuration/nuxt-config

// The site is English only (2026-12-24). @nuxtjs/i18n stays as the app's
// strings file (i18n/locales/en.json, `t()` and `localePath()` everywhere),
// with this one locale, no URL prefix and no detection.
const locales = [
  { code: 'en', language: 'en-US', name: 'English', file: 'en.json' }
] as const

/**
 * Signed-in surfaces, excluded from the prerender: they are personal, so a
 * prerendered copy is by definition the wrong user's view of them.
 *
 * These are REGULAR EXPRESSIONS anchored at a path boundary, not bare strings.
 * Nitro matches a string in this list as a PREFIX, so '/dashboard' also
 * excluded /dashboard-json and '/api' excluded /apis-and-automation — two whole
 * sections silently absent from the build, with no error anywhere, because
 * their slugs happen to start with the same characters as a private route.
 */
const PRIVATE_PATHS = ['/dashboard', '/account', '/team', '/submit', '/admin', '/api']

/** Pages that were removed, and where their visitors now go. */
const RETIRED: Record<string, string> = {
  // 2026-12-22: certification retired — old exam permalinks fold into the course.
  '/certification/paper-1': '/training',
  '/leaderboard': '/dashboard',
  // 2026-12-24: the handwritten notes sheets and the fictional campuses demo
  // retired; the training plan is the one place to learn from.
  '/notes': '/training',
  '/notes/**': '/training',
  '/academy': '/training',
  '/ask': '/training',
  '/sales': '/about',
  '/contact': '/about',
  '/implementation': '/training',
  '/experts': '/about',
  '/experts/join': '/about',
  // 2026-10-22: payments, teams and sponsorship removed — every lesson is free.
  '/pricing': '/pro',
  '/teams': '/pro',
  '/join': '/sign-up',
  '/nominate': '/training',
  // 2026-10-23: lessons published section by section; these pages retired.
  '/showcase': '/training',
  '/showcase/**': '/training',
  '/instructors': '/about',
  '/roadmap': '/training',
  '/changelog': '/about',
  // 2026-11-16: the platform simplified — visualisers, the course pitch page
  // and sponsors retired; the curriculum restarts from scratch.
  '/visualiser': '/training',
  '/visualiser/**': '/training',
  // 2026-11-18: the course page was /start; since 2026-11-23 it is /course
  // ("Start here" in the navbar), and every lesson is under it.
  '/curriculum': '/training',
  '/introduction': '/training',
  '/introduction/**': '/training',
  // 2026-12-21: three thin pages retired to keep the site focused on learning.
  '/sponsor': '/about',
  '/sponsor/**': '/about',
  '/companies': '/training',
  '/contribute': '/about',
  // 2026-12-22: focus on GTM engineering — certification, interview prep and the
  // jobs feed retired; their visitors land on the course.
  '/certification': '/training',
  '/certification/**': '/training',
  '/interview-questions': '/training',
  '/interview-questions/**': '/training',
  '/jobs': '/training',
  // 2026-12-23: simplified — capstone, wall of fame and the resources list retired.
  '/capstone': '/training',
  '/wall-of-fame': '/training',
  '/resources': '/training',
  // 2026-12-24: the dashboard catalogue page was removed.
  '/dashboards': '/training',
  // 2026-12-25: "Start here" is the first block of the training page.
  '/start': '/training',
  '/concept': '/training',
  // 2026-12-24: one language, so one sitemap file instead of an index of them.
  '/sitemap_index.xml': '/sitemap.xml'
}

// 2026-11-23: lessons moved from /<section>/<lesson> to /course/<section>/<lesson>
// (shared/utils/coursePaths.ts). Each old section index and everything under
// it 301s to the new place; lesson slugs are unchanged, so the wildcard
// carries the rest of the path across.
const legacyCourseRules = Object.fromEntries(Object.entries(LEGACY_SECTIONS).flatMap(([from, to]) => [
  [`/${from}`, { redirect: { to: `${COURSE_BASE}/${to}`, statusCode: 301 } }],
  [`/${from}/**`, { redirect: { to: `${COURSE_BASE}/${to}/**`, statusCode: 301 } }]
]))

// 2026-12-24: /course became /training — the page and every lesson under it.
const courseEraRules = Object.fromEntries([
  [OLD_COURSE_BASE, { redirect: { to: COURSE_BASE, statusCode: 301 } }],
  [`${OLD_COURSE_BASE}/**`, { redirect: { to: `${COURSE_BASE}/**`, statusCode: 301 } }]
])

// Every language the site ever had a prefix for. The site is English only
// since 2026-12-24, so /es/training/… 301s to /training/… — the same path
// without the prefix (which may itself be an older URL that redirects on).
const DROPPED_LOCALES = ['es', 'de', 'pt', 'fr', 'ja', 'hi', 'zh', 'ar', 'ru', 'bn', 'ur']
const droppedRules = Object.fromEntries(DROPPED_LOCALES.flatMap(c => [
  [`/${c}`, { redirect: { to: '/', statusCode: 301 } }],
  [`/${c}/**`, { redirect: { to: '/**', statusCode: 301 } }]
]))

// The seven courses that were replaced by the 79-section plan (2026-12-24):
// their section and lesson URLs go to the training index.
const replacedSectionRules = Object.fromEntries(Object.values(LEGACY_SECTIONS).flatMap(slug => [
  [`/training/${slug}`, { redirect: { to: '/training', statusCode: 301 as const } }],
  [`/training/${slug}/**`, { redirect: { to: '/training', statusCode: 301 as const } }]
]))
const redirectRules = Object.fromEntries(Object.entries(RETIRED).map(([from, to]) =>
  [from, { redirect: { to, statusCode: 301 } }]))

// Security headers on everything the Worker answers (pages it renders, the
// API). Static files get the same set from public/_headers. The CSP is narrow
// on purpose: AdSense loads scripts from many Google hosts, so a script
// allow-list would silently break the promos; this one blocks framing,
// plugins, <base> hijacking and off-site form posts.
const SECURITY_HEADERS = {
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), usb=(), payment=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
  'Content-Security-Policy': 'frame-ancestors \'self\'; object-src \'none\'; base-uri \'self\'; form-action \'self\'; upgrade-insecure-requests'
}

const privateRoutes = PRIVATE_PATHS
  .map(route => new RegExp(`^${route.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(/|$)`))

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    'nuxt-og-image',
    '@nuxtjs/sitemap',
    '@nuxtjs/i18n',
    'nuxt-studio'
  ],

  // `icon.serverBundle` has to differ by environment, and this is the reason
  // the site could not deploy at first: bundling lucide + simple-icons +
  // vscode-icons locally puts 8.6 MB of icon JSON inside the Worker, and a
  // Worker may be 3 MB (10 MB on a paid plan). Fetching the collections from
  // jsdelivr instead keeps the Worker small; the prerender resolves them once
  // at build time, so the static pages still ship real inline SVG.
  $development: {
    icon: {
      // Local in dev, because the Iconify API times out there
      // ("failed to load icon …") and every restart would pay for it again.
      serverBundle: 'local'
    }
  },

  $production: {
    icon: {
      serverBundle: { remote: 'jsdelivr' }
    }
  },

  devtools: {
    enabled: true
  },

  app: {
    // Pages cross-fade like an app (.page-* in main.css).
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      meta: [
        // PWA chrome colour — navy in the title bar when installed.
        { name: 'theme-color', content: '#0176D3' },
        // AdSense site ownership (ads.txt is in public/).
        { name: 'google-adsense-account', content: 'ca-pub-1291242080282540' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/icon.svg' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://pagead2.googlesyndication.com' }
      ],
      // AdSense, loaded once. Units are <PromoSlot>s (app/utils/promo.ts for
      // the inventory); Auto ads (incl. Vignette) are switched on in AdSense.
      script: [
        // Pro members see no promos at all — not even Auto ads. This runs
        // before the library loads; useProgress sets the cookie.
        { innerHTML: 'if(/(?:^|; )crma_pro=1/.test(document.cookie)){(window.adsbygoogle=window.adsbygoogle||[]).pauseAdRequests=1}', tagPosition: 'head' },
        { src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1291242080282540', async: true, crossorigin: 'anonymous' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://crmanalytics.imswarnil.com',
    name: 'CRM Analytics Academy'
  },

  // `storageKey` is the shared Namaste Salesforce contract: a reader moving
  // between the estate's sites keeps the theme they chose. `dataValue` also
  // mirrors the mode onto [data-theme] for anything styled off that attribute.
  colorMode: {
    dataValue: 'theme',
    storageKey: 'ns-theme'
  },

  content: {
    build: {
      markdown: {
        toc: {
          searchDepth: 1
        }
      }
    },
    experimental: {
      sqliteConnector: 'native'
    },
    // CONTENT_LOCAL_DB gives a build its own content database file, so it can
    // run while a dev server holds .data/content/contents.sqlite open.
    ...(process.env.CONTENT_LOCAL_DB ? { _localDatabase: { type: 'sqlite' as const, filename: process.env.CONTENT_LOCAL_DB } } : {})
  },

  // GTM integrations — static, no Worker requests (admin → Integrations).
  // Set NUXT_PUBLIC_CF_BEACON_TOKEN / NUXT_PUBLIC_GSC_VERIFICATION at build time.
  runtimeConfig: {
    public: {
      cfBeaconToken: '',
      gscVerification: ''
    }
  },

  // Every import of `h3` — server bundle, Vue SSR bundle and client — gets the
  // 1.x this Nuxt and Nitro are built on. Some modules (@nuxt/content's
  // runtime, nuxt-site-config) import h3 without declaring it and get whichever
  // copy pnpm hoisted; after a dependency change that was devtools' h3 2.x, and
  // every content query and every prerendered page failed ("event.req.headers
  // .get is not a function"). h3 1.x is a direct dependency so the path exists.
  alias: {
    h3: realpathSync(fileURLToPath(new URL('./node_modules/h3/dist/index.mjs', import.meta.url)))
  },

  routeRules: {
    ...redirectRules,
    ...legacyCourseRules,
    ...courseEraRules,
    ...replacedSectionRules,
    ...droppedRules,
    '/**': { headers: SECURITY_HEADERS }
  },

  experimental: {
    asyncContext: true,
    // Prefetch a page's payload when the pointer or focus reaches its link,
    // not when the link scrolls into view. The course rail alone puts dozens
    // of lesson links on screen, and prefetch-on-visibility fetched every one
    // of their payloads on every page load, competing with the page itself.
    // Hover-to-click is ~200ms, which is enough for the payload to arrive, so
    // navigation still feels instant.
    defaults: {
      nuxtLink: {
        prefetchOn: { interaction: true, visibility: false }
      }
    }
  },

  // Must be >= 2024-09-19 or Nitro resolves the *legacy* Cloudflare preset,
  // which deploys through Workers Sites (a deprecated KV-backed asset store)
  // instead of Workers Static Assets — and nuxt-og-image warns that its fonts
  // do not load reliably there.
  compatibilityDate: '2026-08-28',

  nitro: {
    // Cloudflare Workers, with Workers Static Assets in front of it.
    //
    // The whole curriculum is still prerendered into .output/public and served
    // straight off Cloudflare's edge without ever waking the Worker — the same
    // static delivery GitHub Pages gave us. The Worker only runs for what has
    // no static file: /api/*, /mcp and the signed-in surface.
    preset: 'cloudflare_module',

    // Email journeys, hourly. The Cron Trigger itself is triggers.crons in
    // wrangler.jsonc; Nitro runs the task whose schedule matches it.
    experimental: { tasks: true },
    // 'salesforce:sync' is unscheduled while SALESFORCE_LINKED is off (server/utils/salesforce.ts).
    scheduledTasks: { '0 * * * *': ['email:journeys'] },

    cloudflare: {
      // The Neon driver and h3 both reach for node builtins. Declared here as
      // well as in wrangler.jsonc because Nitro decides whether to ship real
      // node compat or unenv polyfills before it ever reads the wrangler file.
      nodeCompat: true
    },

    prerender: {
      routes: [
        '/'
      ],
      crawlLinks: true,
      autoSubfolderIndex: false,
      // Don't abort the whole build if a single crawled route errors.
      failOnError: false,
      ignore: [
        // The signed-in surface. Prerendering it bakes the
        // logged-out shell into a public file, which then has to be corrected
        // on the client on every visit — a flash of the wrong state, and files
        // that exist only to be replaced.
        ...privateRoutes,
        // Redirect sources are answered by the Worker (routeRules above), and
        // must never be crawled: the lesson catch-all would render each one
        // as a page of its own.
        ...Object.keys({ ...redirectRules, ...legacyCourseRules, ...courseEraRules, ...replacedSectionRules }).filter(path => !path.endsWith('/**')).map(path => new RegExp(`^${path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(/|$|\\?)`)),
        new RegExp(`^/(${DROPPED_LOCALES.join('|')})(/|$)`),
        // The editor is a signed-in surface too; a prerendered copy would be
        // a logged-out shell.
        '/_studio',
        '/__nuxt_studio'
      ]
    }
  },

  vite: {
    optimizeDeps: {
      // Only packages this project depends on directly can be listed here:
      // pnpm keeps transitive packages out of the root node_modules, so Vite
      // cannot resolve them and warns on every start. This one is imported
      // from app code and are pre-bundled so the first request does not
      // trigger a "new dependencies discovered" reload.
      include: ['@vueuse/core']
    }
  },

  // Load time: Nuxt Studio's editor only matters to the one person editing at
  // /_studio, yet its chunks were prefetched on every page. Chunks built from
  // nuxt-studio are never preloaded or prefetched now; they download when the
  // editor actually opens. (Forcing marked/shiki into an editor chunk was
  // tried and made it worse: the site's own MDC rendering imports them.)
  hooks: {
    'build:manifest': (manifest) => {
      for (const chunk of Object.values(manifest)) {
        if (/nuxt-studio/.test(chunk.src ?? '')) {
          chunk.preload = false
          chunk.prefetch = false
        }
      }
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  i18n: {
    // English only: one locale, no URL prefix, no detection. The module is
    // kept as the strings file (i18n/locales/en.json).
    vueI18n: './i18n.config.ts',

    strategy: 'no_prefix',
    defaultLocale: 'en',
    baseUrl: 'https://crmanalytics.imswarnil.com',
    locales: [...locales],
    detectBrowserLanguage: false
  },

  icon: {
    // Icons the components actually reference, scanned out of the source and
    // bundled for the browser. Without this the client asks the server for
    // each one, which on a prerendered page means a request for something
    // that is already inlined in the HTML it just loaded.
    clientBundle: {
      // Data files (app/data, shared/utils, content navigation) name icons
      // too — the roadmap, plans, admin tools — so they are scanned as well.
      scan: {
        globInclude: ['app/**/*.{vue,ts}', 'shared/**/*.ts', 'content/en/**/*.{md,yml}'],
        globExclude: ['node_modules', '.nuxt', '.output', 'dist']
      },
      sizeLimitKb: 640
    }
  },

  ogImage: {
    zeroRuntime: true,
    // 1200×630 is the size LinkedIn, Facebook, X and WhatsApp crop to.
    defaults: { width: 1200, height: 630 }
  },

  // The module reads the prerendered routes, so the sitemap is generated from
  // what was actually built rather than from a hand-kept list that drifts the
  // first time a lesson is added.
  sitemap: {
    // Personal or auth-gated surfaces. They are already excluded from the
    // prerender and marked noindex, but a sitemap is a positive assertion
    // that a URL is worth indexing — listing them would contradict the meta.
    exclude: [
      '/dashboard', '/account', '/submit', '/admin', '/_studio', '/team', '/sign-in', '/sign-up',
      // The raw-markdown surface is for LLMs and is already advertised by
      // llms.txt. In a sitemap it would be duplicate content.
      '/raw/**'
    ],
    // One language, so no hreflang alternates.
    autoI18n: false
  },

  // Nuxt Studio — the in-site editor for content/, served by this Worker at
  // /_studio.
  //
  // The hosted service at nuxt.studio (the old `content.preview.api`
  // setting) was sunset when Studio went open source, which is why the
  // editor never appeared on the live site. The module now runs on our own
  // server: it signs the editor in through a GitHub OAuth app, edits
  // markdown through the GitHub API and commits to `main`, so publishing goes
  // through the same push -> deploy chain as a hand-written
  // commit rather than around it.
  //
  // Credentials are Worker secrets, never config:
  //   STUDIO_GITHUB_CLIENT_ID / STUDIO_GITHUB_CLIENT_SECRET
  // The OAuth app's callback URL is
  //   https://crmanalytics.imswarnil.com/__nuxt_studio/auth/github
  // Without the secrets the editor loads but cannot sign anyone in.
  studio: {
    repository: {
      provider: 'github',
      owner: 'imswarnil',
      repo: 'CRM-Analytics-Academy',
      branch: 'main'
    }
  }
})
