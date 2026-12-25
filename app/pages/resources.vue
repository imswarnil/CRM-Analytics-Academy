<script setup lang="ts">
import { RESOURCES, type Resource } from '~/data/resources'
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
}
const { data: shared } = useLazyFetch<{ resources: (Resource & { id: number })[] }>('/api/resources', { server: false, default: () => ({ resources: [] }) })
const all = computed<Row[]>(() => {
  const seen = new Set(RESOURCES.map(r => r.url.replace(/\/+$/, '')))
  const community = (shared.value?.resources ?? [])
    .filter(r => !seen.has(r.url.replace(/\/+$/, '')))
    .map(r => ({ ...r, community: true }))
  return [...RESOURCES, ...community]
})

const kind = ref<ResourceType | 'all'>('all')
const query = ref('')
const counts = computed(() => {
  const n: Record<string, number> = {}
  for (const r of all.value) n[r.type] = (n[r.type] ?? 0) + 1
  return n
})
// Only the kinds that have something in them.
const filters = computed(() => RESOURCE_TYPES.filter(t => counts.value[t.value]))
const shown = computed(() => {
  const q = query.value.trim().toLowerCase()
  return all.value.filter(r => (kind.value === 'all' || r.type === kind.value)
    && (!q || `${r.title} ${r.by} ${r.note}`.toLowerCase().includes(q)))
})
const host = (url: string) => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return ''
  }
}
function reset() {
  kind.value = 'all'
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

    <div class="mx-auto max-w-(--ui-container) px-4 py-8 sm:px-6 lg:px-8">
      <!-- Filter: a kind, and a search box -->
      <div class="flex flex-wrap items-center gap-3">
        <div
          class="flex flex-1 flex-wrap gap-2"
          role="group"
          aria-label="Filter by kind"
        >
          <button
            type="button"
            class="chip"
            :class="kind === 'all' ? 'chip--on' : ''"
            :aria-pressed="kind === 'all'"
            @click="kind = 'all'"
          >
            All <span class="tabular-nums opacity-70">{{ all.length }}</span>
          </button>
          <button
            v-for="f in filters"
            :key="f.value"
            type="button"
            class="chip"
            :class="kind === f.value ? 'chip--on' : ''"
            :aria-pressed="kind === f.value"
            @click="kind = f.value"
          >
            <UIcon
              :name="f.icon"
              class="size-4"
            />{{ f.label }} <span class="tabular-nums opacity-70">{{ counts[f.value] }}</span>
          </button>
        </div>
        <UInput
          v-model="query"
          icon="i-lucide-search"
          placeholder="Search resources"
          aria-label="Search resources"
          class="w-full sm:w-64"
        />
      </div>

      <ul
        v-if="shown.length"
        class="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        <li
          v-for="r in shown"
          :key="r.url"
        >
          <a
            :href="r.url"
            target="_blank"
            :rel="r.community ? 'noopener nofollow ugc' : 'noopener'"
            class="group flex h-full flex-col rounded-2xl border border-(--line) bg-(--card) p-5 transition-colors hover:border-(--signal)"
          >
            <span class="flex items-center gap-2 text-xs font-bold uppercase tracking-[.08em] text-(--signal)">
              <UIcon
                :name="resourceType(r.type).icon"
                class="size-4"
              />{{ resourceType(r.type).label }}
              <span
                v-if="r.community"
                class="ms-auto rounded-full bg-(--ice) px-2 py-0.5 text-[0.6875rem] normal-case tracking-normal text-(--signal)"
              >Shared by {{ r.by }}</span>
            </span>
            <span class="mt-3 text-[1.0625rem] font-bold leading-snug text-(--ink) group-hover:text-(--signal)">{{ r.title }}</span>
            <span
              v-if="!r.community"
              class="mt-1 text-sm font-semibold text-(--ink2)"
            >{{ r.by }}</span>
            <span class="mt-2 flex-1 text-sm leading-relaxed text-(--ink2)">{{ r.note }}</span>
            <span class="mt-4 flex items-center gap-1.5 text-xs font-semibold text-(--label)">
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-3.5"
              />{{ host(r.url) }}
            </span>
          </a>
        </li>
      </ul>
      <div
        v-else
        class="mt-6 rounded-2xl border border-dashed border-(--line) bg-(--card) p-10 text-center"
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

      <PromoSlot unit="responsiveLeaderboard" />
    </div>
  </div>
</template>

<style scoped>
.chip {
  display: inline-flex;
  align-items: center;
  gap: .375rem;
  min-height: 2.25rem;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--card);
  padding: .25rem .875rem;
  font-size: .875rem;
  font-weight: 600;
  color: var(--ink2);
  white-space: nowrap;
  transition: border-color .15s, color .15s, background-color .15s;
}
.chip:hover { border-color: var(--signal); color: var(--ink); }
.chip--on, .chip--on:hover { border-color: var(--signal); background: var(--ice); color: var(--signal); }
</style>
