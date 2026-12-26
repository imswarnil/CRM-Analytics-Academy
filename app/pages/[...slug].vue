<script setup lang="ts">
import { PLAN } from '~/data/curriculum'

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

// Content lives under content/en/…; map the route to the content path.
const { t } = useI18n()
const contentPath = computed(() => routeToContentPath(route.path))

const { normalise } = useProgress()
const lessonKey = computed(() => normalise(route.path))

const { data: page } = await useAsyncData(`page-${route.path}`, () => queryCollection('docs').path(contentPath.value).first())
if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

// Authors (content/people) and third-party credits, for the video credit and JSON-LD.
const { videoCredit, authorLd, citationLd } = await useLessonCredits({ page })

// Where this page sits in the training plan (app/data/curriculum.ts):
// /training/<section> is a section overview, /training/<section>/<lesson> a
// lesson. Part, section, kind, previous and next all come from the plan.
const segments = normalise(route.path).split('/').filter(Boolean)
const sectionSlug = segments[1] ?? ''
const lessonSlug = segments[2] ?? ''
const isOverview = !lessonSlug
const part = PLAN.find(p => p.sections.some(sec => sec.slug === sectionSlug))
const section = part?.sections.find(sec => sec.slug === sectionSlug)
const sectionPath = `${COURSE_BASE}/${sectionSlug}`
const lessonNumber = section ? section.lessons.findIndex(l => l.slug === lessonSlug) + 1 : 0
const partLabel = part ? `Part ${part.letter}` : ''

interface Step {
  path: string
  title: string
}
// Every lesson in teaching order. A lesson's previous and next are its
// neighbours here; an overview sits between the section before it and its own
// first lesson. These are the links the prerenderer follows to reach every page.
const ordered: Step[] = PLAN.flatMap(p => p.sections.flatMap(sec =>
  sec.lessons.map(l => ({ path: `${COURSE_BASE}/${sec.slug}/${l.slug}`, title: l.title }))))
const position = ordered.findIndex(l => l.path === `${sectionPath}/${isOverview ? section?.lessons[0]?.slug : lessonSlug}`)
const previousStep: Step | null = position > 0 ? ordered[position - 1]! : null
const nextStep: Step | null = isOverview
  ? (position >= 0 ? ordered[position]! : null)
  : (position >= 0 ? ordered[position + 1] ?? null : null)

const title = page.value.seo?.title || page.value.title
const video = page.value.video
const kind: 'video' | 'article' = video?.id ? 'video' : 'article'
// The generator stamps every not-yet-recorded video lesson with this placeholder
// id. Until a real recording replaces it, show a poster — never a random clip.
const PLACEHOLDER_VIDEO = 'ZSy0Fc4iHKM'
const hasRealVideo = computed(() => Boolean(video?.id && video.id !== PLACEHOLDER_VIDEO))
const isMembers = Boolean(page.value.members)
// Lessons carry a title only until their text is written: say where the
// lesson sits, so a search result is not left with an empty description.
const description = page.value.seo?.description || page.value.description
  || (section && part
    ? `${page.value.title}: ${kind === 'video' ? 'a video lesson' : 'an article'} in ${section.title}, ${partLabel} (${part.title}) of the ${SITE.name} training.`
    : undefined)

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

// The body without its leading `# H1`: the header already prints the title,
// and a page has one <h1>. Most lessons have no body yet — then nothing is
// rendered where it would go.
const renderedPage = computed(() => {
  const p = page.value
  if (!p?.body?.value) return p
  const body = p.body.value[0]?.[0] === 'h1' ? p.body.value.slice(1) : p.body.value
  // A long lesson carries up to two in-article units between its blocks.
  return { ...p, body: { ...p.body, value: withInArticlePromos(body) } }
})
const hasBody = computed(() => Boolean(renderedPage.value?.body?.value?.length))

const headline = part && section ? `${partLabel} · ${isOverview ? part.title : section.title}` : SITE.name

defineOgImage('Docs', { title, description, headline })

const crumbLabel = (seg: string) => (seg === sectionSlug ? section?.title : undefined)
  ?? (seg === COURSE_BASE.slice(1) ? t('curriculumPage.crumb') : undefined)
  ?? seg.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())

