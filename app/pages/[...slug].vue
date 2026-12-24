<script setup lang="ts">
import { ROADMAP } from '~/data/roadmap'
import type { ContentNavigationItem } from '@nuxt/content'
import { findPageHeadline } from '@nuxt/content/utils'

definePageMeta({
  layout: 'docs'
})

const route = useRoute()
// Every real lesson is prerendered. When this page renders on the Worker it is
// for a URL that has no file — a typo or a bot probing /wp-login.php — and the
// Worker has no content database, so answer 404 before any query (each failed
// query logged hundreds of lines to Workers Logs).
if (import.meta.server && !import.meta.prerender && !import.meta.dev) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}
const localePath = useLocalePath()
const navigation = inject<Ref<ContentNavigationItem[]>>('navigation')

// Content lives under content/<locale>/…; map the route to the content path.
const { t, locale, locales } = useI18n()
const localeCodes = locales.value.map(l => l.code)
const contentPath = computed(() => routeToContentPath(route.path, localeCodes))

// The same path under the default locale, used whenever this one is untranslated.
const englishPath = computed(() =>
  contentPath.value.replace(new RegExp(`^/(${localeCodes.join('|')})(?=/|$)`), `/${DEFAULT_LOCALE}`)
)

// The video is declared on the English lesson (translations are generated and
// may not carry the field), so a translated page borrows English's YouTube id.
const { data: englishVideo } = await useAsyncData(`video-${englishPath.value}`, async () => {
  if (contentPath.value === englishPath.value) return null
  const doc = await queryCollection('docs').path(englishPath.value).select('video').first().catch(() => null)
  return doc?.video ?? null
})

const { normalise } = useProgress()
const lessonKey = computed(() => normalise(route.path))

// True when this locale has no translation and the English page is shown.
// Such a copy is not its own document: it points its canonical at English and
// stays out of the index, rather than claiming to be a German page.
const servedEnglish = useState(`served-en-${route.path}`, () => false)

const { data: page } = await useAsyncData(`page-${route.path}`, () => queryCollection('docs').path(contentPath.value).first())
if (!page.value) {
  // Some newer modules only have English content so far. Rather than 404 a
  // reader whose locale (or the language switcher) points at a path that was
  // never translated, fall back to serving the English version of the page.
  if (englishPath.value !== contentPath.value) {
    // On the Worker (no content database) this throws; that is a missing
    // page, not a server error.
    page.value = await queryCollection('docs').path(englishPath.value).first().catch(() => null)
    servedEnglish.value = Boolean(page.value)
  }
  if (!page.value) {
    throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
  }
}

// Authors (content/people) and third-party credits, read from the English
// lesson like the video — see useLessonCredits.
const { authors: lessonAuthors, credits: lessonCredits, videoCredit, authorLd, citationLd } = await useLessonCredits({
  page,
  contentPath: contentPath.value,
  englishPath: englishPath.value
})

const { data: surroundRaw } = await useAsyncData(`${route.path}-surround`, async () => {
  const own = await queryCollectionItemSurroundings('docs', contentPath.value, {
    fields: ['description']
  })
  if (own?.some(Boolean)) return own

  // An untranslated locale has no surroundings of its own, which cost more than
  // the missing prev/next buttons: the prerenderer walks the curriculum through
  // this chain, so without it only the first module of that locale ever gets
  // built. Borrow the English chain and point it at this locale's URLs.
  if (englishPath.value === contentPath.value) return own
  return queryCollectionItemSurroundings('docs', englishPath.value, {
    fields: ['description']
  })
})

// Surroundings come back with *content* paths (/en/foundations/…), and rendering
// them directly produced a second, self-canonical copy of every English page at
// /en/… — real duplicate content, since the default locale is unprefixed. Map
// them to route paths the same way the navigation tree is mapped.
const surround = computed(() =>
  (surroundRaw.value ?? []).map(item =>
    item ? { ...item, path: localePath(contentToRoutePath(item.path)) } : item
  )
)

const title = page.value.seo?.title || page.value.title
const description = page.value.seo?.description || page.value.description

