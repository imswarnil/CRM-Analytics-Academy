<script setup lang="ts">
/**
 * Questions and answers under a lesson.
 *
 * Loads nothing until the reader scrolls near it — most readers never reach
 * the bottom of a lesson, and they should not pay for a database round trip
 * they will not see. Comment text is rendered as text, so anything that looks
 * like markup in a comment is shown, never run.
 */
interface CommentItem {
  id: number
  parentId: number | null
  body: string
  createdAt: string
  edited: boolean
  name: string
  image: string | null
  mine: boolean
}

const props = defineProps<{ lessonPath: string }>()

const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { isSignedIn, user } = useAuth()
const { demo } = useProgress()
const signInTo = computed(() => ({ path: localePath('/sign-in'), query: { redirect: `${route.path}#lesson-comments-title` } }))
const signUpTo = computed(() => ({ path: localePath('/sign-up'), query: { redirect: `${route.path}#lesson-comments-title` } }))

const root = ref<HTMLElement | null>(null)
const comments = ref<CommentItem[]>([])
const loaded = ref(false)
const loading = ref(false)
const error = ref('')

const draft = ref('')
const replyTo = ref<number | null>(null)
const replyDraft = ref('')
const posting = ref(false)

const threads = computed(() => {
  const top = comments.value.filter(c => !c.parentId)
  return top.map(c => ({ ...c, replies: comments.value.filter(r => r.parentId === c.id) }))
})

async function load() {
  loading.value = true
  try {
    const res = await $fetch<{ comments: CommentItem[] }>('/api/comments', { query: { path: props.lessonPath } })
    comments.value = res.comments
    loaded.value = true
  } catch {
    error.value = t('comments.errLoad')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  if (!root.value) return
  const io = new IntersectionObserver((entries) => {
    if (entries.some(e => e.isIntersecting)) {
      io.disconnect()
      load()
    }
  }, { rootMargin: '400px' })
  io.observe(root.value)
})

async function post(parentId: number | null) {
  const text = (parentId ? replyDraft.value : draft.value).trim()
  if (text.length < 2) return
  posting.value = true
  error.value = ''
  try {
    const res = await $fetch<{ id: number, createdAt?: string }>('/api/comments', { method: 'POST', body: { path: props.lessonPath, body: text, parentId } })
    // Shown straight away from what was sent. Reloading the list instead could
    // land on an edge isolate that has not seen the write yet, and the comment
    // looked as though it had never been posted.
    comments.value = [...comments.value, {
      id: res.id,
      parentId,
      body: text,
      createdAt: res.createdAt ?? new Date().toISOString(),
      edited: false,
      name: user.value?.name?.trim() || t('comments.you'),
      image: user.value?.image ?? null,
      mine: true
    }]
    loaded.value = true
    if (parentId) {
      replyDraft.value = ''
      replyTo.value = null
    } else {
      draft.value = ''
    }
  } catch (e) {
    error.value = apiError(e) || t('comments.errPost')
  } finally {
    posting.value = false
  }
}

async function remove(id: number) {
  try {
    await $fetch(`/api/comments/${id}`, { method: 'DELETE' })
    await load()
  } catch {
    error.value = t('comments.errDelete')
  }
}

// A live-feeling timestamp: "just now", "3 days ago", then the date once it is
// more than a month old. Reads as activity rather than an archive.
const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
const DIVISIONS: [number, Intl.RelativeTimeFormatUnit][] = [
  [60, 'second'], [60, 'minute'], [24, 'hour'], [7, 'day'], [4.345, 'week']
]
const when = (iso: string) => {
  let n = (Date.now() - new Date(iso).getTime()) / 1000
  if (n < 45) return t('comments.justNow')
  for (const [step, unit] of DIVISIONS) {
    if (Math.abs(n) < step) return rtf.format(-Math.round(n), unit)
    n /= step
  }
  return new Date(iso).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
}

// Total replies across threads, for the "N discussing" line in the header.
const replyCount = computed(() => comments.value.filter(c => c.parentId).length)
</script>

