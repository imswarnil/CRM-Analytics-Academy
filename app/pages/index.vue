<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { ROADMAP } from '~/data/roadmap'
import { AUTHOR } from '~/data/author'
import { DASHBOARDS } from '~/data/dashboards'

/**
 * The home page, video-first and one action: the hero (the promise, "Start
 * the course" → /training, a person doing the work drawn in HomeHeroArt), how a
 * lesson works and the seven sections (over HomeBackdrop, where the hero's
 * shapes become the background on scroll), what you build, real companies
 * with public sources, what the skill pays (a sourced survey), the free
 * library, the prices, the FAQ, a "hire me" band, one closing action.
 * Prerendered per locale; nothing here fetches at runtime.
 */
const { t, tm, rt, locale, locales } = useI18n()
const localePath = useLocalePath()

// The BCP-47 tag of the locale this copy of the page is prerendered for —
// every language emits its own JSON-LD, so 'en' hardcoded here would tell
// search engines all twelve copies are English.
const bcp47 = computed(() => locales.value.find(l => l.code === locale.value)?.language || locale.value)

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

// Counted from the navigation tree rather than typed, because a hardcoded
// lesson count is wrong within a week of anybody adding a lesson.
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation', ref([]))

/**
 * The curriculum rows, derived from the same navigation tree the sidebar and
 * /curriculum read, so title, route, lesson count and order cannot drift.
 * Only the one-line description per section is authored, in en.json
 * (`home.blurbs.<section slug>`), so it is translated with everything else.
 */
const blurbs = computed(() => (tm('home.blurbs') ?? {}) as Record<string, string>)
const blurb = (slug: string) => (blurbs.value[slug] ? rt(blurbs.value[slug]) : '')

function slugOf(path: string) {
  return String(path).split('/').filter(Boolean).pop() ?? ''
}

const { of: lessonMeta } = useLessonMeta()
// Every planned section (app/data/roadmap.ts); `live` counts its published
// lessons, not counting the section's own overview page.
const path = computed(() => ROADMAP.map((sec) => {
  const mod = (navigation.value ?? []).find(m => slugOf(String(m.path ?? '')) === sec.slug)
  const kids = (mod?.children ?? []) as { comingSoon?: boolean, path?: string }[]
  return { ...sec, live: kids.filter(l => !l.comingSoon && l.path !== mod?.path).length }
}))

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
  'availableLanguage': locales.value.map(l => l.language || l.code),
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

const faqs = computed(() =>
  (tm('home.faqs') as { q: string, a: string }[]).map(f => ({ q: rt(f.q), a: rt(f.a) }))
)

const faqItems = computed(() =>
  faqs.value.map(f => ({ label: f.q, content: f.a, icon: 'i-lucide-circle-help' }))
)

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  'inLanguage': bcp47.value,
  'mainEntity': faqs.value.map(f => ({
    '@type': 'Question',
    'name': f.q,
    'acceptedAnswer': { '@type': 'Answer', 'text': f.a }
  }))
})
const usd = (n: number) => `$${n}`
const heroFacts = computed(() => [
  { icon: 'i-lucide-gift', label: t('home.v2.factFree') },
  { icon: 'i-lucide-cloud', label: t('home.v2.factOrg') },
  { icon: 'i-lucide-languages', label: t('home.v2.factLang') }
])
const linkedin = AUTHOR.social.find(s => s.key === 'linkedin')?.url || SITE.github
const dashboardPreview = DASHBOARDS.slice(0, 6)
// One cloud colour per slot: sections, steps, cards and the avatar cluster.
const TONES = ['var(--signal)', 'var(--violet)', 'var(--teal)', 'var(--pink)', 'var(--sky)', 'var(--leaf)', 'var(--sun)']
const tone = (i: number) => TONES[i % TONES.length]
// Icon avatars — a community cue, not real people.
const avatars = ['i-lucide-smile', 'i-lucide-user-round', 'i-lucide-glasses', 'i-lucide-laugh', 'i-lucide-graduation-cap']
const steps = computed(() => [
  { icon: 'i-lucide-circle-play', title: t('home.v2.watch'), text: t('home.v2.watchText') },
  { icon: 'i-lucide-hammer', title: t('home.v2.build'), text: t('home.v2.buildText') },
  { icon: 'i-lucide-circle-check-big', title: t('home.v2.check'), text: t('home.v2.checkText') },
  { icon: 'i-lucide-languages', title: t('home.how.langTitle'), text: t('home.how.langText') }
])
const seatFrom = usd(seatQuote(100).perSeat)
</script>

