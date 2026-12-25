<script setup lang="ts">
import { CURATED_ON, RESOURCES, type Resource } from '~/data/resources'
import { RESOURCE_TYPES, resourceType, type ResourceType } from '#shared/utils/resources'

/**
 * /resources — the best of what is already out there for learning CRM
 * Analytics: official docs, Trailhead, books, blogs and posts, YouTube
 * channels, people worth following, tools. Filter by kind, or search.
 *
 * Two sources. The curated list (app/data/resources.ts) is part of the page,
 * so it is prerendered and indexed. Resources shared by learners and approved
 * in /admin arrive in the browser from /api/resources and are merged in.
 * Anyone signed in can share one at /submit?type=resource.
 */
const localePath = useLocalePath()

const title = 'CRM Analytics resources: docs, Trailhead, books, blogs and channels'
const description = `${RESOURCES.length} hand-picked resources for learning Salesforce CRM Analytics: official documentation, Trailhead trails, books, blogs, YouTube channels and tools, plus the ones learners share.`
useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: 'The best CRM Analytics resources', description, headline: 'Resources' })
usePageSchema(() => ({
  name: title,
  description,
  type: 'CollectionPage',
  trail: [{ name: 'Resources', path: '/resources' }],
  extra: [{
    '@type': 'ItemList',
    'itemListElement': RESOURCES.map((r, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': r.title, 'url': r.url }))
  }]
}))

interface Row extends Resource {
  community?: boolean
  image?: string | null
  added: string
}
const { data: shared } = useLazyFetch<{ resources: (Resource & { id: number, image: string | null })[] }>('/api/resources', { server: false, default: () => ({ resources: [] }) })
const all = computed<Row[]>(() => {
  const seen = new Set(RESOURCES.map(r => r.url.replace(/\/+$/, '')))
  const community = (shared.value?.resources ?? [])
    .filter(r => !seen.has(r.url.replace(/\/+$/, '')))
    .map(r => ({ ...r, added: r.added ?? CURATED_ON, community: true }))
  return [...RESOURCES.map(r => ({ ...r, added: r.added ?? CURATED_ON })), ...community]
})

// The kinds ticked in the sidebar. None ticked means everything.
const picked = ref<ResourceType[]>([])
// Who added it: the Academy, learners, or both.
const source = ref<('academy' | 'learners')[]>([])
const query = ref('')
const counts = computed(() => {
  const n: Record<string, number> = {}
  for (const r of all.value) n[r.type] = (n[r.type] ?? 0) + 1
  return n
})
// Only the kinds that have something in them.
const filters = computed(() => RESOURCE_TYPES.filter(t => counts.value[t.value]))
const learnerCount = computed(() => all.value.filter(r => r.community).length)
const shown = computed(() => {
  const q = query.value.trim().toLowerCase()
  return all.value.filter(r => (!picked.value.length || picked.value.includes(r.type))
    && (!source.value.length || source.value.includes(r.community ? 'learners' : 'academy'))
    && (!q || `${r.title} ${r.by} ${r.note}`.toLowerCase().includes(q)))
})
// How the results are laid out. The timeline is newest first, by the day added.
const VIEWS = [
  { value: 'cards', label: 'Cards', icon: 'i-lucide-layout-grid' },
  { value: 'list', label: 'List', icon: 'i-lucide-list' },
  { value: 'timeline', label: 'Recent', icon: 'i-lucide-history' }
] as const
const view = ref<typeof VIEWS[number]['value']>('cards')
const day = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
const timeline = computed(() => {
  const groups = new Map<string, Row[]>()
  for (const r of [...shown.value].sort((a, b) => b.added.localeCompare(a.added))) {
    groups.set(r.added, [...(groups.get(r.added) ?? []), r])
  }
  return [...groups].map(([date, items]) => ({ date, label: day(date), items }))
})
const filtering = computed(() => picked.value.length > 0 || source.value.length > 0 || query.value.trim() !== '')
const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}
function reset() {
  picked.value = []
  source.value = []
  query.value = ''
}
</script>

<template>
  <div class="bg-(--paper)">
    <header class="border-b border-(--line) bg-(--card)">
      <div class="mx-auto flex max-w-(--ui-container) flex-wrap items-end justify-between gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <p class="eyebrow">
            Resources
          </p>
          <h1 class="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-(--ink) sm:text-4xl">
            The best CRM Analytics resources
          </h1>
          <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
            Docs, Trailhead, books, blogs, channels and people worth your time. Picked by hand, and added to by learners.
          </p>
        </div>
        <UButton
          :to="{ path: localePath('/submit'), query: { type: 'resource' } }"
          size="lg"
          icon="i-lucide-circle-plus"
        >
          Share a resource
        </UButton>
      </div>
    </header>

    <div class="mx-auto grid max-w-(--ui-container) gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[16rem_minmax(0,1fr)] lg:px-8">
      <!-- Filters: tick the kinds to show -->
      <aside>
        <div class="space-y-6 lg:sticky lg:top-[calc(var(--ui-header-height)+1.5rem)]">
          <UInput
            v-model="query"
            icon="i-lucide-search"
            placeholder="Search resources"
            aria-label="Search resources"
            class="w-full"
          />
          <fieldset>
            <legend class="eyebrow flex w-full items-center justify-between">
              Kind
              <button
                v-if="filtering"
                type="button"
                class="text-xs font-semibold normal-case tracking-normal text-(--signal) hover:underline"
                @click="reset"
              >
                Clear
              </button>
            </legend>
            <div class="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 lg:grid-cols-1">
              <label
                v-for="f in filters"
                :key="f.value"
                class="check"
              >
                <input
                  v-model="picked"
                  type="checkbox"
                  :value="f.value"
                >
                <UIcon
                  :name="f.icon"
                  class="size-4 flex-none text-(--ink2)"
                />
                <span class="min-w-0 flex-1 truncate">{{ f.label }}</span>
                <span class="text-xs tabular-nums text-(--label)">{{ counts[f.value] }}</span>
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend class="eyebrow">
              Added by
            </legend>
            <div class="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 lg:grid-cols-1">
              <label class="check">
                <input
                  v-model="source"
                  type="checkbox"
                  value="academy"
                >
                <span class="min-w-0 flex-1 truncate">Admin</span>
                <span class="text-xs tabular-nums text-(--label)">{{ all.length - learnerCount }}</span>
              </label>
              <label class="check">
                <input
                  v-model="source"
                  type="checkbox"
                  value="learners"
                >
                <span class="min-w-0 flex-1 truncate">Learners</span>
                <span class="text-xs tabular-nums text-(--label)">{{ learnerCount }}</span>
              </label>
            </div>
          </fieldset>
          <PromoSlot
            unit="square300x250"
            class="hidden lg:block"
          />
        </div>
      </aside>

      <div class="min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <p class="text-sm font-semibold text-(--ink2)">
            {{ shown.length }} of {{ all.length }} resources
          </p>
          <div
            class="flex rounded-lg border border-(--line) bg-(--card) p-0.5"
            role="group"
            aria-label="View"
          >
            <button
              v-for="v in VIEWS"
              :key="v.value"
              type="button"
              class="view"
              :class="view === v.value ? 'view--on' : ''"
              :aria-pressed="view === v.value"
              @click="view = v.value"
            >
              <UIcon
                :name="v.icon"
                class="size-4"
              />{{ v.label }}
            </button>
          </div>
        </div>

        <!-- Cards: icon, title, who made it, one line -->
        <ul
          v-if="shown.length && view === 'cards'"
          class="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
        >
          <li
            v-for="r in shown"
            :key="r.url"
          >
            <a
              :href="r.url"
              target="_blank"
              :rel="r.community ? 'noopener nofollow ugc' : 'noopener'"
              class="group flex h-full flex-col rounded-xl border border-(--line) bg-(--card) p-4 transition-colors hover:border-(--signal)"
            >
              <span class="flex items-center gap-3">
                <ResourceIcon
                  :url="r.url"
                  :type="r.type"
                />
                <span class="min-w-0 flex-1">
                  <span class="block truncate text-xs font-semibold text-(--ink2)">{{ resourceType(r.type).label }} · {{ host(r.url) }}</span>
                </span>
                <UIcon
                  name="i-lucide-arrow-up-right"
                  class="size-4 flex-none text-(--label) group-hover:text-(--signal)"
                />
              </span>
              <span class="mt-3 font-bold leading-snug text-(--ink) group-hover:text-(--signal)">{{ r.title }}</span>
              <span class="mt-1 line-clamp-2 flex-1 text-sm leading-relaxed text-(--ink2)">{{ r.note }}</span>
              <span class="mt-3 flex items-center gap-2 text-xs text-(--ink2)">
                <ResourceBy
                  :community="r.community"
                  :image="r.image"
                  :name="r.by"
                />
              </span>
            </a>
          </li>
        </ul>

        <!-- List: one line each -->
        <ul
          v-else-if="shown.length && view === 'list'"
          class="mt-4 divide-y divide-(--line) overflow-hidden rounded-xl border border-(--line) bg-(--card)"
        >
          <li
            v-for="r in shown"
            :key="r.url"
          >
            <a
              :href="r.url"
              target="_blank"
              :rel="r.community ? 'noopener nofollow ugc' : 'noopener'"
              class="group flex items-center gap-3 px-4 py-3 hover:bg-(--paper)"
            >
              <ResourceIcon
                :url="r.url"
                :type="r.type"
                small
              />
              <span class="min-w-0 flex-1">
                <span class="block truncate font-semibold text-(--ink) group-hover:text-(--signal)">{{ r.title }}</span>
                <span class="block truncate text-xs text-(--ink2)">{{ resourceType(r.type).label }} · {{ host(r.url) }}</span>
              </span>
              <span class="hidden items-center gap-2 text-xs text-(--ink2) sm:flex">
                <ResourceBy
                  :community="r.community"
                  :image="r.image"
                  :name="r.by"
                />
              </span>
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-4 flex-none text-(--label) group-hover:text-(--signal)"
              />
            </a>
          </li>
        </ul>

        <!-- Timeline: newest first, by the day it was added -->
        <ol
          v-else-if="shown.length"
          class="timeline mt-4"
        >
          <li
            v-for="g in timeline"
            :key="g.date"
            class="relative pb-6 ps-6"
          >
            <span class="dot" />
            <p class="text-xs font-bold uppercase tracking-[.08em] text-(--label)">
              {{ g.label }} · {{ g.items.length }} added
            </p>
            <ul class="mt-2 divide-y divide-(--line) overflow-hidden rounded-xl border border-(--line) bg-(--card)">
              <li
                v-for="r in g.items"
                :key="r.url"
              >
                <a
                  :href="r.url"
                  target="_blank"
                  :rel="r.community ? 'noopener nofollow ugc' : 'noopener'"
                  class="group flex items-center gap-3 px-4 py-3 hover:bg-(--paper)"
                >
                  <ResourceIcon
                    :url="r.url"
                    :type="r.type"
                    small
                  />
                  <span class="min-w-0 flex-1">
                    <span class="block truncate font-semibold text-(--ink) group-hover:text-(--signal)">{{ r.title }}</span>
                    <span class="block truncate text-xs text-(--ink2)">{{ resourceType(r.type).label }} · {{ host(r.url) }}</span>
                  </span>
                  <span class="hidden items-center gap-2 text-xs text-(--ink2) sm:flex">
                    <ResourceBy
                      :community="r.community"
                      :image="r.image"
                      :name="r.by"
                    />
                  </span>
                </a>
              </li>
            </ul>
          </li>
        </ol>
        <div
          v-else
          class="mt-4 rounded-2xl border border-dashed border-(--line) bg-(--card) p-10 text-center"
        >
          <p class="font-semibold text-(--ink)">
            Nothing matches that.
          </p>
          <UButton
            color="neutral"
            variant="outline"
            size="sm"
            class="mt-3"
            @click="reset"
          >
            Show everything
          </UButton>
        </div>

        <!-- Share one -->
        <section class="mt-10 flex flex-col gap-4 rounded-2xl border border-(--line) bg-(--card) p-6 sm:flex-row sm:items-center sm:justify-between">
          <div class="min-w-0">
            <h2 class="text-lg font-bold text-(--ink)">
              Know a good one that is missing?
            </h2>
            <p class="mt-1 text-sm leading-relaxed text-(--ink2)">
              A book, a blog, a post you bookmarked, a YouTube channel, an author or a Trailblazer to follow. Send the link; a person reads every one before it is listed.
            </p>
          </div>
          <UButton
            :to="{ path: localePath('/submit'), query: { type: 'resource' } }"
            icon="i-lucide-circle-plus"
            class="flex-none"
          >
            Share a resource
          </UButton>
        </section>

        <PromoSlot
          unit="multiplexHorizontal"
          class="mt-8"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.check {
  display: flex;
  align-items: center;
  gap: .625rem;
  min-height: 2.25rem;
  border-radius: .5rem;
  padding: .25rem .5rem;
  font-size: .875rem;
  font-weight: 600;
  color: var(--ink);
  cursor: pointer;
}
.check:hover { background: var(--card); }
.check input { width: 1rem; height: 1rem; flex: none; accent-color: var(--signal); }
.view {
  display: inline-flex;
  align-items: center;
  gap: .375rem;
  border-radius: .375rem;
  padding: .375rem .75rem;
  font-size: .8125rem;
  font-weight: 600;
  color: var(--ink2);
}
.view:hover { color: var(--ink); }
.view--on, .view--on:hover { background: var(--ice); color: var(--signal); }
.timeline > li { border-inline-start: 2px solid var(--line); }
.timeline > li:last-child { border-color: transparent; }
.dot {
  position: absolute;
  inset-inline-start: -.4375rem;
  top: .125rem;
  width: .75rem;
  height: .75rem;
  border-radius: 999px;
  border: 2px solid var(--signal);
  background: var(--card);
}
</style>
