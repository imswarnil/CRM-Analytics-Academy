<script setup lang="ts">
import { PLAN, PLAN_SECTIONS } from '~/data/curriculum'

/**
 * /dashboard — the learner's home: where to continue, how far along the plan
 * they are (overall and per part), the lessons they saved and their streak.
 * Everything is read from the plan (app/data/curriculum.ts) and the one
 * progress store (useProgress, loaded once in app.vue), so the numbers here
 * and on /training cannot disagree.
 */
definePageMeta({
  // Auth-gated and personal: never prerendered, never cached, never indexed.
  // The real enforcement is server-side on every /api/progress call — this
  // only decides what the browser draws.
  middleware: 'auth'
})

const { user } = useAuth()
const localePath = useLocalePath()
const { bookmarks, data, isDone, setSaved } = useProgress()

useSeoMeta({
  title: 'Dashboard',
  robots: 'noindex, nofollow'
})

const lessonPath = (section: string, lesson: string) => `/training/${section}/${lesson}`
const total = PLAN_SECTIONS.reduce((n, s) => n + s.lessons.length, 0)
const firstName = computed(() => user.value?.name?.split(' ')[0])

// Progress per part, in teaching order.
const parts = computed(() => PLAN.map((p) => {
  const lessons = p.sections.flatMap(s => s.lessons.map(l => lessonPath(s.slug, l.slug)))
  const done = lessons.filter(path => isDone(path)).length
  return { letter: p.letter, title: p.title, slug: p.slug, tone: p.tone, total: lessons.length, done, pct: lessons.length ? Math.round((done / lessons.length) * 100) : 0 }
}))
const done = computed(() => parts.value.reduce((n, p) => n + p.done, 0))
const pct = computed(() => (total ? Math.round((done.value / total) * 100) : 0))

// Where to pick up: the first lesson in the plan that is not finished.
const next = computed(() => {
  for (const s of PLAN_SECTIONS) {
    for (const l of s.lessons) {
      const path = lessonPath(s.slug, l.slug)
      if (!isDone(path)) return { path, title: l.title, section: s.title, kind: l.kind }
    }
  }
  return null
})

// Saved lessons, by the titles the plan gives them.
const byPath = new Map(PLAN_SECTIONS.flatMap(s => s.lessons.map(l => [lessonPath(s.slug, l.slug), { title: l.title, section: s.title }] as const)))
const saved = computed(() => [...bookmarks.value].flatMap((path) => {
  const lesson = byPath.get(path)
  return lesson ? [{ path, ...lesson }] : []
}))

const streak = computed(() => data.value?.streak ?? 0)
const longest = computed(() => data.value?.longestStreak ?? 0)
</script>