// Search results cut a description near 160 characters, mid-word. Trim it at
// a word boundary instead; the full text stays on the page and in JSON-LD.
function metaDescription(text?: string, max = 158) {
  if (!text || text.length <= max) return text
  const cut = text.slice(0, max)
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), 100)).replace(/[\s,;:—–-]+$/, '')}…`
}

useSeoMeta({
  title,
  ogTitle: title,
  description: metaDescription(description),
  ogDescription: metaDescription(description, 200)
})

// Render a copy of the page with in-article ads auto-injected between sections.
const renderedPage = computed(() => {
  const p = page.value
  if (!p?.body?.value) return p

  // Every lesson repeats its frontmatter title as a leading `# H1`, so the
  // page shipped two <h1> elements: the header's title and the body's copy of
  // it. That is a duplicate heading for a reader and an ambiguous document
  // outline for a crawler — one <h1> per page is the whole point of the
  // element. Dropped here rather than edited out of 49 lessons x 12 locales,
  // and only when it is genuinely the first node.
  const body = p.body.value[0]?.[0] === 'h1'
    ? p.body.value.slice(1)
    : p.body.value

  return {
    ...p,
    body: {
      ...p.body,
      value: withInArticlePromos(body)
    }
  }
})

const headline = computed(() => findPageHeadline(navigation?.value, page.value?.path))

defineOgImage('Docs', { title, description, headline: headline.value })

// Crumb labels come from the navigation tree, so a section reads as its real
// title ("SAQL", "Setup, Profiles & Security") rather than a title-cased slug.
const sectionTitles = computed(() => {
  const map: Record<string, string> = {}
  for (const n of navigation?.value ?? []) {
    const seg = String(n.path ?? '').split('/').filter(Boolean).pop()
    if (seg) map[seg] = String(n.title ?? seg)
  }
  return map
})
const crumbLabel = (seg: string) => sectionTitles.value[seg]
  ?? (seg === COURSE_BASE.slice(1) ? t('curriculumPage.crumb') : undefined)
  ?? seg.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())

// A coming-soon lesson (not a section page): its public copy is a title and a
// description (scripts/gate-content.mjs), so there is nothing to index yet.
const isDraft = computed(() => Boolean(page.value?.comingSoon) && !String(page.value?.stem ?? '').endsWith('index'))
if (isDraft.value && !servedEnglish.value) {
  useHead({ meta: [{ name: 'robots', content: 'noindex, follow' }] })
}

if (servedEnglish.value) {
  useHead({
    link: [{ rel: 'canonical', href: `${SITE.url}${contentToRoutePath(englishPath.value)}` }],
    meta: [{ name: 'robots', content: 'noindex, follow' }]
  })
}

// Structured data: the lesson as a learning article + a breadcrumb trail. The
// locale is part of the URL, not a level of the hierarchy, so it is not a crumb.
const { t: tCrumb } = useI18n()
const crumbs = computed(() => {
  const segments = route.path.split('/').filter(Boolean).filter(s => !(localeCodes as string[]).includes(s))
  const items = segments.map((seg, i) => ({
    '@type': 'ListItem',
    'position': i + 2,
    'name': i === segments.length - 1 ? (page.value?.title || crumbLabel(seg)) : crumbLabel(seg),
    'item': `${SITE.url}${localePath(`/${segments.slice(0, i + 1).join('/')}`)}`
  }))
  return [{ '@type': 'ListItem', 'position': 1, 'name': tCrumb('nav.home'), 'item': `${SITE.url}${localePath('/') === '/' ? '' : localePath('/')}` }, ...items]
})

// Visible breadcrumb trail (locale segment stripped; last crumb = page title).
const breadcrumbItems = computed(() => {
  const segments = route.path.split('/').filter(Boolean).filter(s => !(localeCodes as string[]).includes(s))
  const items = segments.map((seg, i) => ({
    label: crumbLabel(seg),
    to: localePath(`/${segments.slice(0, i + 1).join('/')}`)
  }))
  const last = items[items.length - 1]
  if (last) last.label = page.value?.title || last.label
  return [{ label: tCrumb('nav.home'), icon: 'i-lucide-house', to: localePath('/') }, ...items]
})

