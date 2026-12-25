<script setup lang="ts">
/**
 * The bar at the foot of a lesson: mark complete on the left, previous and
 * next on the right. Completing deliberately does not navigate by itself —
 * someone who wants to re-read should not be thrown forward by ticking a box.
 *
 * Previous and next are real links: the prerenderer reaches every lesson by
 * following them, so they are rendered on the server and never client-only.
 */
interface Step {
  path: string
  title: string
}
const props = withDefaults(defineProps<{
  previous?: Step | null
  next?: Step | null
  /** A section overview is not a lesson: nothing to complete. */
  completable?: boolean
}>(), { previous: null, next: null, completable: true })

const route = useRoute()
const localePath = useLocalePath()
const { isSignedIn } = useAuth()
const { isDone, setDone } = useProgress()
const { t } = useI18n()

const done = computed(() => isDone(route.path))

async function toggle() {
  await setDone(route.path, !done.value)
}
</script>

<template>
  <div class="space-y-4">
    <!-- Mark complete -->
    <nav
      v-if="props.completable"
      aria-label="Lesson progress"
      class="flex flex-wrap items-center gap-3 rounded-xl border border-(--line) px-4 py-3 transition-colors"
      :class="done ? 'bg-(--ice)' : 'bg-(--card)'"
    >
      <ClientOnly>
        <UButton
          v-if="isSignedIn"
          :icon="done ? 'i-lucide-check-check' : 'i-lucide-check'"
          :color="done ? 'secondary' : 'neutral'"
          :variant="done ? 'solid' : 'outline'"
          :label="done ? t('course.completed') : t('course.markComplete')"
          @click="toggle"
        />
        <p
          v-else
          class="text-sm font-medium text-(--ink2)"
        >
          <ULink
            :to="{ path: localePath('/sign-in'), query: { redirect: route.fullPath } }"
            class="font-semibold text-(--signal)"
          >Sign in</ULink> to track your progress.
        </p>

        <!-- Reserves the control's height during SSR, so resolving the session
             does not shove everything below it down the page after paint. -->
        <template #fallback>
          <div class="h-8 w-40" />
        </template>
      </ClientOnly>
    </nav>

    <!-- Previous / next, as two cards -->
    <nav
      v-if="props.previous || props.next"
      aria-label="Lessons"
      class="grid gap-3 sm:grid-cols-2"
    >
      <NuxtLink
        v-if="props.previous"
        :to="localePath(props.previous.path)"
        class="group flex items-center gap-3 rounded-xl border border-(--line) bg-(--card) px-4 py-3 transition-colors hover:border-(--signal) hover:bg-(--ice)/50"
      >
        <UIcon
          name="i-lucide-arrow-left"
          class="size-5 flex-none text-(--ink2) transition-colors group-hover:text-(--signal)"
        />
        <span class="min-w-0">
          <span class="block text-xs font-bold uppercase tracking-[.08em] text-(--label)">{{ t('course.previous') }}</span>
          <span class="mt-0.5 block truncate text-sm font-semibold text-(--ink) group-hover:text-(--signal)">{{ props.previous.title }}</span>
        </span>
      </NuxtLink>
      <span
        v-else
        class="hidden sm:block"
      />
      <NuxtLink
        v-if="props.next"
        :to="localePath(props.next.path)"
        class="group flex items-center justify-end gap-3 rounded-xl border border-(--line) bg-(--card) px-4 py-3 text-right transition-colors hover:border-(--signal) hover:bg-(--ice)/50 sm:col-start-2"
      >
        <span class="min-w-0">
          <span class="block text-xs font-bold uppercase tracking-[.08em] text-(--label)">{{ t('course.next') }}</span>
          <span class="mt-0.5 block truncate text-sm font-semibold text-(--ink) group-hover:text-(--signal)">{{ props.next.title }}</span>
        </span>
        <UIcon
          name="i-lucide-arrow-right"
          class="size-5 flex-none text-(--ink2) transition-colors group-hover:text-(--signal)"
        />
      </NuxtLink>
    </nav>
  </div>
</template>