<template>
  <div>
    <!-- HERO: the promise, one action, a person doing the work -->
    <section class="hero relative overflow-hidden text-white">
      <div
        class="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div class="relative mx-auto max-w-(--ui-container) px-4 pb-12 pt-10 sm:px-6 sm:pb-16 sm:pt-14 lg:px-8">
        <div class="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-12">
          <div class="hero-in">
            <p class="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-bold text-white backdrop-blur">
              <UIcon
                name="i-lucide-circle-play"
                class="size-4 text-(--sun)"
              />{{ t('home.hero.eyebrow') }}
            </p>
            <h1 class="mt-5 max-w-xl text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-5xl lg:text-[3.6rem]">
              {{ t('home.hero.title') }}
            </h1>
            <p class="mt-5 max-w-lg text-[1.0625rem] leading-relaxed text-white/85">
              {{ t('home.hero.lead') }}
            </p>
            <div class="mt-7 flex flex-wrap items-center gap-3">
              <UButton
                :to="localePath('/training')"
                size="xl"
                color="neutral"
                trailing-icon="i-lucide-arrow-right"
                class="bg-white font-bold text-(--navy) shadow-xl shadow-blue-950/30 hover:bg-white/90"
              >
                {{ t('home.hero.start') }}
              </UButton>
              <UButton
                :to="SITE.youtube"
                target="_blank"
                size="xl"
                color="neutral"
                variant="ghost"
                icon="i-simple-icons-youtube"
                class="text-white ring-1 ring-inset ring-white/40 hover:bg-white/15 hover:text-white"
              >
                {{ t('home.hero.watch') }}
              </UButton>
            </div>
            <!-- An icon-avatar cluster and one honest line -->
            <div class="mt-7 flex items-center gap-3">
              <div class="flex">
                <span
                  v-for="(a, i) in avatars"
                  :key="a"
                  class="-ml-2 flex size-9 items-center justify-center rounded-full text-white ring-2 ring-white first:ml-0"
                  :style="{ background: tone(i + 1) }"
                  aria-hidden="true"
                ><UIcon
                  :name="a"
                  class="size-5"
                /></span>
              </div>
              <p class="text-sm text-white/85">
                {{ t('home.hero.social') }}
              </p>
            </div>
            <ul class="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
              <li
                v-for="f in heroFacts"
                :key="f.icon"
                class="flex items-center gap-1.5 rounded-full bg-white/12 px-3 py-1.5"
              >
                <UIcon
                  :name="f.icon"
                  class="size-4 text-(--sun)"
                />{{ f.label }}
              </li>
            </ul>
          </div>
          <HomeHeroArt />
        </div>
      </div>
      <svg
        class="block w-full text-(--paper)"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        aria-hidden="true"
      ><path
        fill="currentColor"
        d="M0 60 V30 C240 0 480 0 720 26 C960 52 1200 52 1440 22 V60 Z"
      /></svg>
    </section>

    <HomeBackdrop>
      <!-- HOW IT WORKS: video first -->
      <section class="mx-auto max-w-(--ui-container) px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div class="reveal max-w-2xl">
          <p class="eyebrow">
            {{ t('home.how.eyebrow') }}
          </p>
          <h2 class="bp-h2 mt-3">
            {{ t('home.how.title') }}
          </h2>
          <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
            {{ t('home.how.lead') }}
          </p>
        </div>
        <ol class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="(s, i) in steps"
            :key="s.icon"
            class="tile reveal rounded-2xl border border-(--line) bg-(--card) p-5 shadow-(--soft)"
            :style="{ '--tone': tone(i) }"
          >
            <span class="tile-icon tone-solid flex size-12 items-center justify-center rounded-2xl">
              <UIcon
                :name="s.icon"
                class="size-6"
              />
            </span>
            <h3 class="mt-4 text-lg font-bold text-(--ink)">
              {{ s.title }}
            </h3>
            <p class="mt-1 text-sm leading-relaxed text-(--ink2)">
              {{ s.text }}
            </p>
          </li>
        </ol>
      </section>

      <!-- THE COURSE: seven icon tiles -->
      <section class="mx-auto max-w-(--ui-container) px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <div class="reveal flex flex-wrap items-end justify-between gap-4">
          <h2 class="bp-h2">
            {{ t('home.v2.learnTitle') }}
          </h2>
          <UButton
            :to="localePath('/training')"
            size="lg"
            color="neutral"
            variant="outline"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ t('home.v3.seeCourse') }}
          </UButton>
        </div>
        <ol class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="(s, i) in path"
            :key="s.key"
            class="reveal"
            :class="i === 0 ? 'lg:col-span-2' : ''"
          >
            <NuxtLink
              :to="localePath(`/training#${s.key}`)"
              :title="t(`roadmap.${s.key}.blurb`)"
              class="tile group flex h-full items-center gap-4 rounded-2xl border border-(--line) bg-(--card) p-4 shadow-(--soft)"
              :style="{ '--tone': tone(i) }"
            >
              <span class="tile-icon tone-fill flex size-12 flex-none items-center justify-center rounded-2xl">
                <UIcon
                  :name="s.icon"
                  class="size-6"
                />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block text-xs font-bold tabular-nums text-(--label)">{{ String(i + 1).padStart(2, '0') }}</span>
                <span class="block font-bold leading-snug text-(--ink) group-hover:text-(--signal)">{{ t(`roadmap.${s.key}.title`) }}</span>
                <span class="mt-0.5 flex items-center gap-1.5 text-xs text-(--ink2)">
                  {{ t('home.v2.lessons', { n: s.lessons }) }}
                  <span
                    v-if="s.live"
                    class="size-1.5 rounded-full bg-success"
                    :title="t('home.v2.live', { n: s.live })"
                  />
                </span>
              </span>
            </NuxtLink>
          </li>
        </ol>
      </section>
    </HomeBackdrop>

    <!-- DASHBOARD CATALOGUE: what you build, teased -->
    <section class="border-y border-(--line) bg-(--card)">
      <div class="mx-auto max-w-(--ui-container) px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div class="reveal flex flex-wrap items-end justify-between gap-4">
          <div class="max-w-2xl">
            <p class="eyebrow">
              {{ t('home.build.eyebrow') }}
            </p>
            <h2 class="bp-h2 mt-3">
              {{ t('home.build.title') }}
            </h2>
            <p class="mt-3 text-(--ink2)">
              {{ t('home.build.lead') }}
            </p>
          </div>
          <UButton
            :to="localePath('/dashboards')"
            size="lg"
            color="neutral"
            variant="outline"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ t('home.build.cta') }}
          </UButton>
        </div>
        <ul class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li
            v-for="(d, i) in dashboardPreview"
            :key="d.id"
            class="reveal"
          >
            <NuxtLink
              :to="localePath('/dashboards')"
              class="tile flex h-full items-center gap-3 rounded-2xl border border-(--line) bg-(--paper) p-4"
              :style="{ '--tone': tone(i) }"
            >
              <span class="tile-icon tone-fill flex size-11 shrink-0 items-center justify-center rounded-xl">
                <UIcon
                  :name="d.icon"
                  class="size-5"
                />
              </span>
              <span class="min-w-0">
                <span class="block truncate font-semibold text-(--ink)">{{ d.title }}</span>
                <span class="block truncate text-xs text-(--ink2)">{{ d.blurb }}</span>
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </section>

    <!-- REAL COMPANIES, each with its public source -->
    <HomeCompanies />

    <!-- WHAT THE SKILL PAYS: a sourced survey -->
    <HomeSalary />

    <!-- LEARN IN PUBLIC: the free library and the YouTube channel -->
    <HomeLearn />

    <!-- PRICE: free, pro, teams -->
    <section class="mx-auto max-w-5xl px-4 py-20 sm:px-6">
      <h2 class="reveal text-center text-3xl font-bold tracking-tight text-(--ink)">
        {{ t('home.v2.priceTitle') }}
      </h2>
      <div class="mt-10 grid gap-4 md:grid-cols-3">
        <div class="reveal flex flex-col rounded-3xl border border-(--line) bg-(--card) p-6 shadow-(--soft)">
          <p class="flex items-center gap-2 font-bold text-(--ink)">
            <UIcon
              name="i-lucide-gift"
              class="size-5 text-(--leaf)"
            />{{ t('home.v2.free') }}
          </p>
          <p class="mt-4 text-4xl font-bold text-(--ink)">
            $0
          </p>
          <p class="mt-2 flex-1 text-(--ink2)">
            {{ t('home.v2.freeText') }}
          </p>
          <UButton
            :to="localePath('/training')"
            block
            size="lg"
            color="neutral"
            variant="outline"
            class="mt-6"
          >
            {{ t('home.hero.start') }}
          </UButton>
        </div>
        <div class="hero reveal relative flex flex-col overflow-hidden rounded-3xl p-6 text-white shadow-xl shadow-blue-900/30">
          <p class="flex items-center gap-2 font-bold">
            <UIcon
              name="i-lucide-crown"
              class="size-5 text-(--sun)"
            />{{ t('home.v2.pro') }}
          </p>
          <p class="mt-4 text-4xl font-bold">
            {{ usd(PRICES.monthly.usd) }}<span class="text-base font-medium text-white/70"> {{ t('home.v2.perMonth') }}</span>
          </p>
          <p class="mt-1 text-sm text-white/70">
            {{ t('home.v2.orYear', { price: usd(PRICES.yearly.usd) }) }} · {{ t('home.v2.orLifetime', { price: usd(PRICES.lifetime.usd) }) }}
          </p>
          <p class="mt-2 flex-1 text-white/90">
            {{ t('home.v2.proText') }}
          </p>
          <UButton
            :to="localePath('/pro')"
            block
            size="lg"
            color="neutral"
            class="mt-6 bg-white font-bold text-(--navy) hover:bg-white/90"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ t('home.v2.compare') }}
          </UButton>
        </div>
        <div class="reveal flex flex-col rounded-3xl border border-(--line) bg-(--card) p-6 shadow-(--soft)">
          <p class="flex items-center gap-2 font-bold text-(--ink)">
            <UIcon
              name="i-lucide-users"
              class="size-5 text-(--violet)"
            />{{ t('home.v2.teams') }}
          </p>
          <p class="mt-4 text-2xl font-bold leading-10 text-(--ink)">
            {{ t('home.v2.teamsFrom', { price: seatFrom }) }}
          </p>
          <p class="mt-2 flex-1 text-(--ink2)">
            {{ t('home.v2.teamsText') }}
          </p>
          <UButton
            :to="`${localePath('/pro')}#teams`"
            block
            size="lg"
            color="neutral"
            variant="outline"
            class="mt-6"
            icon="i-lucide-calculator"
          >
            {{ t('home.v2.teamsCta') }}
          </UButton>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section
      v-if="faqItems.length"
      class="mx-auto max-w-3xl px-4 pb-20 sm:px-6"
    >
      <h2 class="mb-4 text-xl font-semibold text-(--ink)">
        {{ t('home.faqTitle') }}
      </h2>
      <div class="rounded-2xl border border-(--line) bg-(--card)">
        <UAccordion
          :items="faqItems"
          :ui="{ root: 'px-5' }"
        />
      </div>
    </section>

    <!-- HIRE ME: the person behind the project, and how to work with him -->
    <section class="mx-auto max-w-(--ui-container) px-4 pb-20 sm:px-6 lg:px-8">
      <div class="reveal grid items-center gap-6 rounded-3xl border border-(--line) bg-(--card) p-6 text-center shadow-(--soft) sm:p-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-8 md:text-left">
        <img
          :src="AUTHOR.avatar"
          :alt="AUTHOR.name"
          width="80"
          height="80"
          class="mx-auto size-20 rounded-full bg-(--ice) object-cover ring-1 ring-(--line)"
        >
        <div class="min-w-0">
          <p class="eyebrow">
            {{ t('home.hire.eyebrow') }}
          </p>
          <h2 class="bp-h3 mt-2">
            {{ t('home.hire.title') }}
          </h2>
          <p class="mt-2 text-(--ink2)">
            {{ t('home.hire.lead') }}
          </p>
        </div>
        <div class="flex flex-wrap justify-center gap-3 md:justify-end">
          <UButton
            :to="localePath('/hire')"
            size="lg"
            icon="i-lucide-briefcase"
          >
            {{ t('home.hire.cta') }}
          </UButton>
          <UButton
            :to="linkedin"
            target="_blank"
            size="lg"
            color="neutral"
            variant="outline"
            icon="i-simple-icons-linkedin"
          >
            {{ t('home.hire.linkedin') }}
          </UButton>
        </div>
      </div>
    </section>

    <!-- CLOSE -->
    <section class="hero relative overflow-hidden text-white">
      <div
        class="hero-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div class="relative mx-auto flex max-w-(--ui-container) flex-col items-center px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 class="max-w-2xl text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
          {{ t('home.v2.closeTitle') }}
        </h2>
        <UButton
          :to="localePath('/training')"
          size="xl"
          color="neutral"
          trailing-icon="i-lucide-arrow-right"
          class="mt-8 bg-white font-bold text-(--navy) hover:bg-white/90"
        >
          {{ t('home.hero.start') }}
        </UButton>
      </div>
    </section>
  </div>
