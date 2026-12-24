<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { ROADMAP } from '~/data/roadmap'

/**
 * /training — every CRM Analytics course on one screen. A short header with
 * one next action (lesson 1, or where a signed-in learner left off), then the
 * seven courses as cards in order: icon, what it teaches, lessons, progress,
 * and its lesson list folded inside (a <details>, so it works before
 * hydration). Lessons live under it at /training/<course>/<lesson>; /course,
 * /start and /curriculum 301 here.
 *
 * The plan comes from app/data/roadmap.ts + i18n `roadmap.*`; what is
 * published comes from the content navigation, so a lesson appears here the
 * moment its file exists, and its minutes/video/quiz from lesson-meta.json.
 * Prerendered for every locale; progress hydrates on top for signed-in
 * learners. Emits Course + ItemList JSON-LD.
 */
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation', ref([]))
const localePath = useLocalePath()
const route = useRoute()
const { t, locale, locales } = useI18n()
const { isDone } = useProgress()
const { isSignedIn } = useAuth()
const { of: metaOf } = useLessonMeta()

const title = computed(() => t('curriculumPage.seo.title'))
const description = computed(() => t('curriculumPage.seo.description'))
useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: t('curriculumPage.hero.title'), description: t('curriculumPage.hero.lead'), headline: t('curriculumPage.hero.eyebrow'), spec: `${ROADMAP.length} SECTIONS · CRM ANALYTICS` })

// `soon`: the lesson is written but not published — its page shows "coming
// soon" to learners and the full draft to the admin.
interface Row { n: number, title: string, path: string | null, minutes: number, pro: boolean, video: boolean, quiz: boolean, soon: boolean }

const slugOf = (p: string) => p.replace(/\/+$/, '').split('/').pop() ?? ''
const sections = computed(() => ROADMAP.map((sec, i) => {
  const mod = (navigation.value ?? []).find(m => slugOf(String(m.path ?? '')) === sec.slug)
  const lessons = ((mod?.children ?? []) as ContentNavigationItem[])
    .filter(c => c.path && c.path !== mod?.path)
  const isSoon = (c: ContentNavigationItem) => Boolean((c as { comingSoon?: boolean }).comingSoon)
  const rows: Row[] = Array.from({ length: Math.max(sec.lessons, lessons.length) }, (_, k) => {
    const file = lessons[k]
    if (!file) return { n: k + 1, title: t(`roadmap.${sec.key}.l${k + 1}`), path: null, minutes: 0, pro: false, video: false, quiz: false, soon: true }
    const m = metaOf(String(file.path))
    return { n: k + 1, title: String(file.title ?? ''), path: String(file.path), minutes: m.minutes, pro: Boolean(m.pro), video: m.type === 'video', quiz: m.quiz, soon: isSoon(file) }
  })
  const published = rows.filter(r => r.path && !r.soon)
  return {
    ...sec,
    n: i + 1,
    title: t(`roadmap.${sec.key}.title`),
    blurb: t(`roadmap.${sec.key}.blurb`),
    overview: mod?.path ? String(mod.path) : null,
    rows,
    live: published.length,
    minutes: published.reduce((sum, r) => sum + r.minutes, 0)
  }
}))

const liveCount = computed(() => sections.value.reduce((n, s) => n + s.live, 0))
const doneIn = (s: { rows: Row[] }) => s.rows.filter(r => r.path && !r.soon && isDone(r.path)).length
const doneTotal = computed(() => sections.value.reduce((n, s) => n + doneIn(s), 0))
// The next lesson to open: the first published one not finished yet.
const nextUp = computed(() => {
  for (const s of sections.value) {
    for (const r of s.rows) if (r.path && !r.soon && !isDone(r.path)) return { ...r, section: s }
  }
  return null
})
const pct = computed(() => liveCount.value ? Math.round((doneTotal.value / liveCount.value) * 100) : 0)
const started = computed(() => isSignedIn.value && doneTotal.value > 0)
const sectionDone = (s: { live: number, rows: Row[] }) => s.live > 0 && doneIn(s) === s.live

