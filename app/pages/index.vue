<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { PLAN } from '~/data/curriculum'

/**
 * The home page, six sections and one action: the hero (the promise and the
 * dashboard in HomeHeroArt), how a lesson works (Watch, Build, Ship), the
 * twelve parts as an index into /training, the roles it leads to, real
 * companies with public sources, one closing action. Datasets and Hire me
 * are linked from the footer on every page.
 * Prerendered; nothing here fetches at runtime.
 */
const { t, tm, rt } = useI18n()
const localePath = useLocalePath()

const bcp47 = { value: 'en-US' }

const title = computed(() => t('seo.homeTitle'))
const description = computed(() => t('seo.homeDesc'))

useSeoMeta({
  titleTemplate: '',
  title,
  ogTitle: title,
  description,
  ogDescription: description,
  ogImageAlt: () => t('home.hero.title'),
  twitterTitle: title,
  twitterDescription: description
})

// The share card leads with the outcome, not the brand (the logo is on it).
defineOgImage('Docs', { title: t('home.hero.title'), description: t('home.hero.lead'), headline: t('home.hero.eyebrow') })

// The home page IS the course landing: a Course entity so search and answer
// engines read it as "a free course that teaches CRM Analytics", with every
// part as a topic it covers. The sitewide Organization and WebSite are in app.vue.
useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'Course',
  '@id': `${SITE.url}/#course`,
  'name': SITE.name,
  'description': t('seo.homeDesc'),
  'url': SITE.url,
  'inLanguage': 'en',
  'provider': { '@id': ORG_ID },
  'isAccessibleForFree': true,
  'educationalLevel': 'Beginner to advanced',
  'teaches': PLAN.map(p => p.title),
  'about': 'Salesforce CRM Analytics',
  'hasCourseInstance': { '@type': 'CourseInstance', 'courseMode': 'online', 'courseWorkload': 'PT47H' },
  'offers': [{ '@type': 'Offer', 'category': 'Free', 'price': '0', 'priceCurrency': 'USD' }]
})

// Counted from the navigation tree rather than typed, because a hardcoded
// lesson count is wrong within a week of anybody adding a lesson.
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation', ref([]))

/**
 * The curriculum rows, derived from the same navigation tree the sidebar and
 * /curriculum read, so title, route, lesson count and order cannot drift.
 * Only the one-line description per section is authored, in en.json
 * (`home.blurbs.<section slug>`).
 */
const blurbs = computed(() => (tm('home.blurbs') ?? {}) as Record<string, string>)
const blurb = (slug: string) => (blurbs.value[slug] ? rt(blurbs.value[slug]) : '')

function slugOf(path: string) {
  return String(path).split('/').filter(Boolean).pop() ?? ''
}

const { of: lessonMeta } = useLessonMeta()
// The twelve parts of the plan (app/data/curriculum.ts).
const path = PLAN.map(p => ({
  key: p.slug,
  icon: p.icon,
  title: p.title,
  letter: p.letter,
  tone: `var(--${p.tone})`,
  sections: p.sections.length,
  lessons: p.sections.reduce((n, sec) => n + sec.lessons.length, 0)
}))
const totals = {
  sections: path.reduce((n, p) => n + p.sections, 0),
  lessons: path.reduce((n, p) => n + p.lessons, 0)
}

const modules = computed(() =>
  (navigation.value ?? []).map((mod, i) => {
    const slug = slugOf(String(mod.path ?? ''))
    return {
      n: String(i).padStart(2, '0'),
      title: String(mod.title ?? ''),
      to: String(mod.path ?? ''),
      desc: blurb(slug),
      soon: ((mod.children ?? []) as { comingSoon?: boolean }[]).every(l => l.comingSoon),
      lessons: ((mod.children ?? []) as ContentNavigationItem[]).map(l => ({
        title: String(l.title ?? ''),
        to: String(l.path ?? ''),
        ...lessonMeta(String(l.path ?? ''))
      }))
    }
  })
)

// The localized home URL: SITE.url for English, SITE.url/es for Spanish …
const homeUrl = computed(() => `${SITE.url}${localePath('/') === '/' ? '' : localePath('/')}`)