const lessonMeta = useLessonMeta().of(route.path)
// Free lessons say so; Pro lessons use Google's paywalled-content markup,
// pointing at the locked card that stands in for the members-only part.
const paywall = page.value?.access === 'pro'
  ? { isAccessibleForFree: false, hasPart: { '@type': 'WebPageElement', 'isAccessibleForFree': false, 'cssSelector': '.pro-locked' } }
  : { isAccessibleForFree: true }

// Every lesson exists in twelve languages at twelve URLs. The English one is
// the original; the rest say they are translations of it, and it lists them —
// so search engines treat them as one work in many languages rather than as
// twelve near-duplicates.
const englishRoute = normalise(route.path)
const articleId = (code: string) => `${SITE.url}${code === DEFAULT_LOCALE ? '' : `/${code}`}${englishRoute === '/' ? '' : englishRoute}#article`
const translations = locale.value === DEFAULT_LOCALE
  ? { workTranslation: localeCodes.filter(c => c !== DEFAULT_LOCALE).map(c => ({ '@id': articleId(c), 'inLanguage': locales.value.find(l => l.code === c)?.language || c })) }
  : { translationOfWork: { '@id': articleId(DEFAULT_LOCALE) } }

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const jsonLd: any[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': articleId(locale.value),
    'headline': title,
    'description': description,
    // The locale this page was prerendered for, not a fixed 'en'.
    'inLanguage': locales.value.find(l => l.code === locale.value)?.language || locale.value,
    'mainEntityOfPage': SITE.url + route.path,
    'author': authorLd.value,
    ...citationLd.value,
    'publisher': { '@id': ORG_ID },
    'isPartOf': { '@type': 'Course', 'name': SITE.name, 'url': SITE.url },
    'timeRequired': `PT${lessonMeta.minutes}M`,
    ...translations,
    ...paywall,
    ...(page.value?.comingSoon ? { creativeWorkStatus: 'Coming soon' } : {})
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': crumbs.value
  }
]

/**
 * LearningResource, so this reads as coursework rather than as a blog post.
 * Search and answer engines use it to decide what a page TEACHES, which is the
 * question being asked when somebody types "how do I build a pipeline
 * dashboard in CRM Analytics" into an assistant rather than into a search box.
 */
jsonLd.push({
  '@context': 'https://schema.org',
  '@type': 'LearningResource',
  'name': title,
  'description': description,
  'url': SITE.url + route.path,
  'inLanguage': locales.value.find(l => l.code === locale.value)?.language || locale.value,
  'learningResourceType': page.value?.walkthrough?.shots?.length ? 'Hands-on exercise' : 'Lesson',
  'educationalLevel': 'Professional',
  'teaches': 'Salesforce CRM Analytics',
  'timeRequired': `PT${lessonMeta.minutes}M`,
  ...paywall,
  'isPartOf': { '@type': 'Course', 'name': SITE.name, 'url': SITE.url }
})

/**
 * HowTo, built from the walkthrough script.
 *
 * This is the most valuable structured data on the site and it costs nothing to
 * emit: the walkthrough already IS an ordered list of steps with a click path
 * and an explanation, which is exactly the shape schema.org's HowTo describes.
 * A build lesson can therefore answer "how do I build X" directly, with its
 * steps, rather than being summarised second-hand.
 */
const shots = page.value?.walkthrough?.shots
if (shots?.length) {
  jsonLd.push({
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': title,
    'description': description,
    'inLanguage': locales.value.find(l => l.code === locale.value)?.language || locale.value,
    'totalTime': `PT${Math.max(1, Math.round(shots.reduce((n, sh) => n + (sh.seconds ?? 0), 0) / 60))}M`,
    ...(page.value?.walkthrough?.org
      ? { supply: [{ '@type': 'HowToSupply', 'name': page.value.walkthrough.org }] }
      : {}),
    'tool': [{ '@type': 'HowToTool', 'name': 'Salesforce CRM Analytics' }],
    'step': shots.map((sh, i) => ({
      '@type': 'HowToStep',
      'position': i + 1,
      'name': sh.shot,
      'text': sh.say,
      ...(sh.screen ? { tool: [{ '@type': 'HowToTool', 'name': sh.screen }] } : {}),
      'url': `${SITE.url}${route.path}#step-${i + 1}`
    }))
  })
}

