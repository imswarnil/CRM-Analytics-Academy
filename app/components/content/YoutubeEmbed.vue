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
 * `autoplay`: it loads at once and asks to play with sound (browsers may refuse autoplay
 * with sound). Under the frame a strip links to YouTube; a flush video with
 * no credit to print has no strip, so the title sits right under the picture.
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
  /** Ask to play on load, with sound. A browser that refuses shows the play button; one click plays it with sound. */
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
const { t } = useI18n()
const watchUrl = computed(() => `https://www.youtube.com/watch?v=${props.id}${props.start ? `&t=${props.start}s` : ''}`)

const src = computed(() => {
  const q = new URLSearchParams({ rel: '0', modestbranding: '1', playsinline: '1' })
  if (props.autoplay) {
    q.set('autoplay', '1')
  }
  if (props.start) q.set('start', String(props.start))
  if (props.end) q.set('end', String(props.end))
  return `https://www.youtube-nocookie.com/embed/${props.id}?${q.toString()}`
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
      v-if="!flush || author"
      class="flex flex-wrap items-center gap-x-3 gap-y-2 py-3 text-sm text-(--ink2)"
      :class="flush ? 'px-4 sm:px-8' : 'px-4'"
    >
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
        class="size-4 text-(--ink2)"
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
  max-height: calc(100vh - var(--ui-header-height) - 7rem);
}
</style>
