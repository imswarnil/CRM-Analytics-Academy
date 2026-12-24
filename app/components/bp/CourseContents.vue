<script setup lang="ts">
import type { ContentNavigationItem } from '@nuxt/content'
import { PLAN } from '~/data/curriculum'

/**
 * The player's course contents: every section with its number, lesson count,
 * minutes and a mini donut, and under the open section every lesson — one
 * line each, the full title on hover, a lock on Pro lessons the reader cannot
 * open. Under the current lesson, its headings, with the one being read
 * highlighted as the page scrolls (useLessonToc).
 *
 * Collapsed, it becomes a 60px rail of section donuts and a vertical
 * "CONTENTS · N%" label — enough to see where you are without the list.
 */
const props = withDefaults(defineProps<{ collapsed?: boolean, collapsible?: boolean }>(), { collapsed: false, collapsible: true })
const emit = defineEmits<{ toggle: [], navigate: [] }>()

const navigation = inject<Ref<ContentNavigationItem[]>>('navigation', ref([]))
const route = useRoute()
const localePath = useLocalePath()
const { isDone, normalise, pro: hasPro } = useProgress()
const { of: metaOf } = useLessonMeta()
const { total } = useCourse()
const { t } = useI18n()

const here = computed(() => normalise(route.path))

const allSections = computed(() =>
  (navigation.value ?? []).map((mod, index) => {
    const lessons = ((mod.children ?? []) as ContentNavigationItem[])
      .filter(l => l.path)
      .map(l => ({ title: String(l.title ?? ''), path: String(l.path), soon: Boolean((l as { comingSoon?: boolean }).comingSoon), ...metaOf(String(l.path)) }))
    const done = lessons.filter(l => isDone(l.path)).length
    return {
      n: String(index + 1).padStart(2, '0'),
      title: String(mod.title ?? ''),
      icon: String((mod as { icon?: string }).icon ?? 'i-lucide-book-open'),
      path: String(mod.path ?? ''),
      lessons,
      soon: lessons.length > 0 && lessons.every(l => l.soon),
      done,
      minutes: lessons.reduce((s, l) => s + l.minutes, 0),
      active: lessons.some(l => normalise(l.path) === here.value) || normalise(String(mod.path ?? '')) === here.value
    }
  })
)

// The sidebar lists one part at a time: the part the open lesson is in.
const slugOf = (p: string) => p.replace(/\/+$/, '').split('/').pop() ?? ''
const part = computed(() => {
  const active = allSections.value.find(s => s.active)
  const slug = active ? slugOf(active.path) : ''
  return PLAN.find(p => p.sections.some(sec => sec.slug === slug)) ?? PLAN[0]!
})
const sections = computed(() => {
  const slugs = new Set(part.value.sections.map(s => s.slug))
  return allSections.value.filter(s => slugs.has(slugOf(s.path)))
})
const upcoming = computed<{ key: string, n: string, title: string, icon: string, lessonTitles: string[] }[]>(() => [])
const openSoon = ref<string | null>(null)

// Sections the reader opened by hand, on top of the one they are in.
const open = ref(new Set<string>())
const isOpen = (s: { path: string, active: boolean }) => s.active || open.value.has(s.path)
function toggleSection(path: string) {
  const next = new Set(open.value)
  if (next.has(path)) next.delete(path)
  else next.add(path)
  open.value = next
}

const doneAll = computed(() => allSections.value.reduce((n, s) => n + s.done, 0))
const pct = computed(() => (total.value ? Math.round((doneAll.value / total.value) * 100) : 0))

const isHere = (p: string) => normalise(p) === here.value
function lessonIcon(l: { path: string, type: string, soon?: boolean }) {
  if (l.soon) return 'i-lucide-hourglass'
  if (isDone(l.path)) return 'i-lucide-check'
  return l.type === 'video' ? 'i-lucide-play' : 'i-lucide-file-text'
}

// Keep the current lesson in view — by scrolling the sidebar's own scroll box
// only. scrollIntoView() would also scroll the page, so every lesson opened
// jumped the window down and slid the breadcrumbs under the header.
const list = ref<HTMLElement | null>(null)
function revealCurrent(center: boolean) {
  const el = list.value?.querySelector<HTMLElement>('[aria-current="page"]')
  if (!el) return
  let box: HTMLElement | null = el.parentElement
  while (box && !/(auto|scroll)/.test(getComputedStyle(box).overflowY)) box = box.parentElement
  if (!box) return
  const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop
  const bottom = top + el.offsetHeight
  if (center) box.scrollTop = top - box.clientHeight / 2 + el.offsetHeight / 2
  else if (top < box.scrollTop) box.scrollTop = top
  else if (bottom > box.scrollTop + box.clientHeight) box.scrollTop = bottom - box.clientHeight
}
watch(() => route.path, () => nextTick(() => revealCurrent(false)))