// VideoObject for the lesson video (helps this lesson surface as a video result).
const video = page.value?.video ?? englishVideo.value
if (video?.id) {
  jsonLd.push({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    'name': title,
    'description': description,
    'thumbnailUrl': [`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`],
    'uploadDate': '2021-04-01',
    'contentUrl': `https://www.youtube.com/watch?v=${video.id}`,
    'embedUrl': `https://www.youtube.com/embed/${video.id}`,
    ...(videoCredit.value
      ? { author: { '@type': 'Person', 'name': videoCredit.value.author, ...(videoCredit.value.authorUrl ? { url: videoCredit.value.authorUrl } : {}) } }
      : {}),
    ...(video.start != null && video.end != null
      ? {
          hasPart: {
            '@type': 'Clip',
            'name': title,
            'startOffset': video.start,
            'endOffset': video.end,
            'url': `https://www.youtube.com/watch?v=${video.id}&t=${video.start}s`
          }
        }
      : {})
  })
}

useJsonLd(jsonLd)

// Player chrome: position in the course, prev / next, completion.
const { current, previous, next, position, total: courseTotal } = useCourse()
// The course this lesson belongs to: its icon and colour, the same ones the
// /training list gives it.
const LESSON_TONES = ['var(--signal)', 'var(--violet)', 'var(--teal)', 'var(--pink)', 'var(--sky)', 'var(--leaf)', 'var(--sun)']
const courseIndex = computed(() => Math.max(0, current.value?.moduleIndex ?? 0))
const courseIcon = computed(() => ROADMAP[courseIndex.value]?.icon ?? 'i-lucide-circle-play')
const courseTone = computed(() => LESSON_TONES[courseIndex.value % LESSON_TONES.length])
const coursePct = computed(() => position.value && courseTotal.value ? Math.round((position.value / courseTotal.value) * 100) : 0)
const { isDone, setDone, isSaved, setSaved } = useProgress()
const { isSignedIn } = useAuth()
const { of: metaOf } = useLessonMeta()
const meta = computed(() => metaOf(route.path))
const done = computed(() => isDone(route.path))
const mobileContents = useState('bp-contents-mobile', () => false)

const saved = computed(() => isSaved(route.path))
async function toggleSaved() {
  if (!isSignedIn.value) {
    await navigateTo({ path: localePath('/sign-in'), query: { redirect: useRouter().currentRoute.value.fullPath } })
    return
  }
  await setSaved(route.path, !saved.value)
}

async function toggleDone() {
  if (!isSignedIn.value) {
    await navigateTo({ path: localePath('/sign-in'), query: { redirect: useRouter().currentRoute.value.fullPath } })
    return
  }
  await setDone(route.path, !done.value)
}

// Pro lessons: the prerendered page is a teaser stub (scripts/gate-content.mjs).
// Members fetch the real body, quiz, walkthrough and video.
interface ProLesson {
  markdown: string
  quiz?: NonNullable<NonNullable<typeof page.value>['quiz']>
  walkthrough?: NonNullable<typeof page.value>['walkthrough']
  video?: { id: string, start?: number, end?: number }
}
const needs = computed<Access>(() => accessOf(page.value?.access))
const isProLesson = computed(() => needs.value !== 'free')
// Pro lessons (access: pro): monthly, lifetime or a team seat gets the body.
const { access: held, loaded: progressLoaded, admin } = useProgress()
const member = computed(() => canOpen(held.value, needs.value))
// Who gets the real body: the admin for a coming-soon draft, a member for Pro.
const fetchBody = computed(() => isDraft.value ? admin.value : isProLesson.value && member.value)
const { data: proLesson, status: proStatus } = useLazyAsyncData(`pro-${route.path}`, () =>
  fetchBody.value ? $fetch<ProLesson>(`/api/lesson${page.value!.path}`).catch(() => null) : Promise.resolve(null), { server: false, watch: [fetchBody] })
const unlocked = computed(() => Boolean(proLesson.value?.markdown))
const lesson = computed(() => unlocked.value
  ? { ...page.value!, quiz: proLesson.value!.quiz ?? page.value!.quiz, walkthrough: proLesson.value!.walkthrough }
  : page.value!)