const lang = computed(() => locales.value.find(l => l.code === locale.value)?.language || locale.value)
usePageSchema(() => ({
  name: title.value,
  description: description.value,
  type: 'CollectionPage',
  extra: [{
    '@type': 'Course',
    'name': SITE.name,
    'description': description.value,
    'url': `${SITE.url}${route.path}`,
    'inLanguage': lang.value,
    'provider': { '@type': 'Organization', '@id': ORG_ID, 'name': SITE.name, 'url': SITE.url },
    'isAccessibleForFree': true,
    'educationalLevel': 'Beginner to advanced',
    'teaches': ['Salesforce data model', 'CRM Analytics data prep and recipes', 'CRM Analytics dashboards', 'SAQL', 'Bindings', 'Sharing and embedding', 'Einstein Discovery'],
    'hasCourseInstance': { '@type': 'CourseInstance', 'courseMode': 'online', 'courseWorkload': 'PT20H' },
    'offers': [
      { '@type': 'Offer', 'category': 'Free', 'price': '0', 'priceCurrency': 'USD' },
      { '@type': 'Offer', 'category': 'Subscription', 'price': String(PRICES.monthly.usd), 'priceCurrency': 'USD' }
    ],
    'syllabusSections': sections.value.map((s, i) => ({ '@type': 'Syllabus', 'name': s.title, 'description': s.blurb, 'position': i + 1 }))
  }, {
    '@type': 'ItemList',
    'name': title.value,
    'itemListElement': sections.value.flatMap(s => s.rows.filter(r => r.path && !r.soon)).map((r, i) => ({
      '@type': 'ListItem', 'position': i + 1, 'name': r.title, 'url': `${SITE.url}${localePath(r.path!)}`
    }))
  }]
}))
const TONES = ['var(--signal)', 'var(--violet)', 'var(--teal)', 'var(--pink)', 'var(--sky)', 'var(--leaf)', 'var(--sun)']
// Bar heights for each course card's little cover picture.
const COVER_BARS = [[40, 65, 50, 85], [30, 55, 80, 60], [70, 45, 90, 55], [50, 75, 60, 95], [85, 50, 70, 40], [45, 60, 75, 90], [60, 90, 50, 80]]
const LinkTag = resolveComponent('NuxtLink')
// Opening /training#s03 unfolds that course.
const open = ref('')
onMounted(() => {
  open.value = route.hash.slice(1)
})
</script>