// Course rich-snippet: the site is one Course; each module is a sub-Course whose
// lessons are its syllabus sections. Free offer + online instance keep it valid
// for Google's Course rich result.
useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'Course',
  '@id': `${SITE.url}/#course`,
  'name': 'Salesforce CRM Analytics',
  'alternateName': SITE.name,
  'description': description.value,
  'url': homeUrl.value,
  'image': `${SITE.url}/icon-512.png`,
  'mainEntityOfPage': { '@type': 'WebPage', '@id': `${homeUrl.value}#webpage`, 'url': homeUrl.value, 'isPartOf': { '@id': WEBSITE_ID } },
  'inLanguage': bcp47.value,
  'isAccessibleForFree': true,
  'provider': { '@type': 'Organization', '@id': ORG_ID, 'name': SITE.name, 'url': SITE.url },
  'offers': [
    { '@type': 'Offer', 'category': 'Free', 'price': '0', 'priceCurrency': 'USD', 'url': `${SITE.url}/training` },
    { '@type': 'Offer', 'category': 'Subscription', 'name': 'Pro Monthly', 'price': String(PRICES.monthly.usd), 'priceCurrency': 'USD', 'url': `${SITE.url}/pro` },
    { '@type': 'Offer', 'category': 'Subscription', 'name': 'Pro Yearly', 'price': String(PRICES.yearly.usd), 'priceCurrency': 'USD', 'url': `${SITE.url}/pro` },
    { '@type': 'Offer', 'category': 'Paid', 'name': 'Pro Lifetime', 'price': String(PRICES.lifetime.usd), 'priceCurrency': 'USD', 'url': `${SITE.url}/pro` }
  ],
  'sameAs': [SITE.youtube, SITE.github],
  'about': ['Salesforce CRM Analytics', 'Tableau CRM', 'SAQL', 'Data preparation', 'Einstein Discovery'],
  'teaches': ['Data preparation with recipes', 'Datasets and data modelling', 'SAQL', 'Dashboard design', 'Bindings', 'Einstein Discovery'],
  'educationalLevel': 'Beginner to advanced',
  'coursePrerequisites': 'Basic Salesforce familiarity; a free CRM Analytics Developer Edition org',
  'audience': { '@type': 'Audience', 'audienceType': 'Salesforce admins, developers and analysts' },
  'availableLanguage': ['en-US'],
  'hasCourseInstance': {
    '@type': 'CourseInstance',
    'courseMode': 'online',
    'courseWorkload': 'PT12H',
    'instructor': { '@type': 'Person', 'name': SITE.author, 'url': `${SITE.url}/about` }
  },
  'hasPart': modules.value.map(m => ({
    '@type': 'Course',
    'name': m.title,
    'url': `${SITE.url}${localePath(m.to)}`,
    'description': m.desc || m.title,
    'inLanguage': bcp47.value,
    'provider': { '@type': 'Organization', 'name': SITE.name },
    'isAccessibleForFree': true,
    'offers': { '@type': 'Offer', 'category': 'Free', 'price': '0', 'priceCurrency': 'USD' },
    'hasCourseInstance': { '@type': 'CourseInstance', 'courseMode': 'online', 'courseWorkload': 'PT1H30M' },
    'creativeWorkStatus': m.soon ? 'Coming soon' : 'Published',
    'syllabusSections': m.lessons.map((l, li) => ({ '@type': 'Syllabus', 'name': l.title, 'position': li + 1 }))
  }))
})

const heroFacts = computed(() => [
  { icon: 'i-lucide-gift', label: t('home.v2.factFree') },
  { icon: 'i-lucide-cloud', label: t('home.v2.factOrg') }
])
</script>