// Structured data: the lesson as a learning article + a breadcrumb trail.
const tCrumb = t
const crumbs = computed(() => {
  const segments = route.path.split('/').filter(Boolean)
  const items = segments.map((seg, i) => ({
    '@type': 'ListItem',
    'position': i + 2,
    'name': i === segments.length - 1 ? (page.value?.title || crumbLabel(seg)) : crumbLabel(seg),
    'item': `${SITE.url}${localePath(`/${segments.slice(0, i + 1).join('/')}`)}`
  }))
  return [{ '@type': 'ListItem', 'position': 1, 'name': tCrumb('nav.home'), 'item': `${SITE.url}${localePath('/') === '/' ? '' : localePath('/')}` }, ...items]
})

const lessonMeta = useLessonMeta().of(route.path)
// A member-only video is not free to watch; everything else is.
const paywall = { isAccessibleForFree: !isMembers }

const articleId = `${SITE.url}${normalise(route.path)}#article`

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const jsonLd: any[] = [
  {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': articleId,
    'headline': title,
    'description': description,
    'inLanguage': 'en-US',
    'mainEntityOfPage': SITE.url + route.path,
    'author': authorLd.value,
    ...citationLd.value,
    'publisher': { '@id': ORG_ID },
    'isPartOf': { '@type': 'Course', 'name': SITE.name, 'url': SITE.url },
    'timeRequired': `PT${lessonMeta.minutes}M`,
    ...paywall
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
  'inLanguage': 'en-US',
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
    'inLanguage': 'en-US',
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
if (hasRealVideo.value && video) {
  jsonLd.push({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    'name': title,
    'description': description,
    'thumbnailUrl': [`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`],
    'uploadDate': '2021-04-01',
    'contentUrl': `https://www.youtube.com/watch?v=${video.id}`,
    'embedUrl': `https://www.youtube.com/embed/${video.id}`,
    ...paywall,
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

// The details strip under the title: kind, length, place in the section.
const minutesLabel = kind === 'video' ? `${lessonMeta.minutes} min` : `${lessonMeta.minutes} min read`

// The part's colour, the same one the /training list gives it.
const tone = `var(--${part?.tone ?? 'signal'})`
const { isSaved, setSaved, isDone, admin } = useProgress()
const { isSignedIn } = useAuth()
const mobileContents = useState('bp-contents-mobile', () => false)

const saved = computed(() => isSaved(route.path))
async function toggleSaved() {
  if (!isSignedIn.value) {
    await navigateTo({ path: localePath('/sign-in'), query: { redirect: useRouter().currentRoute.value.fullPath } })
    return
  }
  await setSaved(route.path, !saved.value)
}

// A section overview is an index of its lessons.
const { of: metaOf } = useLessonMeta()
const sectionLessons = (section?.lessons ?? []).map((l, i) => {
  const path = `${sectionPath}/${l.slug}`
  return { n: String(i + 1).padStart(2, '0'), title: l.title, kind: l.kind, path, members: Boolean(metaOf(path).members), minutes: metaOf(path).minutes }
})
const sectionMinutes = sectionLessons.reduce((n, l) => n + l.minutes, 0)
</script>

<template>
  <article
    v-if="page"
    class="min-w-0"
    :style="{ '--tone': tone }"
  >
    <!-- A video lesson opens with the video, edge to edge under the navbar. -->
    <header class="border-b border-(--line) bg-(--card)">
      <YoutubeEmbed
        v-if="hasRealVideo && video"
        :id="video.id"
        :start="video.start"
        :end="video.end"
        :title="page.title"
        :author="videoCredit?.author"
        :author-url="videoCredit?.authorUrl ?? undefined"
        :credit-title="videoCredit?.title ?? undefined"
        autoplay
        flush
      />
      <!-- A planned video that has not been recorded yet: a poster, not a clip. -->
      <div
        v-else-if="video?.id"
        class="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-(--navy) px-6 text-center text-white"
      >
        <UIcon
          name="i-lucide-clapperboard"
          class="size-9 opacity-80"
        />
        <p class="text-xs font-bold uppercase tracking-[0.14em] text-white/90">
          Video coming soon
        </p>
        <p class="max-w-md text-sm leading-relaxed text-white/70">
          The walkthrough for this lesson is being recorded. The written steps are below.
        </p>
      </div>

      <div class="mx-auto max-w-[58rem] px-4 pb-6 pt-5 sm:px-8">
        <!-- Member-only lesson: say so, and where the plans are. -->
        <aside
          v-if="isMembers && video?.id"
          class="mb-5 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-xl border border-(--line) bg-(--ice) px-4 py-3"
          aria-label="Member-only lesson"
        >
          <UIcon
            name="i-lucide-lock-keyhole"
            class="hidden size-5 flex-none text-(--signal) sm:block"
          />
          <p class="min-w-[14rem] flex-1 text-sm font-medium leading-snug text-(--ink)">
            This lesson is for members: one plan for you, or seats for your team or college.
          </p>
          <UButton
            :to="localePath('/pro')"
            icon="i-lucide-tag"
            label="See plans"
            class="flex-none"
          />
        </aside>

        <div class="flex items-start gap-3">
          <!-- Part · section · lesson: where this page sits, as links. -->
          <p class="min-w-0 flex-1 text-[13px] font-semibold leading-relaxed text-(--ink2)">
            <template v-if="part && section">
              <NuxtLink
                :to="localePath(COURSE_BASE)"
                class="font-bold text-(--tone) hover:underline"
              >{{ partLabel }}</NuxtLink>
              <span aria-hidden="true"> · </span>
              <template v-if="isOverview">
                {{ part.title }}<span aria-hidden="true"> · </span>Section {{ section.n }}
              </template>
              <template v-else>
                <NuxtLink
                  :to="localePath(sectionPath)"
                  class="hover:text-(--signal)"
                >{{ section.title }}</NuxtLink>
                <span aria-hidden="true"> · </span>{{ t('lesson.number', { n: lessonNumber }) }}
              </template>
            </template>
            <NuxtLink
              v-else
              :to="localePath(COURSE_BASE)"
              class="hover:text-(--signal)"
            >{{ t('curriculumPage.crumb') }}</NuxtLink>
          </p>
          <UButton
            class="-mt-1 flex-none lg:hidden"
            icon="i-lucide-list"
            color="neutral"
            variant="outline"
            size="xs"
            :label="t('lesson.contents')"
            @click="mobileContents = true"
          />
        </div>

        <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2">
          <h1 class="min-w-0 text-[1.75rem] font-extrabold leading-[1.15] tracking-[-0.02em] text-(--ink) sm:text-[2rem]">
            {{ page.title }}
          </h1>
          <span
            v-if="isMembers"
            class="inline-flex flex-none items-center gap-1 rounded-full bg-(--ice) px-2.5 py-1 text-xs font-bold text-(--signal)"
          ><UIcon
            name="i-lucide-lock-keyhole"
            class="size-3.5"
          />Members</span>
        </div>

        <p
          v-if="page.description && !isOverview"
          class="mt-3 max-w-2xl text-base leading-relaxed text-(--ink2)"
        >
          {{ page.description }}
        </p>

        <!-- Lesson details: kind, length, place, access. -->
        <ul class="mt-4 flex min-h-8 flex-wrap items-center gap-2 text-[13px] font-semibold text-(--ink2)">
          <template v-if="isOverview">
            <li class="detail">
              <UIcon
                name="i-lucide-list"
                class="size-4 text-(--tone)"
              />{{ sectionLessons.length }} lessons
            </li>
            <li class="detail">
              <UIcon
                name="i-lucide-clock"
                class="size-4 text-(--tone)"
              />{{ sectionMinutes }} min
            </li>
          </template>
          <template v-else>
            <li class="detail">
              <UIcon
                :name="kind === 'video' ? 'i-lucide-circle-play' : 'i-lucide-file-text'"
                class="size-4 text-(--tone)"
              />{{ kind === 'video' ? 'Video' : 'Article' }}
            </li>
            <li class="detail">
              <UIcon
                name="i-lucide-clock"
                class="size-4 text-(--tone)"
              />{{ minutesLabel }}
            </li>
            <li
              v-if="section && lessonNumber"
              class="detail"
            >
              <UIcon
                name="i-lucide-list-ordered"
                class="size-4 text-(--tone)"
              />Lesson {{ lessonNumber }} of {{ section.lessons.length }}
            </li>
            <li class="detail">
              <UIcon
                :name="isMembers ? 'i-lucide-lock-keyhole' : 'i-lucide-gift'"
                class="size-4 text-(--tone)"
              />{{ isMembers ? 'Members' : 'Free' }}
            </li>
            <ClientOnly>
              <li
                v-if="isDone(route.path)"
                class="detail text-(--leaf)"
              >
                <UIcon
                  name="i-lucide-circle-check-big"
                  class="size-4"
                />Completed
              </li>
            </ClientOnly>
            <li class="ms-auto">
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
            </li>
          </template>
        </ul>
      </div>
    </header>

    <div class="mx-auto flex w-full max-w-[58rem] flex-col gap-8 px-4 py-8 sm:px-8">
      <!-- A section overview: its lessons, as an index. -->
      <ol
        v-if="isOverview && sectionLessons.length"
        class="divide-y divide-(--line) overflow-hidden rounded-xl border border-(--line) bg-(--card)"
      >
        <li
          v-for="l in sectionLessons"
          :key="l.path"
        >
          <NuxtLink
            :to="localePath(l.path)"
            class="group flex items-center gap-3 px-4 py-3 text-[0.9375rem] font-semibold text-(--ink) hover:bg-(--ice)/60"
          >
            <span class="w-6 flex-none text-xs font-bold tabular-nums text-(--ink2)">{{ l.n }}</span>
            <UIcon
              :name="isDone(l.path) ? 'i-lucide-check' : l.kind === 'video' ? 'i-lucide-play' : 'i-lucide-file-text'"
              class="size-4 flex-none"
              :class="isDone(l.path) ? 'text-(--signal)' : 'text-(--ink2)'"
            />
            <span class="min-w-0 flex-1 truncate group-hover:text-(--signal)">{{ l.title }}</span>
            <span
              v-if="l.members"
              class="inline-flex flex-none items-center gap-1 rounded-full bg-(--ice) px-2 py-0.5 text-xs font-bold text-(--signal)"
            ><UIcon
              name="i-lucide-lock-keyhole"
              class="size-3"
            />Members</span>
            <span class="hidden flex-none text-xs font-semibold tabular-nums text-(--ink2) sm:inline">{{ l.kind === 'video' ? 'Video' : 'Article' }} · {{ l.minutes }} min</span>
            <UIcon
              name="i-lucide-chevron-right"
              class="size-4 flex-none text-(--ink2)"
            />
          </NuxtLink>
        </li>
      </ol>

      <!-- The recording script, for the admin only. -->
      <ClientOnly v-if="page.walkthrough?.shots?.length">
        <LessonWalkthrough
          v-if="admin"
          :shots="page.walkthrough.shots"
          :org="page.walkthrough.org"
          :has-video="Boolean(video?.id)"
          director
        />
      </ClientOnly>

      <div
        v-if="hasBody"
        class="bp-prose min-w-0"
      >
        <ContentRenderer :value="renderedPage!" />
      </div>
      <p
        v-else-if="!isOverview && kind === 'article'"
        class="text-sm font-medium text-(--ink2)"
      >
        This article is being written.
      </p>

      <CourseLessonComplete
        :previous="previousStep"
        :next="nextStep"
        :completable="!isOverview"
      />

      <!-- One discussion per lesson, keyed by its path. -->
      <CourseLessonComments
        v-if="!isOverview"
        :lesson-path="lessonKey"
      />

      <!-- Only beside real content: never on a lesson that is still a title. -->
      <PromoSlot
        v-if="hasBody || video?.id"
        :key="`lesson-${route.path}`"
        unit="responsiveLeaderboard"
      />
    </div>
  </article>
</template>

<style scoped>
.detail {
  display: inline-flex;
  align-items: center;
  gap: .375rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper);
  padding: .25rem .625rem;
  white-space: nowrap;
}
</style>
