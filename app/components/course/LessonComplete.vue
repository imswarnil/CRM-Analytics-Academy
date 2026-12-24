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
  <nav
    aria-label="Lesson"
    class="flex flex-wrap items-center gap-3 rounded-xl border border-(--line) px-4 py-3 transition-colors"
    :class="done && props.completable ? 'bg-(--ice)' : 'bg-(--card)'"
  >
    <ClientOnly v-if="props.completable">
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

    <div class="ms-auto flex min-w-0 max-w-full items-center gap-2">
      <UButton
        v-if="props.previous"
        :to="localePath(props.previous.path)"
        icon="i-lucide-arrow-left"
        color="neutral"
        variant="ghost"
        square
        :aria-label="`Previous: ${props.previous.title}`"
        :title="`Previous: ${props.previous.title}`"
      />
      <UButton
        v-if="props.next"
        :to="localePath(props.next.path)"
        trailing-icon="i-lucide-arrow-right"
        :label="t('course.nextLesson', { title: props.next.title })"
        class="min-w-0 max-w-full"
        :ui="{ label: 'truncate' }"
      />
    </div>
  </nav>
</template>
