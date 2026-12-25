<script setup lang="ts">
import { PLAN, PLAN_SECTIONS } from '~/data/curriculum'

/**
 * /training — the whole plan on one screen: "Start here" (the one-time setup,
 * formerly its own page at /start), then twelve parts, each a list of sections
 * that unfold into their lessons with their kind and length. The plan is app/data/curriculum.ts
 * (generated from CURRICULUM.md with the lesson files), so everything listed
 * here has a page at /training/<section>/<lesson>. Prerendered; progress
 * hydrates on top for signed-in learners. /start, /course and /curriculum 301 here.
 */
const localePath = useLocalePath()
const route = useRoute()
const { isDone } = useProgress()
const { isSignedIn } = useAuth()

const lessonCount = PLAN_SECTIONS.reduce((n, s) => n + s.lessons.length, 0)
const title = 'CRM Analytics training: every section and lesson'
const description = `The full CRM Analytics Academy plan: ${PLAN.length} parts, ${PLAN_SECTIONS.length} sections and ${lessonCount} lessons, from the business and Salesforce core to recipes, SAQL, bindings, security and the dashboards a revenue team runs on.`
useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: 'Train yourself to ace CRM Analytics', description, headline: 'Training', spec: `${PLAN_SECTIONS.length} SECTIONS · CRM ANALYTICS` })

const lessonPath = (section: string, lesson: string) => `/training/${section}/${lesson}`
const parts = PLAN.map(p => ({
  ...p,
  lessons: p.sections.reduce((n, s) => n + s.lessons.length, 0)
}))
const first = PLAN_SECTIONS[0]!
const firstPath = lessonPath(first.slug, first.lessons[0]!.slug)

// Kind and length per lesson (app/data/lesson-meta.json, written by the build).
const { of: metaOf } = useLessonMeta()
const minutesOf = (section: string, lesson: string) => metaOf(lessonPath(section, lesson)).minutes
const sectionMinutes = (s: { slug: string, lessons: { slug: string }[] }) =>
  s.lessons.reduce((n, l) => n + minutesOf(s.slug, l.slug), 0)
const videoCount = PLAN_SECTIONS.reduce((n, s) => n + s.lessons.filter(l => l.kind === 'video').length, 0)
const totalHours = Math.round(PLAN_SECTIONS.reduce((n, s) => n + sectionMinutes(s), 0) / 60)
/** 95 → "1 h 35 min", 40 → "40 min". */
const duration = (min: number) => min >= 60 ? `${Math.floor(min / 60)} h${min % 60 ? ` ${min % 60} min` : ''}` : `${min} min`

const doneIn = (section: { slug: string, lessons: { slug: string }[] }) =>
  section.lessons.filter(l => isDone(lessonPath(section.slug, l.slug))).length
const doneTotal = computed(() => PLAN_SECTIONS.reduce((n, s) => n + doneIn(s), 0))
const pct = computed(() => Math.round((doneTotal.value / lessonCount) * 100))
const started = computed(() => isSignedIn.value && doneTotal.value > 0)
// The next lesson to open: the first one not finished yet.
const nextUp = computed(() => {
  for (const s of PLAN_SECTIONS) {
    for (const l of s.lessons) {
      const path = lessonPath(s.slug, l.slug)
      if (!isDone(path)) return { path, title: l.title, section: s.title }
    }
  }
  return null
})

usePageSchema(() => ({
  name: title,
  description,
  type: 'CollectionPage',
  extra: [{
    '@type': 'Course',
    'name': SITE.name,
    'description': description,
    'url': `${SITE.url}${route.path}`,
    'inLanguage': 'en',
    'provider': { '@type': 'Organization', '@id': ORG_ID, 'name': SITE.name, 'url': SITE.url },
    'isAccessibleForFree': true,
    'educationalLevel': 'Beginner to advanced',
    'teaches': PLAN.map(p => p.title),
    'hasCourseInstance': { '@type': 'CourseInstance', 'courseMode': 'online' },
    'offers': [{ '@type': 'Offer', 'category': 'Free', 'price': '0', 'priceCurrency': 'USD' }],
    'syllabusSections': PLAN_SECTIONS.map((s, i) => ({ '@type': 'Syllabus', 'name': s.title, 'position': i + 1 }))
  }]
}))