const lessonVideo = computed(() => (unlocked.value ? proLesson.value?.video : null) ?? page.value?.video ?? englishVideo.value)
const hasMedia = computed(() => Boolean(lessonVideo.value?.id))

// The lesson's headings, shown under the current lesson in the course
// contents with the one being read highlighted (useLessonToc). Prerendered
// from the content TOC; on the client re-read from the page itself, since a
// Pro or draft body arrives later as MDC and has headings the stub does not.
const prose = ref<HTMLElement | null>(null)
const { links: tocLinks, track } = useLessonToc(true)
tocLinks.value = flattenToc(page.value?.body?.toc?.links)
function readHeadings() {
  const found = [...(prose.value?.querySelectorAll<HTMLElement>('h2[id], h3[id]') ?? [])]
    .map(h => ({ id: h.id, text: h.textContent?.trim() ?? '', depth: h.tagName === 'H3' ? 3 : 2 }))
  if (found.length) tocLinks.value = found
}
onMounted(() => {
  readHeadings()
  track()
})
watch(unlocked, (open) => {
  if (open) setTimeout(readHeadings, 300)
})
onBeforeUnmount(() => {
  tocLinks.value = []
})
</script>

<template>
  <article
    v-if="page"
    class="min-w-0"
  >
    <!-- Lesson header: crumbs, the course's icon, title, facts as chips -->
    <header
      class="lesson-head border-b border-(--line) bg-(--card)"
      :style="{ '--tone': courseTone }"
    >
      <!-- Same column as the lesson body below, so the title lines up with the
           text whether the course contents are open or collapsed. -->
      <div class="relative mx-auto max-w-[68rem] px-4 pb-8 pt-6 sm:px-8">
        <div class="relative flex items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            class="min-w-0 flex-1"
          >
            <ol class="flex min-w-0 flex-wrap items-center gap-x-2 text-sm text-(--ink2)">
              <li
                v-for="(c, i) in breadcrumbItems.slice(0, -1)"
                :key="c.to"
                class="flex min-w-0 max-w-full items-center gap-2"
              >
                <span v-if="i">/</span>
                <NuxtLink
                  :to="c.to"
                  class="truncate hover:text-(--signal)"
                >{{ c.label }}</NuxtLink>
              </li>
            </ol>
          </nav>
          <UButton
            class="shrink-0 lg:hidden"
            icon="i-lucide-list"
            color="neutral"
            variant="outline"
            size="sm"
            :label="t('lesson.contents')"
            @click="mobileContents = true"
          />
        </div>

        <div class="relative mt-6 flex items-start gap-4">
          <span class="tone-fill hidden size-14 shrink-0 items-center justify-center rounded-2xl sm:flex">
            <UIcon
              :name="courseIcon"
              class="size-7"
            />
          </span>
          <div class="min-w-0 flex-1">
            <p class="text-xs font-bold text-(--tone)">
              <template v-if="page.comingSoon">
                {{ t('course.comingSoon') }} — {{ page.navigation && typeof page.navigation === 'object' ? page.navigation.title : headline }}
              </template>
              <template v-else>
                {{ t('curriculumPage.course', { n: (current?.moduleIndex ?? 0) + 1 }) }} · {{ current && current.indexInModule > 0 ? t('lesson.number', { n: current.indexInModule }) : t('lesson.overview') }}
              </template>
            </p>
            <h1 class="mt-1.5 max-w-3xl text-3xl font-extrabold leading-[1.12] tracking-[-0.02em] text-(--ink) sm:text-4xl">
              {{ page.title }}
            </h1>
            <p
              v-if="page.description"
              class="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-(--ink2)"
            >
              {{ page.description }}
            </p>
            <div class="lesson-facts mt-5 flex flex-wrap items-center gap-2 text-sm text-(--ink2)">
              <span
                v-if="!page.comingSoon"
                class="flex items-center gap-1.5 font-semibold"
                :class="isProLesson ? 'text-(--ink)' : 'text-success'"
              ><UIcon
                :name="isProLesson ? (unlocked ? 'i-lucide-lock-keyhole-open' : 'i-lucide-lock-keyhole') : 'i-lucide-gift'"
                class="size-4"
              />{{ isProLesson ? t('pro.tag') : t('pro.freeLesson') }}</span>
              <UTooltip
                v-if="position && !page.comingSoon"
                :text="t('lesson.positionTip')"
              >
                <span class="flex items-center gap-1.5">
                  <UIcon
                    name="i-lucide-map-pin"
                    class="size-4"
                  />{{ position }} / {{ courseTotal }}
                </span>
              </UTooltip>
              <UTooltip :text="meta.type === 'video' ? t('lesson.videoTip') : t('lesson.readTip')">
                <span class="flex items-center gap-1.5">
                  <UIcon
                    :name="meta.type === 'video' ? 'i-lucide-circle-play' : 'i-lucide-clock'"
                    class="size-4"
                  />{{ meta.minutes }} min
                </span>
              </UTooltip>
              <UTooltip
                v-if="lesson.quiz?.length"
                :text="t('lesson.quizTip')"
              >
                <span class="flex items-center gap-1.5">
                  <UIcon
                    name="i-lucide-list-checks"
                    class="size-4"
                  />{{ lesson.quiz.length }}
                </span>
              </UTooltip>
              <ClientOnly>
                <UButton
                  :icon="saved ? 'i-lucide-bookmark-check' : 'i-lucide-bookmark'"
                  size="xs"
                  :color="saved ? 'primary' : 'neutral'"
                  variant="ghost"
                  @click="toggleSaved"
                >
                  {{ saved ? t('lesson.saved') : t('lesson.save') }}
                </UButton>
              </ClientOnly>
              <UButton
                v-for="(link, index) in page.links"
                :key="index"
                v-bind="link"
                size="xs"
                color="neutral"
                variant="outline"
              />
              <PageHeaderLinks />
            </div>
          </div>
        </div>
      </div>
    </header>

    <div class="mx-auto max-w-[68rem] px-4 py-8 sm:px-8">
      <!-- The media, framed as a figure -->
      <div
        v-if="hasMedia"
        class="mb-6 overflow-hidden rounded-3xl border border-(--line) bg-black shadow-(--soft)"
      >
        <YoutubeEmbed
          v-if="lessonVideo?.id"
          :id="lessonVideo.id"
          :start="lessonVideo.start"
          :end="lessonVideo.end"
          :title="page.title"
          :author="videoCredit?.author"
          :author-url="videoCredit?.authorUrl ?? undefined"
          :credit-title="videoCredit?.title ?? undefined"
          :ids="(lessonVideo as { ids?: Record<string, string> }).ids"
        />
      </div>

      <!-- Where this lesson sits in the whole training -->
      <div
        v-if="position && !page.comingSoon"
        class="mb-6 flex items-center gap-3 text-xs font-semibold text-(--ink2)"
      >
        <span class="tabular-nums">{{ position }} / {{ courseTotal }}</span>
        <span class="h-1.5 flex-1 overflow-hidden rounded-full bg-(--paper2)">
          <span
            class="block h-full rounded-full"
            :style="{ width: `${coursePct}%`, background: courseTone }"
          />
        </span>
      </div>

      <!-- Prev / mark complete / next -->
      <div
        v-if="!page.comingSoon"
        class="mb-8 grid items-stretch overflow-hidden rounded-2xl border border-(--line) bg-(--card)"
        style="grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr)"
      >
        <NuxtLink
          v-if="previous"
          :to="localePath(previous.path)"
          class="group flex min-w-0 items-center gap-2 px-3 py-2.5 hover:bg-(--ice)"
        >
          <UIcon
            name="i-lucide-arrow-left"
            class="size-4 flex-none transition-transform group-hover:-translate-x-0.5"
          />
          <span class="min-w-0">
            <span class="block text-[11px] font-medium text-(--ink2)">{{ t('lesson.previous') }}</span>
            <span class="block truncate text-sm font-semibold">{{ previous.title }}</span>
          </span>
        </NuxtLink>
        <span v-else />
        <ClientOnly>
          <button
            type="button"
            class="flex items-center gap-2 border-x border-(--line) px-4 text-xs font-bold transition-colors"
            :class="done ? 'bg-(--leaf) text-white' : 'text-(--signal) hover:bg-(--ice)'"
            @click="toggleDone"
          >
            <UIcon
              :name="done ? 'i-lucide-check-check' : 'i-lucide-check'"
              class="size-4"
            />
            <span class="hidden sm:inline">{{ done ? t('course.completed') : t('course.markComplete') }}</span>
          </button>
          <template #fallback>
            <span class="border-x border-(--line) px-4" />
          </template>
        </ClientOnly>
        <NuxtLink
          v-if="next"
          :to="localePath(next.path)"
          class="group flex min-w-0 items-center justify-end gap-2 px-3 py-2.5 text-end hover:bg-(--ice)"
        >
          <span class="min-w-0">
            <span class="block text-[11px] font-medium text-(--ink2)">{{ t('lesson.next') }}</span>
            <span class="block truncate text-sm font-semibold">{{ next.title }}</span>
          </span>
          <UIcon
            name="i-lucide-arrow-right"
            class="size-4 flex-none transition-transform group-hover:translate-x-0.5"
          />
        </NuxtLink>
        <span v-else />
      </div>

      <!-- The admin reading a draft: what learners see instead. -->
      <p
        v-if="isDraft && unlocked"
        class="mb-6 flex items-center gap-2 rounded-lg border border-(--signal) bg-(--ice) px-4 py-3 text-sm text-(--ink)"
      >
        <UIcon
          name="i-lucide-eye-off"
          class="size-4 shrink-0 text-(--signal)"
        />
        <span><strong>Draft — only you can see this.</strong> Learners see "Coming soon". Publish by deleting <code>comingSoon: true</code> from the English file.</span>
      </p>

      <LessonWalkthrough
        v-if="lesson.walkthrough?.shots?.length"
        :shots="lesson.walkthrough.shots"
        :org="lesson.walkthrough.org"
        :has-video="Boolean(lessonVideo?.id)"
        :director="admin"
      />

      <div
        ref="prose"
        class="bp-prose min-w-0"
      >
        <MDC
          v-if="unlocked"
          :value="proLesson!.markdown"
        />
        <CourseComingSoonCard
          v-else-if="isDraft"
          :title="page.title"
          :loading="admin && proStatus === 'pending'"
        />
        <template v-else>
          <ContentRenderer
            v-if="renderedPage"
            :value="renderedPage"
          />
          <CourseProLockedCard
            v-if="isProLesson"
            :loading="proStatus === 'pending' || (member && !progressLoaded)"
            :lesson-title="page.title"
          />
        </template>
      </div>

      <CourseQuizCard
        v-if="lesson.quiz?.length"
        :questions="lesson.quiz"
      />

      <CourseLessonAuthors
        :authors="lessonAuthors"
        class="mt-10"
      />
      <CourseLessonCredits
        :credits="lessonCredits"
        :video="videoCredit"
      />

      <CourseLessonComplete v-if="!page.comingSoon" />

      <div class="my-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-(--line) bg-(--ice) p-5">
        <p class="font-bold text-(--ink)">
          {{ t('share.lessonPrompt') }}
        </p>
        <ShareBar
          :title="page.title"
          :text="t('share.lessonText', { title: page.title })"
          compact
        />
      </div>

      <!-- One discussion per lesson across all languages: the path is
           locale-stripped, so a question asked on the Spanish page is there
           for English readers too. -->
      <CourseLessonComments :lesson-path="lessonKey" />

      <PromoSlot unit="multiplexHorizontal" />

      <UContentSurround
        :surround="surround"
        class="mt-10"
      />
    </div>
  </article>
</template>

<style scoped>
/* The lesson's facts read as chips: free or Pro, place, length, quiz. */
.lesson-facts > span,
.lesson-facts > :deep(span.flex) {
  border-radius: 999px;
  background: var(--paper);
  border: 1px solid var(--line);
  padding: .3rem .7rem;
  font-size: .8125rem;
  font-weight: 600;
}
.lesson-head {
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--tone) 7%, transparent), transparent 70%);
}
</style>
