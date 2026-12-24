<script setup lang="ts">
import { PLAN } from '~/data/curriculum'

/**
 * The player's contents panel: the part the open lesson belongs to, read
 * straight from the training plan (app/data/curriculum.ts).
 *
 * A header names the part and links back to all training, with the reader's
 * progress through this part. Under it, the part's sections — closed except
 * the one being read — and in an open section one line per lesson: a check
 * when done, otherwise a play or file icon by kind, and a lock on a
 * member-only video. Previous and next part at the foot.
 *
 * Collapsed, it becomes a 60px rail of section rings.
 */
const props = withDefaults(defineProps<{ collapsed?: boolean, collapsible?: boolean }>(), { collapsed: false, collapsible: true })
const emit = defineEmits<{ toggle: [], navigate: [] }>()

const route = useRoute()
const localePath = useLocalePath()
const { isDone, normalise } = useProgress()
const { of: metaOf } = useLessonMeta()
const { t } = useI18n()

const here = computed(() => normalise(route.path).replace(/\/+$/, ''))
// /training/<section>/<lesson> → <section>
const sectionSlug = computed(() => here.value.split('/').filter(Boolean)[1] ?? '')

const partIndex = computed(() => {
  const i = PLAN.findIndex(p => p.sections.some(s => s.slug === sectionSlug.value))
  return i < 0 ? 0 : i
})
const part = computed(() => PLAN[partIndex.value]!)
const previousPart = computed(() => PLAN[partIndex.value - 1])
const nextPart = computed(() => PLAN[partIndex.value + 1])
const partPath = (p: { sections: { slug: string }[] }) => `${COURSE_BASE}/${p.sections[0]?.slug ?? ''}`

const sections = computed(() =>
  part.value.sections.map((s) => {
    const path = `${COURSE_BASE}/${s.slug}`
    const lessons = s.lessons.map((l) => {
      const lessonPath = `${path}/${l.slug}`
      return { title: l.title, path: lessonPath, kind: l.kind, members: Boolean(metaOf(lessonPath).members) }
    })
    return {
      n: s.n,
      title: s.title,
      icon: s.icon,
      path,
      lessons,
      done: lessons.filter(l => isDone(l.path)).length,
      active: s.slug === sectionSlug.value
    }
  })
)

// Sections the reader opened or closed by hand; the current one starts open.
const toggled = ref(new Set<string>())
const isOpen = (s: { path: string, active: boolean }) => s.active !== toggled.value.has(s.path)
function toggleSection(path: string) {
  const next = new Set(toggled.value)
  if (next.has(path)) next.delete(path)
  else next.add(path)
  toggled.value = next
}
watch(sectionSlug, () => {
  toggled.value = new Set()
})

// Progress counts lessons only, and only this part's.
const total = computed(() => sections.value.reduce((n, s) => n + s.lessons.length, 0))
const done = computed(() => sections.value.reduce((n, s) => n + s.done, 0))
const pct = computed(() => (total.value ? Math.round((done.value / total.value) * 100) : 0))

const isHere = (p: string) => p === here.value
function lessonIcon(l: { path: string, kind: string }) {
  if (isDone(l.path)) return 'i-lucide-check'
  return l.kind === 'video' ? 'i-lucide-play' : 'i-lucide-file-text'
}