<template>
  <div class="bg-(--paper)">
    <header class="border-b border-(--line) bg-(--card)">
      <div class="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4 px-4 py-8 sm:px-6 lg:px-8">
        <div class="min-w-0">
          <p class="eyebrow">
            Dashboard
          </p>
          <h1 class="mt-2 truncate text-2xl font-extrabold tracking-[-0.02em] text-(--ink) sm:text-3xl">
            {{ firstName ? `Welcome back, ${firstName}` : 'Welcome back' }}
          </h1>
        </div>
        <div class="flex flex-wrap gap-2">
          <UButton
            :to="localePath('/training')"
            color="neutral"
            variant="outline"
            icon="i-lucide-list"
          >
            All lessons
          </UButton>
          <UButton
            :to="localePath('/account')"
            color="neutral"
            variant="ghost"
            icon="i-lucide-settings"
          >
            Account
          </UButton>
        </div>
      </div>
    </header>

    <div class="mx-auto grid max-w-5xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[minmax(0,1fr)_19rem] lg:px-8">
      <div class="min-w-0 space-y-6">
        <!-- Continue: the next lesson and the whole plan's progress -->
        <section class="rounded-2xl border border-(--line) bg-(--card) p-5 sm:p-6">
          <p class="eyebrow">
            {{ done ? 'Continue' : 'Start' }}
          </p>
          <template v-if="next">
            <p class="mt-3 text-sm font-semibold text-(--ink2)">
              {{ next.section }}
            </p>
            <h2 class="mt-1 text-xl font-extrabold tracking-[-0.01em] text-(--ink) sm:text-2xl">
              {{ next.title }}
            </h2>
            <UButton
              :to="localePath(next.path)"
              size="lg"
              :icon="next.kind === 'video' ? 'i-lucide-play' : 'i-lucide-file-text'"
              class="mt-4"
            >
              {{ done ? 'Continue' : 'Start lesson 1' }}
            </UButton>
          </template>
          <template v-else>
            <h2 class="mt-3 text-xl font-extrabold tracking-[-0.01em] text-(--ink) sm:text-2xl">
              You finished every lesson
            </h2>
            <UButton
              :to="localePath('/training')"
              size="lg"
              color="neutral"
              variant="outline"
              class="mt-4"
            >
              Review the plan
            </UButton>
          </template>

          <div class="mt-6 border-t border-(--line) pt-5">
            <div class="flex items-baseline justify-between gap-3 text-sm font-semibold text-(--ink2)">
              <span><span class="tabular-nums text-(--ink)">{{ done }}</span> of {{ total }} lessons done</span>
              <span class="tabular-nums">{{ pct }}%</span>
            </div>
            <div
              class="mt-2 h-2 overflow-hidden rounded-full bg-(--paper2)"
              role="progressbar"
              :aria-valuenow="pct"
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label="Overall progress"
            >
              <div
                class="h-full rounded-full bg-(--signal) transition-[width] duration-500"
                :style="{ width: `${pct}%` }"
              />
            </div>
          </div>
        </section>

        <!-- Progress per part -->
        <section class="overflow-hidden rounded-2xl border border-(--line) bg-(--card)">
          <h2 class="eyebrow border-b border-(--line) px-5 py-3">
            Progress by part
          </h2>
          <ul class="divide-y divide-(--line)">
            <li
              v-for="p in parts"
              :key="p.slug"
            >
              <NuxtLink
                :to="{ path: localePath('/training'), hash: `#${p.slug}` }"
                class="flex items-center gap-3 px-5 py-3 hover:bg-(--paper)"
              >
                <span
                  class="tone-fill flex size-6 flex-none items-center justify-center rounded-md text-[11px] font-extrabold"
                  :style="{ '--tone': `var(--${p.tone})` }"
                >{{ p.letter }}</span>
                <span class="min-w-0 flex-1">
                  <span class="flex items-baseline justify-between gap-3">
                    <span class="truncate text-sm font-bold text-(--ink)">{{ p.title }}</span>
                    <span class="flex-none text-xs font-semibold tabular-nums text-(--ink2)">{{ p.done }}/{{ p.total }}</span>
                  </span>
                  <span class="mt-1.5 block h-1 overflow-hidden rounded-full bg-(--paper2)">
                    <span
                      class="block h-full rounded-full bg-(--signal)"
                      :style="{ width: `${p.pct}%` }"
                    />
                  </span>
                </span>
              </NuxtLink>
            </li>
          </ul>
        </section>
      </div>

      <aside class="min-w-0 space-y-6">
        <!-- Streak -->
        <section class="rounded-2xl border border-(--line) bg-(--card) p-5">
          <h2 class="eyebrow">
            Streak
          </h2>
          <p class="mt-3 flex items-baseline gap-2">
            <span class="text-4xl font-extrabold tabular-nums tracking-tight text-(--ink)">{{ streak }}</span>
            <span class="text-sm font-semibold text-(--ink2)">{{ streak === 1 ? 'day' : 'days' }} in a row</span>
          </p>
          <p class="mt-1 text-sm text-(--ink2)">
            Longest: {{ longest }} {{ longest === 1 ? 'day' : 'days' }}
          </p>
        </section>

        <!-- Saved lessons -->
        <section class="overflow-hidden rounded-2xl border border-(--line) bg-(--card)">
          <h2 class="eyebrow border-b border-(--line) px-5 py-3">
            Saved lessons
          </h2>
          <p
            v-if="!saved.length"
            class="px-5 py-4 text-sm text-(--ink2)"
          >
            Nothing saved yet. Use Save on a lesson to keep it here.
          </p>
          <ul
            v-else
            class="max-h-96 divide-y divide-(--line) overflow-y-auto"
          >
            <li
              v-for="l in saved"
              :key="l.path"
              class="flex items-center gap-2 py-2 ps-5 pe-2"
            >
              <NuxtLink
                :to="localePath(l.path)"
                class="min-w-0 flex-1"
              >
                <span class="block truncate text-sm font-bold text-(--ink) hover:text-(--signal)">{{ l.title }}</span>
                <span class="block truncate text-xs text-(--ink2)">{{ l.section }}</span>
              </NuxtLink>
              <UIcon
                v-if="isDone(l.path)"
                name="i-lucide-circle-check"
                class="size-4 flex-none text-(--leaf)"
              />
              <UButton
                icon="i-lucide-x"
                color="neutral"
                variant="ghost"
                size="xs"
                square
                aria-label="Remove from saved"
                @click="setSaved(l.path, false)"
              />
            </li>
          </ul>
        </section>
      </aside>
    </div>
  </div>
</template>
