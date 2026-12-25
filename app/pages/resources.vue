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
  image?: string | null
}
const { data: shared } = useLazyFetch<{ resources: (Resource & { id: number, image: string | null })[] }>('/api/resources', { server: false, default: () => ({ resources: [] }) })
const all = computed<Row[]>(() => {
  const seen = new Set(RESOURCES.map(r => r.url.replace(/\/+$/, '')))
  const community = (shared.value?.resources ?? [])
    .filter(r => !seen.has(r.url.replace(/\/+$/, '')))
    .map(r => ({ ...r, community: true }))
  return [...RESOURCES, ...community]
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
const filtering = computed(() => picked.value.length > 0 || source.value.length > 0 || query.value.trim() !== '')
// Favicons that failed to load: the card shows the kind's icon instead.
const noIcon = ref(new Set<string>())
function iconFailed(url: string) {
  noIcon.value = new Set(noIcon.value).add(url)
}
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
        <p class="text-sm font-semibold text-(--ink2)">
          {{ shown.length }} of {{ all.length }} resources
        </p>
        <ul
          v-if="shown.length"
          class="mt-4 grid gap-4 sm:grid-cols-2"
        >
          <template
            v-for="(r, i) in shown"
            :key="r.url"
          >
            <li class="flex flex-col rounded-2xl border border-(--line) bg-(--card) p-5">
              <div class="flex items-start gap-3">
                <span class="flex size-10 flex-none items-center justify-center overflow-hidden rounded-lg border border-(--line) bg-(--paper)">
                  <img
                    v-if="faviconFor(r.url) && !noIcon.has(r.url)"
                    :src="faviconFor(r.url)"
                    alt=""
                    width="24"
                    height="24"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    class="size-6"
                    @error="iconFailed(r.url)"
                  >
                  <UIcon
                    v-else
                    :name="resourceType(r.type).icon"
                    class="size-5 text-(--ink2)"
                  />
                </span>
                <div class="min-w-0 flex-1">
                  <p class="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[.08em] text-(--signal)">
                    <UIcon
                      :name="resourceType(r.type).icon"
                      class="size-3.5"
                    />{{ resourceType(r.type).label }}
                  </p>
                  <h2 class="mt-1 text-[1.0625rem] font-bold leading-snug text-(--ink)">
                    {{ r.title }}
                  </h2>
                  <p
                    v-if="!r.community"
                    class="mt-0.5 text-sm font-semibold text-(--ink2)"
                  >
                    {{ r.by }}
                  </p>
                </div>
              </div>
              <p class="mt-3 flex-1 text-sm leading-relaxed text-(--ink2)">
                {{ r.note }}
              </p>
              <div class="mt-4 flex items-center justify-between gap-3 border-t border-(--line) pt-4">
                <!-- Who added it -->
                <span class="flex min-w-0 items-center gap-2 text-xs text-(--ink2)">
                  <img
                    v-if="r.community"
                    :src="avatarFor(r.image, r.by)"
                    alt=""
                    width="28"
                    height="28"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    class="size-7 flex-none rounded-full bg-(--paper2) object-cover"
                  >
                  <span
                    v-else
                    class="flex size-7 flex-none items-center justify-center rounded-full bg-(--signal) text-white"
                  >
                    <UIcon
                      name="i-lucide-shield-check"
                      class="size-4"
                    />
                  </span>
                  <span class="min-w-0 truncate">
                    <span class="font-semibold text-(--ink)">{{ r.community ? r.by : 'Admin' }}</span>
                    {{ r.community ? '· learner' : '· Academy pick' }}
                  </span>
                </span>
                <UButton
                  :to="r.url"
                  target="_blank"
                  :rel="r.community ? 'noopener nofollow ugc' : 'noopener'"
                  size="sm"
                  color="neutral"
                  variant="outline"
                  trailing-icon="i-lucide-arrow-up-right"
                  class="flex-none"
                >
                  <img
                    v-if="faviconFor(r.url) && !noIcon.has(r.url)"
                    :src="faviconFor(r.url)"
                    alt=""
                    width="16"
                    height="16"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    class="size-4"
                  >
                  {{ host(r.url) }}
                </UButton>
              </div>
            </li>
            <!-- One unit in the list, after the sixth card -->
            <li
              v-if="i === 5 && shown.length > 6"
              class="sm:col-span-2"
            >
              <PromoSlot unit="responsiveLeaderboard" />
            </li>
          </template>
        </ul>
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
</style>