<template>
  <div>
    <!-- Header: what this is, your place, one next action -->
    <section class="border-b border-(--line) bg-(--card)">
      <div class="mx-auto flex max-w-(--ui-container) flex-wrap items-end justify-between gap-6 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div class="max-w-2xl">
          <p class="eyebrow">
            {{ t('curriculumPage.hero.eyebrow') }}
          </p>
          <h1 class="bp-h2 mt-2">
            {{ t('curriculumPage.hero.title') }}
          </h1>
          <p class="mt-2 text-[1.0625rem] text-(--ink2)">
            {{ t('curriculumPage.hero.lead') }}
          </p>
        </div>
        <div class="flex w-full flex-col gap-3 sm:w-auto sm:min-w-[20rem]">
          <ClientOnly>
            <div
              v-if="started"
              class="flex items-center gap-3"
            >
              <span class="h-2.5 flex-1 overflow-hidden rounded-full bg-(--paper2)">
                <span
                  class="block h-full rounded-full bg-linear-to-r from-(--signal) to-(--sky) transition-[width] duration-700"
                  :style="{ width: `${pct}%` }"
                />
              </span>
              <span class="text-sm font-bold tabular-nums text-(--ink)">{{ doneTotal }}/{{ liveCount }}</span>
            </div>
            <p
              v-else-if="!isSignedIn"
              class="text-sm text-(--ink2)"
            >
              {{ t('curriculumPage.progressNone') }}
            </p>
          </ClientOnly>
          <NuxtLink
            v-if="nextUp"
            :to="localePath(nextUp.path!)"
            class="group flex items-center gap-3 rounded-2xl bg-(--signal) p-3 pe-4 text-white shadow-(--soft) transition-transform hover:-translate-y-0.5"
          >
            <span class="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/20">
              <UIcon
                name="i-lucide-play"
                class="size-5"
              />
            </span>
            <span class="min-w-0 flex-1">
              <span class="block text-xs font-semibold text-white/80">
                <ClientOnly>
                  {{ started ? t('curriculumPage.nextUp') : t('curriculumPage.firstUp') }}
                  <template #fallback>{{ t('curriculumPage.firstUp') }}</template>
                </ClientOnly>
              </span>
              <span class="block truncate font-bold">{{ nextUp.title }}</span>
            </span>
            <UIcon
              name="i-lucide-arrow-right"
              class="bp-arrow size-5 shrink-0"
            />
          </NuxtLink>
          <p
            v-else
            class="flex items-center gap-2 text-sm font-semibold text-(--leaf)"
          >
            <UIcon
              name="i-lucide-party-popper"
              class="size-5"
            />{{ t('curriculumPage.allDone') }}
          </p>
        </div>
      </div>
    </section>

    <!-- Every course, in order -->
    <section class="mx-auto max-w-(--ui-container) px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      <h2 class="sr-only">
        {{ t('curriculumPage.courses') }}
      </h2>
      <ol class="timeline mx-auto max-w-4xl">
        <li
          v-for="(s, i) in sections"
          :id="s.key"
          :key="s.key"
          class="stop relative scroll-mt-24 pb-5 ps-16 last:pb-0 sm:ps-20"
          :style="{ '--tone': TONES[i % TONES.length] }"
        >
          <!-- The rail: this course's icon, joined to the next one -->
          <span
            class="node absolute start-0 top-3 flex size-12 items-center justify-center rounded-2xl shadow-(--soft) sm:size-14"
            :class="s.live ? 'tone-solid' : 'tone-fill'"
          >
            <UIcon
              :name="s.icon"
              class="size-6 sm:size-7"
            />
          </span>
          <details
            class="course group overflow-hidden rounded-2xl border border-(--line) bg-(--card) shadow-(--soft)"
            :open="open === s.key"
          >
            <summary class="flex cursor-pointer list-none items-start gap-4 p-5">
              <span class="min-w-0 flex-1">
                <span class="flex flex-wrap items-center gap-x-2 text-xs font-bold text-(--label)">
                  {{ t('curriculumPage.course', { n: s.n }) }}
                  <span
                    v-if="!s.live"
                    class="rounded-full bg-(--paper2) px-2 py-0.5 text-[10px] uppercase tracking-[.06em] text-(--ink2)"
                  >{{ t('curriculumPage.coming') }}</span>
                  <ClientOnly>
                    <UIcon
                      v-if="sectionDone(s)"
                      name="i-lucide-circle-check-big"
                      class="size-4 text-(--leaf)"
                    />
                  </ClientOnly>
                </span>
                <span class="mt-0.5 block text-lg font-bold leading-snug text-(--ink)">{{ s.title }}</span>
                <span class="mt-1 block text-sm leading-relaxed text-(--ink2)">{{ s.blurb }}</span>
                <span class="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-(--ink2)">
                  <span class="flex items-center gap-1"><UIcon
                    name="i-lucide-list-video"
                    class="size-3.5"
                  />{{ s.rows.length === 1 ? t('curriculumPage.lessonOne') : t('curriculumPage.lessons', { n: s.rows.length }) }}</span>
                  <span
                    v-if="s.minutes"
                    class="flex items-center gap-1"
                  ><UIcon
                    name="i-lucide-clock"
                    class="size-3.5"
                  />{{ t('curriculumPage.minutes', { n: s.minutes }) }}</span>
                  <ClientOnly>
                    <span
                      v-if="isSignedIn && s.live"
                      class="flex items-center gap-1 text-(--tone)"
                    >{{ doneIn(s) }}/{{ s.live }}</span>
                  </ClientOnly>
                </span>
              </span>
              <!-- A small picture of what the course builds -->
              <span
                class="cover relative hidden h-24 w-36 shrink-0 overflow-hidden rounded-2xl sm:block"
                aria-hidden="true"
              >
                <span class="absolute inset-x-3 bottom-3 flex h-12 items-end gap-1.5">
                  <span
                    v-for="(h, k) in COVER_BARS[i % COVER_BARS.length]"
                    :key="k"
                    class="flex-1 rounded-t bg-white/45"
                    :style="{ height: `${h}%` }"
                  />
                </span>
                <UIcon
                  :name="s.icon"
                  class="absolute end-2 top-2 size-7 text-white/90"
                />
                <span class="absolute start-3 top-2.5 text-2xl font-extrabold leading-none text-white/90">{{ String(s.n).padStart(2, '0') }}</span>
              </span>
              <UIcon
                name="i-lucide-chevron-down"
                class="mt-1 size-5 shrink-0 text-(--ink2) transition-transform group-open:rotate-180"
              />
            </summary>

            <ol class="border-t border-(--line)">
              <li
                v-for="r in s.rows"
                :key="r.n"
                class="border-b border-(--line) last:border-b-0"
              >
                <component
                  :is="r.path ? LinkTag : 'div'"
                  :to="r.path ? localePath(r.path) : undefined"
                  class="flex items-center gap-3 px-5 py-3 text-sm"
                  :class="r.path ? 'hover:bg-(--paper)' : 'opacity-60'"
                >
                  <span class="flex size-7 shrink-0 items-center justify-center rounded-full bg-(--paper2) text-xs font-bold tabular-nums text-(--ink2)">
                    <ClientOnly>
                      <UIcon
                        v-if="r.path && !r.soon && isDone(r.path)"
                        name="i-lucide-check"
                        class="size-4 text-(--leaf)"
                      />
                      <template v-else>{{ r.n }}</template>
                      <template #fallback>{{ r.n }}</template>
                    </ClientOnly>
                  </span>
                  <span class="min-w-0 flex-1 truncate font-semibold text-(--ink)">{{ r.title }}</span>
                  <span
                    v-if="r.soon"
                    class="shrink-0 text-xs text-(--ink2)"
                  >{{ t('curriculumPage.coming') }}</span>
                  <template v-else>
                    <span
                      v-if="r.pro"
                      class="shrink-0 rounded-full bg-(--navy) px-2 py-0.5 text-[10px] font-bold uppercase tracking-[.06em] text-white"
                    >{{ t('pro.tag') }}</span>
                    <UIcon
                      :name="r.video ? 'i-lucide-circle-play' : 'i-lucide-book-open'"
                      class="size-4 shrink-0 text-(--tone)"
                      :title="r.video ? t('curriculumPage.kind.video') : t('curriculumPage.kind.article')"
                    />
                    <span class="w-12 shrink-0 text-end text-xs tabular-nums text-(--ink2)">{{ t('curriculumPage.minutes', { n: r.minutes }) }}</span>
                  </template>
                </component>
              </li>
            </ol>
          </details>
        </li>
      </ol>
    </section>
  </div>
</template>

<style scoped>
.course summary::-webkit-details-marker { display: none; }
.course { transition: border-color .2s; }
.course:hover, .course[open] { border-color: var(--tone); }
.cover { background: linear-gradient(135deg, var(--tone), color-mix(in srgb, var(--tone) 55%, var(--navy))); }
/* The line joining one course's icon to the next. */
.stop:not(:last-child)::before {
  content: '';
  position: absolute;
  inset-inline-start: 1.5rem;
  top: 3.75rem;
  bottom: -.75rem;
  width: 2px;
  margin-inline-start: -1px;
  background: linear-gradient(var(--tone), var(--line));
  border-radius: 2px;
}
@media (min-width: 40rem) {
  .stop:not(:last-child)::before { inset-inline-start: 1.75rem; top: 4.25rem; }
}
</style>