// Keep the current lesson in view — by scrolling the sidebar's own scroll box
// only. scrollIntoView() would also scroll the page.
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
      :to="localePath(s.path)"
      :title="`${s.n} · ${s.title}`"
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
    <span class="mt-2 text-[11px] font-semibold text-(--ink2) [writing-mode:vertical-rl]">Part {{ part.letter }} · {{ pct }}%</span>
  </div>

  <!-- The panel -->
  <div
    v-else
    ref="list"
    class="flex min-h-full flex-col bg-(--card)"
  >
    <div class="sticky top-0 z-10 border-b border-(--line) bg-(--card) px-4 pb-3 pt-3.5">
      <div class="flex items-center gap-2">
        <NuxtLink
          :to="localePath(COURSE_BASE)"
          class="flex items-center gap-1 text-[13px] font-semibold text-(--ink2) hover:text-(--signal)"
          @click="emit('navigate')"
        >
          <UIcon
            name="i-lucide-chevron-left"
            class="size-4"
          />All training
        </NuxtLink>
        <UButton
          v-if="collapsible"
          icon="i-lucide-panel-right-close"
          color="neutral"
          variant="ghost"
          size="xs"
          square
          class="ms-auto"
          :aria-label="t('course.collapseContents')"
          @click="emit('toggle')"
        />
      </div>
      <p class="mt-2 flex items-center gap-2 text-[0.9375rem] font-extrabold leading-snug text-(--ink)">
        <UIcon
          :name="part.icon"
          class="size-4 flex-none text-(--signal)"
        />
        <span class="min-w-0 truncate">Part {{ part.letter }} · {{ part.title }}</span>
      </p>
      <div class="mt-2.5 flex items-center gap-3">
        <div
          class="h-1 flex-1 overflow-hidden rounded-full bg-(--line)"
          role="progressbar"
          :aria-valuenow="pct"
          aria-valuemin="0"
          aria-valuemax="100"
          :aria-label="`Part ${part.letter} progress`"
        >
          <div
            class="h-full rounded-full bg-(--signal)"
            :style="{ width: `${pct}%` }"
          />
        </div>
        <span class="text-xs font-semibold tabular-nums text-(--ink2)">{{ done }}/{{ total }} lessons</span>
      </div>
    </div>

    <ol class="flex-1">
      <li
        v-for="s in sections"
        :key="s.path"
        class="border-b border-(--line)"
      >
        <button
          type="button"
          class="flex w-full items-center gap-3 px-4 py-2.5 text-start hover:bg-(--ice)/60"
          :aria-expanded="isOpen(s)"
          @click="toggleSection(s.path)"
        >
          <span class="w-5 flex-none text-xs font-bold tabular-nums text-(--ink2)">{{ s.n }}</span>
          <span
            class="min-w-0 flex-1 truncate text-sm font-bold"
            :class="s.active ? 'text-(--signal)' : 'text-(--ink)'"
          >{{ s.title }}</span>
          <span class="flex-none text-xs font-semibold tabular-nums text-(--ink2)">{{ s.done }}/{{ s.lessons.length }}</span>
          <UIcon
            name="i-lucide-chevron-down"
            class="size-4 flex-none text-(--ink2) transition-transform"
            :class="isOpen(s) ? 'rotate-180' : ''"
          />
        </button>

        <ol
          v-if="isOpen(s)"
          class="pb-2"
        >
          <li>
            <NuxtLink
              :to="localePath(s.path)"
              :aria-current="isHere(s.path) ? 'page' : undefined"
              class="flex items-center gap-2.5 py-2 pe-4 ps-12 text-sm hover:bg-(--ice)/60"
              :class="isHere(s.path) ? 'bg-(--ice) font-semibold text-(--signal) shadow-[inset_3px_0_0_var(--signal)]' : 'text-(--ink)'"
              @click="emit('navigate')"
            >
              <UIcon
                name="i-lucide-list"
                class="size-3.5 flex-none text-(--ink2)"
              />
              <span class="min-w-0 flex-1 truncate">{{ t('lesson.overview') }}</span>
            </NuxtLink>
          </li>
          <li
            v-for="l in s.lessons"
            :key="l.path"
          >
            <NuxtLink
              :to="localePath(l.path)"
              :aria-current="isHere(l.path) ? 'page' : undefined"
              :title="l.title"
              class="flex items-center gap-2.5 py-2 pe-4 ps-12 text-sm hover:bg-(--ice)/60"
              :class="isHere(l.path) ? 'bg-(--ice) font-semibold text-(--signal) shadow-[inset_3px_0_0_var(--signal)]' : 'text-(--ink)'"
              @click="emit('navigate')"
            >
              <UIcon
                :name="lessonIcon(l)"
                class="size-3.5 flex-none"
                :class="isDone(l.path) || isHere(l.path) ? 'text-(--signal)' : 'text-(--ink2)'"
              />
              <span class="min-w-0 flex-1 truncate">{{ l.title }}</span>
              <UIcon
                v-if="l.members"
                name="i-lucide-lock-keyhole"
                class="size-3.5 flex-none text-(--ink2)"
                aria-label="Members"
              />
            </NuxtLink>
          </li>
        </ol>
      </li>
    </ol>

    <!-- Previous and next part -->
    <div
      v-if="previousPart || nextPart"
      class="grid grid-cols-2 gap-2 px-3 py-3 text-[13px] font-semibold"
    >
      <NuxtLink
        v-if="previousPart"
        :to="localePath(partPath(previousPart))"
        :title="`Part ${previousPart.letter} · ${previousPart.title}`"
        class="col-start-1 flex min-w-0 items-center gap-1.5 rounded-lg border border-(--line) px-3 py-2 text-(--ink2) hover:border-(--signal) hover:text-(--signal)"
        @click="emit('navigate')"
      >
        <UIcon
          name="i-lucide-arrow-left"
          class="size-3.5 flex-none"
        />
        <span class="min-w-0 truncate">Part {{ previousPart.letter }} · {{ previousPart.title }}</span>
      </NuxtLink>
      <NuxtLink
        v-if="nextPart"
        :to="localePath(partPath(nextPart))"
        :title="`Part ${nextPart.letter} · ${nextPart.title}`"
        class="col-start-2 flex min-w-0 items-center justify-end gap-1.5 rounded-lg border border-(--line) px-3 py-2 text-(--ink2) hover:border-(--signal) hover:text-(--signal)"
        @click="emit('navigate')"
      >
        <span class="min-w-0 truncate">Part {{ nextPart.letter }} · {{ nextPart.title }}</span>
        <UIcon
          name="i-lucide-arrow-right"
          class="size-3.5 flex-none"
        />
      </NuxtLink>
    </div>

    <div
      v-if="collapsible"
      class="flex justify-center px-2 pb-4 pt-1"
    >
      <PromoSlot
        :key="`contents-${route.path}`"
        unit="square300x250"
      />
    </div>
  </div>
</template>