</template>

<style scoped>
.hero {
  background:
    radial-gradient(60% 80% at 85% 10%, rgb(144 80 233 / .55), transparent 60%),
    radial-gradient(50% 70% at 10% 90%, rgb(0 161 224 / .6), transparent 60%),
    linear-gradient(135deg, #0b5cab, #0176d3 55%, #1b96ff);
}
.hero-grid {
  background-image: radial-gradient(rgb(255 255 255 / .16) 1.5px, transparent 1.5px);
  background-size: 28px 28px;
  mask-image: radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%);
}
.hero-in > * { animation: up .7s cubic-bezier(.2, .8, .2, 1) both }
.hero-in > *:nth-child(2) { animation-delay: .08s }
.hero-in > *:nth-child(3) { animation-delay: .16s }
.hero-in > *:nth-child(4) { animation-delay: .24s }
.hero-in > *:nth-child(5) { animation-delay: .32s }
.hero-in > *:nth-child(6) { animation-delay: .4s }
.tile { transition: transform .25s cubic-bezier(.3, 1.5, .5, 1), box-shadow .25s, border-color .25s }
.tile:hover { transform: translateY(-3px); border-color: var(--tone, var(--signal)) }
.tile-icon { transition: transform .3s cubic-bezier(.3, 1.5, .5, 1) }
.tile:hover .tile-icon { transform: rotate(-8deg) scale(1.1) }
@keyframes up { from { opacity: 0; transform: translateY(14px) } }
@media (prefers-reduced-motion: reduce) {
  .hero-in > * { animation: none }
  .tile, .tile-icon { transition: none }
}
</style>