// Opening /training#joins unfolds that section.
const open = ref('')
onMounted(() => {
  open.value = route.hash.slice(1)
})
</script>

<template>
  <div class="bg-(--paper)">
    <!-- Header: what this is, one action, your place -->
    <header class="border-b border-(--line) bg-(--card)">
      <div class="mx-auto flex max-w-(--ui-container) flex-wrap items-end justify-between gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="eyebrow">
            Training
          </p>
          <h1 class="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-(--ink) sm:text-4xl">
            Train yourself to ace CRM Analytics
          </h1>
          <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
            Set up once, then learn CRM Analytics step by step in your own org: the data, recipes, dashboards, SAQL, bindings and security.
          </p>
          <ul class="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-(--ink2)">
            <li class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-layers"
                class="size-4 text-(--signal)"
              />{{ PLAN.length }} parts
            </li>
            <li class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-folder-open"
                class="size-4 text-(--signal)"
              />{{ PLAN_SECTIONS.length }} sections
            </li>
            <li class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-circle-play"
                class="size-4 text-(--signal)"
              />{{ videoCount }} videos
            </li>
            <li class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-file-text"
                class="size-4 text-(--signal)"
              />{{ lessonCount - videoCount }} articles
            </li>
            <li class="flex items-center gap-1.5">
              <UIcon
                name="i-lucide-clock"
                class="size-4 text-(--signal)"
              />about {{ totalHours }} hours
            </li>
          </ul>
        </div>
        <div class="w-full sm:w-auto">
          <ClientOnly>
            <div
              v-if="started"
              class="mb-3 sm:w-72"
            >
              <div class="flex justify-between text-xs font-bold text-(--ink2)">
                <span>{{ doneTotal }} of {{ lessonCount }} done</span>
                <span>{{ pct }}%</span>
              </div>
              <div class="mt-1.5 h-2 overflow-hidden rounded-full bg-(--paper2)">
                <div
                  class="h-full rounded-full bg-(--signal)"
                  :style="{ width: `${pct}%` }"
                />
              </div>
            </div>
          </ClientOnly>
          <UButton
            :to="localePath(started && nextUp ? nextUp.path : firstPath)"
            size="xl"
            icon="i-lucide-play"
            block
          >
            <ClientOnly>
              {{ started && nextUp ? `Continue: ${nextUp.title}` : 'Start lesson 1' }}
              <template #fallback>
                Start lesson 1
              </template>
            </ClientOnly>
          </UButton>
        </div>
      </div>
    </header>

    <div class="mx-auto grid max-w-(--ui-container) gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[15rem_minmax(0,1fr)] lg:px-8">
      <!-- The parts, as a jump list -->
      <aside class="hidden lg:block">
        <nav
          class="sticky top-[calc(var(--ui-header-height)+1.5rem)] space-y-6"
          aria-label="Parts"
        >
          <ol class="space-y-0.5">
            <li>
              <a
                href="#start-here"
                class="flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm font-semibold text-(--ink2) hover:bg-(--card) hover:text-(--ink)"
              >
                <span class="flex size-6 flex-none items-center justify-center rounded-md bg-(--signal) text-white">
                  <UIcon
                    name="i-lucide-flag"
                    class="size-3.5"
                  />
                </span>
                <span class="truncate">Start here</span>
              </a>
            </li>
            <li
              v-for="p in parts"
              :key="p.slug"
            >
              <a
                :href="`#${p.slug}`"
                class="flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm font-semibold text-(--ink2) hover:bg-(--card) hover:text-(--ink)"
              >
                <span
                  class="tone-fill flex size-6 flex-none items-center justify-center rounded-md text-[11px] font-extrabold"
                  :style="{ '--tone': `var(--${p.tone})` }"
                >{{ p.letter }}</span>
                <span class="truncate">{{ p.title }}</span>
              </a>
            </li>
          </ol>
          <PromoSlot unit="square300x250" />
        </nav>
      </aside>

      <div class="min-w-0 space-y-12">
        <CourseStartHere :first-path="firstPath" />

        <section
          v-for="p in parts"
          :id="p.slug"
          :key="p.slug"
          class="scroll-mt-24"
          :style="{ '--tone': `var(--${p.tone})` }"
        >
          <div class="flex items-center gap-4">
            <span class="tone-solid flex size-12 flex-none items-center justify-center rounded-2xl">
              <UIcon
                :name="p.icon"
                class="size-6"
              />
            </span>
            <div class="min-w-0">
              <p class="text-xs font-bold uppercase tracking-[.08em] text-(--tone)">
                Part {{ p.letter }}
              </p>
              <h2 class="text-xl font-extrabold tracking-[-0.01em] text-(--ink) sm:text-2xl">
                {{ p.title }}
              </h2>
            </div>
            <p class="ms-auto hidden text-sm font-semibold text-(--ink2) sm:block">
              {{ p.sections.length }} sections · {{ p.lessons }} lessons
            </p>
          </div>

          <div class="mt-4 divide-y divide-(--line) overflow-hidden rounded-2xl border border-(--line) bg-(--card)">
            <details
              v-for="s in p.sections"
              :id="s.slug"
              :key="s.slug"
              class="group scroll-mt-24"
              :open="open === s.slug"
            >
              <summary class="flex cursor-pointer list-none items-center gap-3 px-4 py-3 hover:bg-(--paper)">
                <span class="w-6 flex-none text-xs font-bold tabular-nums text-(--label)">{{ String(s.n).padStart(2, '0') }}</span>
                <UIcon
                  :name="s.icon"
                  class="size-5 flex-none text-(--tone)"
                />
                <span class="min-w-0 flex-1 truncate font-bold text-(--ink)">{{ s.title }}</span>
                <ClientOnly>
                  <span
                    v-if="doneIn(s)"
                    class="text-xs font-bold text-(--leaf)"
                  >{{ doneIn(s) }}/{{ s.lessons.length }}</span>
                </ClientOnly>
                <span class="text-xs font-semibold text-(--ink2)">{{ s.lessons.length }} lessons<span class="max-sm:hidden"> · {{ duration(sectionMinutes(s)) }}</span></span>
                <UIcon
                  name="i-lucide-chevron-down"
                  class="size-4 flex-none text-(--ink2) transition-transform group-open:rotate-180"
                />
              </summary>
              <ol class="grid gap-x-6 border-t border-(--line) bg-(--paper) px-4 py-3 sm:grid-cols-2">
                <li
                  v-for="(l, i) in s.lessons"
                  :key="l.slug"
                >
                  <NuxtLink
                    :to="localePath(lessonPath(s.slug, l.slug))"
                    class="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-(--ink) hover:bg-(--card) hover:text-(--signal)"
                  >
                    <span class="w-5 flex-none text-xs tabular-nums text-(--label)">{{ i + 1 }}</span>
                    <UIcon
                      :name="l.kind === 'video' ? 'i-lucide-circle-play' : 'i-lucide-file-text'"
                      class="size-4 flex-none"
                      :class="l.kind === 'video' ? 'text-(--tone)' : 'text-(--ink2)'"
                      :aria-label="l.kind === 'video' ? 'Video' : 'Article'"
                    />
                    <span class="min-w-0 flex-1 truncate">{{ l.title }}</span>
                    <span class="flex-none text-xs tabular-nums text-(--label)">{{ minutesOf(s.slug, l.slug) }} min</span>
                  </NuxtLink>
                </li>
              </ol>
            </details>
          </div>
        </section>

        <PromoSlot unit="responsiveLeaderboard" />
      </div>
    </div>
  </div>
</template>

<style scoped>
summary::-webkit-details-marker { display: none; }
</style>
