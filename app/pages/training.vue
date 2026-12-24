<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { ROADMAP } from '~/data/roadmap'

/**
 * /training — every CRM Analytics course on one screen. A hero (breadcrumb,
 * one next action, your place), then a timeline of the seven courses in
 * order, each with its own cover drawing (CourseCover), what it teaches,
 * lessons, progress and its lesson list folded inside; beside it an account
 * card, the plans link and one promo unit (a <details>, so it works before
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
const facts = computed(() => [
  { icon: 'i-lucide-layers', label: `${sections.value.length} ${t('curriculumPage.stat.courses')}` },
  { icon: 'i-lucide-list-video', label: t('curriculumPage.lessons', { n: sections.value.reduce((n, sec) => n + sec.rows.length, 0) }) },
  { icon: 'i-lucide-languages', label: `${locales.value.length} ${t('curriculumPage.stat.languages')}` }
])
// What the training gives you, listed in the sidebar.
const gets = [
  { key: 'video', icon: 'i-lucide-circle-play' },
  { key: 'org', icon: 'i-lucide-cloud' },
  { key: 'quiz', icon: 'i-lucide-list-checks' },
  { key: 'notes', icon: 'i-lucide-notebook-pen' },
  { key: 'languages', icon: 'i-lucide-languages' }
]
const LinkTag = resolveComponent('NuxtLink')
// Opening /training#s03 unfolds that course.
const open = ref('')
onMounted(() => {
  open.value = route.hash.slice(1)
})
</script>

<template>
  <div>
    <!-- Hero: where you are, what this is, one action -->
    <section class="hero border-b border-(--line) bg-(--card)">
      <div class="mx-auto max-w-(--ui-container) px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol class="flex items-center gap-2 text-sm text-(--ink2)">
            <li>
              <NuxtLink
                :to="localePath('/')"
                class="flex items-center gap-1.5 hover:text-(--signal)"
              ><UIcon
                name="i-lucide-house"
                class="size-4"
              />{{ t('nav.tab.home') }}</NuxtLink>
            </li>
            <li aria-hidden="true">
              /
            </li>
            <li
              class="font-semibold text-(--ink)"
              aria-current="page"
            >
              {{ t('curriculumPage.crumb') }}
            </li>
          </ol>
        </nav>

        <div class="mt-6 grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_28rem]">
          <div>
            <h1 class="text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-(--ink) sm:text-5xl">
              {{ t('curriculumPage.hero.title') }}
            </h1>
            <p class="mt-3 max-w-xl text-lg leading-relaxed text-(--ink2)">
              {{ t('curriculumPage.hero.lead') }}
            </p>
            <div class="mt-6 flex flex-wrap items-center gap-3">
              <UButton
                v-if="nextUp"
                :to="localePath(nextUp.path!)"
                size="xl"
                icon="i-lucide-play"
              >
                <ClientOnly>
                  {{ started ? t('curriculumPage.continue') : t('curriculumPage.hero.first') }}
                  <template #fallback>
                    {{ t('curriculumPage.hero.first') }}
                  </template>
                </ClientOnly>
              </UButton>
              <ClientOnly>
                <UButton
                  v-if="!isSignedIn"
                  :to="localePath('/sign-up')"
                  size="xl"
                  color="neutral"
                  variant="outline"
                  icon="i-lucide-user-plus"
                >
                  {{ t('curriculumPage.start.account') }}
                </UButton>
              </ClientOnly>
            </div>
            <ul class="mt-6 flex flex-wrap gap-2 text-sm font-semibold text-(--ink2)">
              <li
                v-for="f in facts"
                :key="f.label"
                class="flex items-center gap-1.5 rounded-full border border-(--line) bg-(--paper) px-3 py-1.5"
              >
                <UIcon
                  :name="f.icon"
                  class="size-4 text-(--signal)"
                />{{ f.label }}
              </li>
            </ul>
          </div>

          <!-- The training as a picture: a lesson playing, the seven courses under it -->
          <div
            class="art relative mx-auto hidden w-full max-w-[28rem] pb-6 lg:block"
            aria-hidden="true"
          >
            <div class="player overflow-hidden rounded-3xl bg-(--card)">
              <div class="flex items-center gap-2 border-b border-(--line) bg-(--paper) px-4 py-2.5">
                <span class="size-2.5 rounded-full bg-(--line)" />
                <span class="size-2.5 rounded-full bg-(--line)" />
                <span class="size-2.5 rounded-full bg-(--line)" />
                <span class="ms-2 h-2 w-28 rounded-full bg-(--line)" />
              </div>
              <!-- The lesson on screen -->
              <div
                class="relative m-3 overflow-hidden rounded-2xl"
                style="--tone: var(--signal)"
              >
                <CourseCover
                  kind="visualization"
                  class="screen aspect-video w-full rounded-none!"
                />
                <span class="absolute start-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-(--signal) shadow-xl rtl:translate-x-1/2">
                  <UIcon
                    name="i-lucide-play"
                    class="size-7"
                  />
                </span>
                <span class="absolute inset-x-4 bottom-3 h-1.5 overflow-hidden rounded-full bg-white/30">
                  <span class="scrub block h-full rounded-full bg-white" />
                </span>
              </div>
              <!-- The seven courses, as a strip -->
              <div class="grid grid-cols-7 gap-1.5 px-3 pb-3">
                <span
                  v-for="(sec, k) in sections"
                  :key="sec.key"
                  class="thumb flex aspect-square items-center justify-center rounded-xl"
                  :class="k === 0 ? 'tone-solid ring-2 ring-(--tone) ring-offset-2 ring-offset-(--card)' : 'tone-fill'"
                  :style="{ '--tone': TONES[k % TONES.length], 'animationDelay': `${k * 60 + 200}ms` }"
                >
                  <UIcon
                    :name="sec.icon"
                    class="size-5"
                  />
                </span>
              </div>
            </div>
            <!-- A quiz passed -->
            <span class="float absolute -end-4 top-14 flex items-center gap-2 rounded-2xl bg-(--card) px-3 py-2 text-sm font-extrabold text-(--ink) shadow-(--soft) ring-1 ring-(--line)">
              <span class="flex size-7 items-center justify-center rounded-full bg-(--leaf) text-white">
                <UIcon
                  name="i-lucide-check"
                  class="size-4"
                />
              </span>3/3
            </span>
            <!-- Notes kept -->
            <span class="float absolute -start-5 bottom-0 flex items-center gap-2 rounded-2xl bg-(--card) px-3 py-2 shadow-(--soft) ring-1 ring-(--line)">
              <span class="flex size-7 items-center justify-center rounded-full bg-(--sun) text-white">
                <UIcon
                  name="i-lucide-notebook-pen"
                  class="size-4"
                />
              </span>
              <span class="space-y-1">
                <span class="block h-1.5 w-16 rounded-full bg-(--line)" />
                <span class="block h-1.5 w-10 rounded-full bg-(--line)" />
              </span>
            </span>
          </div>
        </div>
        <ClientOnly>
          <div
            v-if="started"
            class="mt-6 flex max-w-md items-center gap-3"
          >
            <span class="h-2.5 flex-1 overflow-hidden rounded-full bg-(--paper2)">
              <span
                class="block h-full rounded-full bg-linear-to-r from-(--signal) to-(--sky) transition-[width] duration-700"
                :style="{ width: `${pct}%` }"
              />
            </span>
            <span class="text-sm font-bold tabular-nums text-(--ink)">{{ doneTotal }}/{{ liveCount }}</span>
          </div>
        </ClientOnly>
      </div>
    </section>

    <div class="mx-auto grid max-w-(--ui-container) gap-8 px-4 py-8 sm:px-6 sm:py-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:px-8">
      <!-- Every course, in order -->
      <ol class="timeline min-w-0">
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
              <CourseCover
                :kind="s.slug"
                class="hidden h-24 w-36 shrink-0 sm:block"
              />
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

      <!-- Beside the list: what the training gives you, your place, one promo unit -->
      <aside class="space-y-4 lg:sticky lg:top-[calc(var(--ui-header-height)+1.5rem)] lg:self-start">
        <div class="overflow-hidden rounded-3xl border border-(--line) bg-(--card) shadow-(--soft)">
          <div class="bg-linear-to-br from-(--signal) to-(--navy) p-5 text-white">
            <p class="text-xs font-bold text-white/75">
              {{ t('curriculumPage.side.eyebrow') }}
            </p>
            <p class="mt-1 text-xl font-extrabold leading-snug">
              {{ t('curriculumPage.side.title') }}
            </p>
            <ClientOnly>
              <div
                v-if="isSignedIn"
                class="mt-4 flex items-center gap-3"
              >
                <span class="h-2.5 flex-1 overflow-hidden rounded-full bg-white/25">
                  <span
                    class="block h-full rounded-full bg-white transition-[width] duration-700"
                    :style="{ width: `${pct}%` }"
                  />
                </span>
                <span class="text-sm font-bold tabular-nums">{{ doneTotal }}/{{ liveCount }}</span>
              </div>
            </ClientOnly>
          </div>
          <ul class="space-y-3 p-5">
            <li
              v-for="g in gets"
              :key="g.key"
              class="flex items-center gap-3 text-sm font-semibold text-(--ink)"
            >
              <UIcon
                :name="g.icon"
                class="size-5 shrink-0 text-(--signal)"
              />{{ t(`curriculumPage.side.${g.key}`) }}
            </li>
          </ul>
          <div class="flex flex-col gap-2 border-t border-(--line) p-5">
            <UButton
              v-if="nextUp"
              :to="localePath(nextUp.path!)"
              block
              icon="i-lucide-play"
            >
              <ClientOnly>
                {{ started ? t('curriculumPage.continue') : t('curriculumPage.hero.first') }}
                <template #fallback>
                  {{ t('curriculumPage.hero.first') }}
                </template>
              </ClientOnly>
            </UButton>
            <ClientOnly>
              <UButton
                v-if="!isSignedIn"
                :to="localePath('/sign-up')"
                block
                color="neutral"
                variant="outline"
                icon="i-lucide-user-plus"
              >
                {{ t('curriculumPage.start.account') }}
              </UButton>
            </ClientOnly>
            <NuxtLink
              :to="localePath('/pro')"
              class="mt-1 flex items-center justify-center gap-1.5 text-sm font-semibold text-(--ink2) hover:text-(--signal)"
            >
              <UIcon
                name="i-lucide-sparkles"
                class="size-4"
              />{{ t('curriculumPage.side.proTitle') }}
            </NuxtLink>
          </div>
        </div>
        <div class="flex justify-center">
          <PromoSlot unit="square300x250" />
        </div>
      </aside>
    </div>
  </div>
</template>

<style scoped>
.course summary::-webkit-details-marker { display: none; }
.course { transition: border-color .2s; }
.course:hover, .course[open] { border-color: var(--tone); }
.player { box-shadow: 0 30px 60px -30px rgb(0 40 100 / .45), 0 0 0 1px var(--line); }
.scrub { width: 8%; animation: scrub 6s linear infinite; }
.thumb { animation: pop .5s cubic-bezier(.2, .8, .2, 1) both; }
.float { animation: bob 5s ease-in-out infinite; }
.float + .float { animation-delay: -2.5s; }
@keyframes scrub { to { width: 100%; } }
@keyframes pop { from { opacity: 0; transform: translateY(8px) scale(.8); } }
@keyframes bob { 50% { transform: translateY(-6px); } }
@media (prefers-reduced-motion: reduce) { .scrub, .thumb, .float { animation: none; } }
.hero { background-image: radial-gradient(60rem 20rem at 85% 0%, color-mix(in srgb, var(--signal) 10%, transparent), transparent); }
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