const { links: headings, active: activeHeading } = useLessonToc()
// Follow the heading being read inside the sidebar's own scroll box.
watch(activeHeading, () => nextTick(() => {
  const el = list.value?.querySelector<HTMLElement>('[data-toc-active]')
  if (!el) return
  let box: HTMLElement | null = el.parentElement
  while (box && !/(auto|scroll)/.test(getComputedStyle(box).overflowY)) box = box.parentElement
  if (!box) return
  const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop
  if (top < box.scrollTop + 48 || top + el.offsetHeight > box.scrollTop + box.clientHeight - 48) {
    box.scrollTo({ top: top - box.clientHeight / 3, behavior: 'smooth' })
  }
}))
function goToHeading(id: string) {
  emit('navigate')
  activeHeading.value = id
}
onMounted(() => revealCurrent(true))
</script>

<template>
  <!-- Collapsed rail -->
  <div
    v-if="props.collapsed"
    class="flex min-h-full flex-col items-center gap-3 py-4"
  >
    <UButton
      icon="i-lucide-panel-right-open"
      color="neutral"
      variant="ghost"
      square
      :aria-label="t('course.showContents')"
      @click="emit('toggle')"
    />
    <NuxtLink
      v-for="s in sections"
      :key="s.path"
      :to="localePath(s.lessons[0]?.path ?? s.path)"
      :title="`${s.n} — ${s.title}`"
    >
      <span class="relative flex size-[34px] items-center justify-center">
        <BpDonut
          :value="s.lessons.length ? s.done / s.lessons.length : 0"
          :active="s.active"
          :size="34"
        />
        <UIcon
          :name="s.icon"
          class="absolute size-3.5"
          :class="s.active || (s.lessons.length && s.done === s.lessons.length) ? 'text-white' : 'text-(--signal)'"
        />
      </span>
    </NuxtLink>
    <span class="mt-2 font-medium text-[11px] text-(--ink2) [writing-mode:vertical-rl]">{{ t('course.contentsPct', { pct }) }}</span>
  </div>

  <!-- Full list -->
  <div
    v-else
    ref="list"
    class="min-h-full bg-(--card)"
  >
    <div class="sticky top-0 z-10 border-b border-(--line) bg-(--card) px-4 py-3">
      <div class="flex items-center justify-between gap-2">
        <p class="eyebrow">
          {{ t('course.contents') }}
        </p>
        <UButton
          v-if="collapsible"
          icon="i-lucide-panel-right-close"
          color="neutral"
          variant="ghost"
          size="sm"
          square
          :aria-label="t('course.collapseContents')"
          @click="emit('toggle')"
        />
      </div>
      <div class="mt-2 flex items-center gap-3">
        <div class="h-1.5 flex-1 overflow-hidden rounded-full bg-(--line)">
          <div
            class="h-full rounded-full bg-(--signal)"
            :style="{ width: `${pct}%` }"
          />
        </div>
        <span class="text-xs font-semibold tabular-nums text-(--ink2)">{{ doneAll }}/{{ total }}</span>
      </div>
    </div>

    <ol>
      <li
        v-for="s in sections"
        :key="s.path"
        class="border-b border-(--line)"
      >
        <button
          type="button"
          class="flex w-full items-center gap-3 px-4 py-3 text-start hover:bg-(--ice)/60"
          :class="s.active ? 'bg-(--ice)' : ''"
          :aria-expanded="isOpen(s)"
          @click="toggleSection(s.path)"
        >
          <span class="w-6 text-xs font-bold tabular-nums text-(--signal)">{{ s.n }}</span>
          <span class="min-w-0 flex-1">
            <span class="block truncate text-[0.9375rem] font-bold text-(--ink)">{{ s.title }}</span>
            <span class="text-xs text-(--ink2)">{{ s.soon ? t('course.comingSoon') : t('course.sectionMeta', { lessons: s.lessons.length, minutes: s.minutes }) }}</span>
          </span>
          <!-- The section's own icon inside its progress ring. -->
          <span class="relative flex size-8 flex-none items-center justify-center">
            <BpDonut
              :value="s.lessons.length ? s.done / s.lessons.length : 0"
              :size="32"
            />
            <UIcon
              :name="s.icon"
              class="absolute size-3.5"
              :class="s.lessons.length && s.done === s.lessons.length ? 'text-white' : 'text-(--signal)'"
            />
          </span>
          <UIcon
            name="i-lucide-chevron-down"
            class="size-4 shrink-0 text-(--ink2) transition-transform"
            :class="isOpen(s) ? 'rotate-180' : ''"
          />
        </button>

        <ol
          v-if="isOpen(s)"
          class="pb-2"
        >
          <li
            v-for="l in s.lessons"
            :key="l.path"
          >
            <NuxtLink
              :to="localePath(l.path)"
              :aria-current="isHere(l.path) ? 'page' : undefined"
              :title="l.title"
              class="relative flex items-center gap-2.5 py-2.5 pe-4 ps-10 text-sm hover:bg-(--ice)/60"
              :class="isHere(l.path) ? 'bg-(--card) font-bold text-(--signal)' : 'text-(--ink)'"
              @click="emit('navigate')"
            >
              <span
                v-if="isHere(l.path)"
                class="absolute inset-y-0 start-0 w-[3px] bg-(--signal)"
              />
              <UIcon
                :name="lessonIcon(l)"
                class="size-3.5 flex-none"
                :class="isDone(l.path) ? 'text-(--signal)' : 'text-(--ink2)'"
              />
              <span class="min-w-0 flex-1 truncate">{{ l.title }}</span>
              <UIcon
                v-if="l.pro && !l.soon && !hasPro"
                name="i-lucide-lock-keyhole"
                class="size-3.5 flex-none text-(--ink2)"
                :aria-label="t('pro.tag')"
              />
            </NuxtLink>
            <!-- The open lesson's headings, the one being read marked. -->
            <ol
              v-if="isHere(l.path) && headings.length"
              class="relative mb-1 ms-[2.85rem] me-4 border-s border-(--line)"
            >
              <li
                v-for="h in headings"
                :key="h.id"
              >
                <a
                  :href="`#${h.id}`"
                  :title="h.text"
                  :data-toc-active="activeHeading === h.id ? '' : undefined"
                  class="-ms-px block truncate border-s-2 py-1 text-[13px] transition-colors"
                  :class="[
                    h.depth > 2 ? 'ps-6' : 'ps-3',
                    activeHeading === h.id ? 'border-(--signal) font-semibold text-(--signal)' : 'border-transparent text-(--ink2) hover:text-(--ink)'
                  ]"
                  @click="goToHeading(h.id)"
                >{{ h.text }}</a>
              </li>
            </ol>
          </li>
        </ol>
      </li>
      <!-- Planned sections: the rest of the path -->
      <li
        v-for="u in upcoming"
        :key="u.key"
        class="border-b border-(--line)"
      >
        <button
          type="button"
          class="flex w-full items-center gap-3 px-4 py-3 text-start hover:bg-(--paper)"
          :aria-expanded="openSoon === u.key"
          @click="openSoon = openSoon === u.key ? null : u.key"
        >
          <span class="w-6 text-xs font-bold tabular-nums text-(--label)">{{ u.n }}</span>
          <span class="min-w-0 flex-1">
            <span class="block truncate text-[0.9375rem] font-semibold text-(--ink2)">{{ u.title }}</span>
            <span class="text-xs text-(--label)">{{ t('course.comingSoon') }}</span>
          </span>
          <span class="flex size-8 flex-none items-center justify-center rounded-full bg-(--paper)">
            <UIcon
              :name="u.icon"
              class="size-3.5 text-(--label)"
            />
          </span>
          <UIcon
            name="i-lucide-chevron-down"
            class="size-4 shrink-0 text-(--ink2) transition-transform"
            :class="openSoon === u.key ? 'rotate-180' : ''"
          />
        </button>
        <ol
          v-if="openSoon === u.key"
          class="pb-2"
        >
          <li
            v-for="(title, k) in u.lessonTitles"
            :key="k"
            class="flex items-center gap-2.5 py-2 pe-4 ps-10 text-sm text-(--ink2)"
          >
            <UIcon
              name="i-lucide-circle-dashed"
              class="size-3.5 flex-none text-(--x)"
            />
            <span class="min-w-0 flex-1 truncate">{{ title }}</span>
          </li>
        </ol>
      </li>
    </ol>
    <div
      v-if="collapsible"
      class="flex justify-center px-2 py-4"
    >
      <PromoSlot
        :key="`contents-${route.path}`"
        unit="square300x250"
      />
    </div>
  </div>
</template>