<template>
  <section
    ref="root"
    class="rounded-xl border border-(--line) bg-(--card)"
    aria-labelledby="lesson-comments-title"
  >
    <div class="flex items-center justify-between gap-3 border-b border-(--line) bg-(--ice) px-5 py-3">
      <h2
        id="lesson-comments-title"
        class="flex items-center gap-2 font-medium text-xs font-semibold text-(--signal)"
      >
        <UIcon
          name="i-lucide-messages-square"
          class="size-4"
        />
        {{ t('comments.title') }}
      </h2>
      <span
        v-if="loaded && comments.length"
        class="flex items-center gap-1.5 text-[11px] font-semibold text-(--ink2)"
      >
        <span class="rounded-2xl border border-(--line) bg-(--card) px-2 font-mono">{{ threads.length }}</span>
        <span v-if="replyCount">· {{ replyCount }} {{ replyCount === 1 ? t('comments.replyOne') : t('comments.replyMany') }}</span>
      </span>
    </div>

    <div class="p-5 sm:p-6">
      <ClientOnly>
        <i18n-t
          v-if="isSignedIn && demo"
          keypath="comments.demoReadOnly"
          tag="p"
          scope="global"
          class="text-sm text-(--ink2)"
        >
          <template #link>
            <NuxtLink
              :to="signUpTo"
              class="font-semibold text-(--signal) hover:underline"
            >{{ t('comments.createAccount') }}</NuxtLink>
          </template>
        </i18n-t>
        <div
          v-else-if="isSignedIn"
        >
          <UTextarea
            v-model="draft"
            :rows="3"
            autoresize
            :maxlength="2000"
            :placeholder="t('comments.placeholder')"
            class="w-full"
          />
          <div class="mt-2 flex items-center justify-between gap-3">
            <p class="font-medium text-[11px] text-(--ink2)">
              {{ t('comments.hint') }}
            </p>
            <UButton
              :loading="posting && !replyTo"
              :disabled="draft.trim().length < 2"
              icon="i-lucide-send"
              size="sm"
              @click="post(null)"
            >
              {{ t('comments.post') }}
            </UButton>
          </div>
        </div>
        <i18n-t
          v-else
          keypath="comments.signInPrompt"
          tag="p"
          scope="global"
          class="text-sm text-(--ink2)"
        >
          <template #signIn>
            <NuxtLink
              :to="signInTo"
              class="font-semibold text-(--signal) hover:underline"
            >{{ t('comments.signIn') }}</NuxtLink>
          </template>
          <template #signUp>
            <NuxtLink
              :to="signUpTo"
              class="font-semibold text-(--signal) hover:underline"
            >{{ t('comments.createAccountLower') }}</NuxtLink>
          </template>
        </i18n-t>
      </ClientOnly>

      <p
        v-if="error"
        class="mt-3 text-sm text-error"
      >
        {{ error }}
      </p>

      <div
        v-if="loading && !loaded"
        class="mt-6 space-y-3"
      >
        <USkeleton class="h-4 w-1/3" />
        <USkeleton class="h-4 w-2/3" />
      </div>

      <p
        v-else-if="loaded && !comments.length"
        class="mt-6 border border-dashed border-(--line) px-4 py-6 text-center text-sm text-(--ink2)"
      >
        {{ t('comments.empty') }}
      </p>

      <ul
        v-else
        class="mt-6 divide-y divide-dashed divide-(--line) border-t border-dashed border-(--line)"
      >
        <li
          v-for="c in threads"
          :key="c.id"
          class="py-5"
        >
          <div class="flex gap-3">
            <UAvatar
              :src="avatarFor(c.image, c.name)"
              :alt="c.name"
              size="sm"
            />
            <div class="min-w-0 flex-1">
              <p class="text-sm">
                <span class="font-semibold text-(--ink)">{{ c.name }}</span>
                <span class="ms-2 font-mono text-[10px] uppercase text-(--ink2)">{{ when(c.createdAt) }}</span>
              </p>
              <p class="mt-1 whitespace-pre-line break-words text-sm text-(--ink)">
                {{ c.body }}
              </p>
              <div class="mt-1 flex gap-3 text-xs">
                <button
                  v-if="isSignedIn"
                  type="button"
                  class="font-medium text-(--ink2) hover:text-(--signal)"
                  @click="replyTo = replyTo === c.id ? null : c.id"
                >
                  {{ t('comments.reply') }}
                </button>
                <button
                  v-if="c.mine"
                  type="button"
                  class="font-medium text-(--ink2) hover:text-error"
                  @click="remove(c.id)"
                >
                  {{ t('comments.delete') }}
                </button>
              </div>

              <ul
                v-if="c.replies.length"
                class="mt-4 space-y-3 border-s border-(--signal) ps-4"
              >
                <li
                  v-for="r in c.replies"
                  :key="r.id"
                  class="flex gap-3"
                >
                  <UAvatar
                    :src="avatarFor(r.image, r.name)"
                    :alt="r.name"
                    size="xs"
                  />
                  <div class="min-w-0 flex-1">
                    <p class="text-sm">
                      <span class="font-semibold text-(--ink)">{{ r.name }}</span>
                      <span class="ms-2 font-mono text-[10px] uppercase text-(--ink2)">{{ when(r.createdAt) }}</span>
                    </p>
                    <p class="mt-1 whitespace-pre-line break-words text-sm text-(--ink)">
                      {{ r.body }}
                    </p>
                    <button
                      v-if="r.mine"
                      type="button"
                      class="mt-1 font-medium text-xs text-(--ink2) hover:text-error"
                      @click="remove(r.id)"
                    >
                      {{ t('comments.delete') }}
                    </button>
                  </div>
                </li>
              </ul>

              <div
                v-if="replyTo === c.id"
                class="mt-3"
              >
                <UTextarea
                  v-model="replyDraft"
                  :rows="2"
                  autoresize
                  :maxlength="2000"
                  :placeholder="t('comments.replyPlaceholder')"
                  class="w-full"
                />
                <div class="mt-2 flex justify-end gap-2">
                  <UButton
                    size="xs"
                    color="neutral"
                    variant="ghost"
                    @click="replyTo = null"
                  >
                    {{ t('comments.cancel') }}
                  </UButton>
                  <UButton
                    size="xs"
                    :loading="posting"
                    :disabled="replyDraft.trim().length < 2"
                    @click="post(c.id)"
                  >
                    {{ t('comments.reply') }}
                  </UButton>
                </div>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