<template>
  <div>
    <!-- HERO: the promise, one action, the dashboard you end up building -->
    <section class="hero relative overflow-hidden text-white">
      <div class="relative mx-auto max-w-(--ui-container) px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div class="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          <div class="hero-in">
            <p class="text-xs font-bold uppercase tracking-[.08em] text-white/75">
              {{ t('home.hero.eyebrow') }}
            </p>
            <h1 class="mt-3 max-w-xl text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-5xl lg:text-[3.25rem]">
              {{ t('home.hero.title') }}
              <span class="block text-white/75">{{ t('home.hero.title2') }}</span>
            </h1>
            <p class="mt-5 max-w-lg text-[1.0625rem] leading-[1.6] text-white/85 sm:text-lg">
              {{ t('home.hero.lead') }}
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-3">
              <UButton
                :to="localePath('/training')"
                size="xl"
                color="neutral"
                icon="i-lucide-play"
                class="bg-white font-bold text-(--navy) hover:bg-white/90"
              >
                {{ t('home.hero.cta') }}
              </UButton>
              <UButton
                :to="localePath('/training')"
                size="xl"
                color="neutral"
                variant="ghost"
                trailing-icon="i-lucide-arrow-right"
                class="text-white ring-1 ring-inset ring-white/40 hover:bg-white/15 hover:text-white"
              >
                {{ t('home.hero.how') }}
              </UButton>
            </div>
            <ul class="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-white/85">
              <li
                v-for="f in heroFacts"
                :key="f.icon"
                class="flex items-center gap-1.5"
              >
                <UIcon
                  :name="f.icon"
                  class="size-4"
                />{{ f.label }}
              </li>
            </ul>
          </div>
          <HomeHeroArt />
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS: the title beside one strip of three steps -->
    <section class="mx-auto max-w-(--ui-container) px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-center lg:gap-12">
        <div class="reveal">
          <p class="eyebrow">
            {{ t('home.how.eyebrow') }}
          </p>
          <h2 class="bp-h2 mt-2">
            {{ t('home.how.title') }}
          </h2>
          <p class="bp-lead mt-3">
            {{ t('home.how.lead') }}
          </p>
        </div>
        <HomeLoop class="reveal" />
      </div>
    </section>

    <!-- THE TRAINING: twelve parts as one index -->
    <section class="mx-auto max-w-(--ui-container) px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
      <div class="reveal flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 class="bp-h2">
            {{ t('home.v2.learnTitle') }}
          </h2>
          <p class="bp-small bp-num mt-1">
            {{ totals.sections }} sections · {{ totals.lessons }} lessons
          </p>
        </div>
        <UButton
          :to="localePath('/training')"
          color="neutral"
          variant="outline"
          trailing-icon="i-lucide-arrow-right"
        >
          {{ t('home.v3.seeCourse') }}
        </UButton>
      </div>
      <ol class="reveal mt-6 grid gap-px overflow-hidden rounded-xl border border-(--line) bg-(--line) sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="s in path"
          :key="s.key"
          class="bg-(--card)"
        >
          <NuxtLink
            :to="localePath(`/training#${s.key}`)"
            class="part group flex h-full items-center gap-3 px-4 py-3"
            :style="{ '--tone': s.tone }"
          >
            <span class="tone-fill flex size-9 flex-none items-center justify-center rounded-md">
              <UIcon
                :name="s.icon"
                class="size-[1.125rem]"
              />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block truncate text-[0.9375rem] font-semibold leading-snug text-(--ink) group-hover:text-(--signal)">{{ s.title }}</span>
              <span class="bp-num block text-xs text-(--ink2)">Part {{ s.letter }} · {{ s.sections }} sections</span>
            </span>
            <span class="bp-num flex-none text-xs font-medium text-(--ink2)">{{ s.lessons }} lessons</span>
            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 flex-none text-(--ink2) opacity-60 group-hover:text-(--signal) group-hover:opacity-100"
            />
          </NuxtLink>
        </li>
      </ol>
    </section>

    <!-- WHERE IT LEADS: the Salesforce roles this skill is used in -->
    <HomeCareers />

    <!-- CLOSE: one action -->
    <section class="mx-auto max-w-(--ui-container) px-4 pb-12 sm:px-6 sm:pb-16 lg:px-8">
      <div class="reveal flex flex-col gap-6 rounded-2xl bg-(--navy) p-6 text-white sm:p-8 md:flex-row md:items-center md:justify-between">
        <div class="min-w-0">
          <h2 class="text-2xl font-bold leading-[1.2] tracking-[-0.02em] sm:text-[1.75rem]">
            {{ t('home.v2.closeTitle') }}
          </h2>
          <p class="mt-2 text-white/75">
            {{ t('home.v2.closeLead') }}
          </p>
        </div>
        <UButton
          :to="localePath('/training')"
          size="xl"
          color="neutral"
          trailing-icon="i-lucide-arrow-right"
          class="shrink-0 self-start bg-white font-bold text-(--navy) hover:bg-white/90 md:self-auto"
        >
          {{ t('home.hero.start') }}
        </UButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* One flat band of Salesforce blue with a little violet in the far corner. */
.hero {
  background:
    radial-gradient(55% 75% at 90% 0%, color-mix(in oklab, var(--violet) 45%, transparent), transparent 62%),
    linear-gradient(135deg, var(--color-blueprint-600), var(--color-blueprint-500) 60%, var(--color-blueprint-400));
}
.hero-in > * { animation: up .5s var(--ease-out-im) both }
.hero-in > *:nth-child(2) { animation-delay: .05s }
.hero-in > *:nth-child(3) { animation-delay: .1s }
.hero-in > *:nth-child(4) { animation-delay: .15s }
.hero-in > *:nth-child(5) { animation-delay: .2s }
.part { transition: background-color .15s }
.part:hover { background: color-mix(in oklab, var(--ice) 50%, var(--card)) }
@keyframes up { from { opacity: 0; transform: translateY(10px) } }
@media (prefers-reduced-motion: reduce) {
  .hero-in > * { animation: none }
  .part { transition: none }
}
</style>
