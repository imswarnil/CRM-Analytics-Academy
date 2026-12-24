<script setup lang="ts">
/**
 * The lesson clip: a plain YouTube embed, cut to the lesson's segment.
 *
 * There is no custom player here and no click-to-load poster. Both existed
 * before and both were removed on request — the original wrapped YouTube's
 * IFrame API in a bespoke scrub bar, volume and end screen, which is what
 * made a lesson slow to start.
 *
 * The one thing kept from all of it is the part that carries meaning: `start`
 * and `end` from the lesson's frontmatter, so the embed plays the segment the
 * lesson is about rather than the whole video. YouTube honours both as URL
 * parameters, so the clipping needs no JavaScript at all.
 *
 * `loading="lazy"` keeps a video in a lesson body from pulling YouTube's
 * player until it is scrolled to. The lesson's own video at the top passes
 * `autoplay`: it loads at once and starts muted (browsers refuse autoplay
 * with sound). The embed's URL carries the site language (`hl`, captions), so
 * switching language reloads the player in that language. Under the frame a
 * strip says which language it is playing in and links to YouTube.
 *
 * When the video is someone else's, `author` (and `authorUrl`, `creditTitle`)
 * print a credit line under the frame — "Video by <author> — <title> ↗" —
 * from the lesson header or from a body block:
 *   ::youtube-embed{id="…" author="Channel" authorUrl="https://youtube.com/@channel" creditTitle="Video title"}
 */
const props = withDefaults(defineProps<{
  id: string
  start?: number
  end?: number
  title?: string
  author?: string
  authorUrl?: string
  creditTitle?: string
  /** A dubbed upload per site language, e.g. { es: 'abc123' } — overrides `id` in that language. */
  ids?: Record<string, string>
  /** Start playing on load. Browsers only allow that muted, so it starts muted. */
  autoplay?: boolean
  /** Edge to edge: no frame, no rounded corners, capped to the viewport height. */
  flush?: boolean
}>(), {
  start: 0,
  end: undefined,
  title: '',
  author: undefined,
  authorUrl: undefined,
  creditTitle: undefined
})
const { t, locale, locales } = useI18n()
const languageName = computed(() => locales.value.find(l => l.code === locale.value)?.name || locale.value)
// The video follows the site language. Audio: a dubbed upload when the lesson
// lists one for this language (`ids`), which is the only way to be certain of
// the audio; otherwise the original with `hl` set to this language, which
// only changes the player's own interface: tested 2026-12-24, an embed neither
// follows `hl` for audio nor exposes audio tracks to the page. Captions in
// this language are switched on for a language other than English.
const videoId = computed(() => props.ids?.[locale.value] || props.id)
// An embed cannot choose the audio track (the player offers captions only to
// the page), so in another language without a dubbed upload we say where the
// viewer switches it.
const audioHint = computed(() => locale.value !== 'en' && !props.ids?.[locale.value])
const watchUrl = computed(() => `https://www.youtube.com/watch?v=${videoId.value}${props.start ? `&t=${props.start}s` : ''}`)

const src = computed(() => {
  const q = new URLSearchParams({ rel: '0', modestbranding: '1', playsinline: '1', hl: locale.value })
  if (locale.value !== 'en' && !props.ids?.[locale.value]) {
    q.set('cc_lang_pref', locale.value)
    q.set('cc_load_policy', '1')
  }
  if (props.autoplay) {
    q.set('autoplay', '1')
    q.set('mute', '1')
  }
  if (props.start) q.set('start', String(props.start))
  if (props.end) q.set('end', String(props.end))
  return `https://www.youtube-nocookie.com/embed/${videoId.value}?${q.toString()}`
})
</script>

<template>
  <figure
    class="not-prose m-0 overflow-hidden bg-(--card)"
    :class="flush ? 'border-b border-(--line)' : 'rounded-3xl border border-(--line) shadow-(--soft)'"
  >
    <div
      class="w-full bg-black"
      :class="flush ? 'yt-flush' : 'aspect-video'"
    >
      <iframe
        :key="src"
        :src="src"
        :title="title || creditTitle"
        class="border-0"
        :class="flush ? 'mx-auto block aspect-video h-full max-w-full' : 'size-full'"
        :loading="autoplay ? 'eager' : 'lazy'"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerpolicy="strict-origin-when-cross-origin"
        allowfullscreen
      />
    </div>
    <figcaption
      class="flex flex-wrap items-center gap-x-3 gap-y-2 py-3 text-sm text-(--ink2)"
      :class="flush ? 'px-4 sm:px-8' : 'px-4'"
    >
      <span class="flex items-center gap-1.5 rounded-full bg-(--ice) px-3 py-1 text-xs font-bold text-(--signal)">
        <UIcon
          name="i-lucide-languages"
          class="size-4"
        />{{ languageName }}
      </span>
      <span
        v-if="autoplay"
        class="flex items-center gap-1.5 text-xs"
      >
        <UIcon
          name="i-lucide-volume-x"
          class="size-4"
        />{{ t('lesson.videoMuted') }}
      </span>
      <span
        v-if="audioHint"
        class="flex items-center gap-1.5 text-xs"
      >
        <UIcon
          name="i-lucide-settings"
          class="size-4"
        />{{ t('lesson.videoAudio') }}
      </span>
      <span
        v-if="author"
        class="flex min-w-0 items-center gap-1.5 text-xs"
      >
        {{ t('credits.videoBy') }}
        <a
          v-if="authorUrl"
          :href="authorUrl"
          target="_blank"
          rel="noopener"
          class="font-semibold text-(--ink) hover:text-(--signal)"
        >{{ author }}</a>
        <span
          v-else
          class="font-semibold text-(--ink)"
        >{{ author }}</span>
      </span>
      <a
        :href="watchUrl"
        target="_blank"
        rel="noopener"
        class="ms-auto flex items-center gap-1.5 text-xs font-semibold text-(--ink) hover:text-(--signal)"
      ><UIcon
        name="i-simple-icons-youtube"
        class="size-4 text-[#ff0000]"
      />{{ creditTitle || t('credits.onYoutube') }}</a>
    </figcaption>
  </figure>
</template>

<style scoped>
/* Full width of the lesson column, 16:9, but never taller than the screen
   under the navbar: past that the frame keeps its height and the picture is
   centred on black. */
.yt-flush {
  aspect-ratio: 16 / 9;
  max-height: calc(100vh - var(--ui-header-height) - 4.5rem);
}
</style>
