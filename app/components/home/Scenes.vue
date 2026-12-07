<script setup lang="ts">
/**
 * The home hero's picture: the real product, played as scenes. Four screens
 * of the site (public/home/scene-*.webp, captured from a production build)
 * crossfade in a browser window, each with a slow camera push towards the
 * part that matters, while the address bar and the caption row follow along.
 *
 * Pure CSS on one 20 s clock — no script, so it prerenders, costs the Worker
 * nothing and starts with the page. Reduced motion shows the first scene,
 * still. Re-capture the screens when the pages they show change.
 */
const { t } = useI18n()
const SCENES = [
  { key: 'lesson', path: '/course/foundations/objects-fields-and-relationships', icon: 'i-lucide-book-open', origin: '30% 25%' },
  { key: 'quiz', path: '/course/foundations/objects-fields-and-relationships#quiz', icon: 'i-lucide-list-checks', origin: '20% 40%' },
  { key: 'exam', path: '/certification/salesforce-crm-analytics-einstein-consultant-exam-set-1', icon: 'i-lucide-timer', origin: '75% 35%' },
  { key: 'interview', path: '/interview-questions', icon: 'i-lucide-messages-square', origin: '60% 30%' }
] as const
</script>

<template>
  <div class="scenes relative w-full">
    <!-- the window -->
    <div class="frame relative overflow-hidden rounded-[10px] bg-white ring-1 ring-white/15">
      <div class="flex items-center gap-3 border-b border-black/5 bg-[#F4F6F8] px-3 py-2">
        <span
          class="flex gap-1.5"
          aria-hidden="true"
        >
          <i class="size-2.5 rounded-full bg-[#FF5F57]" />
          <i class="size-2.5 rounded-full bg-[#FEBC2E]" />
          <i class="size-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span class="relative h-6 min-w-0 flex-1 overflow-hidden rounded-[4px] bg-white text-[11px] leading-6 text-[#3E3E3C] ring-1 ring-black/5">
          <span
            v-for="(s, i) in SCENES"
            :key="s.key"
            class="url absolute inset-0 truncate px-2.5"
            :style="{ '--i': i }"
          ><span class="text-[#706E6B]">crmanalytics.imswarnil.com</span>{{ s.path }}</span>
        </span>
      </div>
      <div class="relative aspect-[16/10]">
        <img
          v-for="(s, i) in SCENES"
          :key="s.key"
          :src="`/home/scene-${s.key}.webp`"
          :alt="i === 0 ? t('home.scenes.alt') : ''"
          :aria-hidden="i === 0 ? undefined : 'true'"
          width="1200"
          height="750"
          :loading="i === 0 ? 'eager' : 'lazy'"
          :fetchpriority="i === 0 ? 'high' : undefined"
          decoding="async"
          class="scene absolute inset-0 size-full object-cover object-top"
          :style="{ '--i': i, 'transformOrigin': s.origin }"
        >
      </div>
    </div>

    <!-- the captions, one lit per scene, with its own progress -->
    <ol class="mt-4 grid grid-cols-4 gap-2">
      <li
        v-for="(s, i) in SCENES"
        :key="s.key"
        class="chip relative overflow-hidden rounded-[6px] bg-white/5 px-2.5 pb-2.5 pt-2 text-white/55 ring-1 ring-inset ring-white/10"
        :style="{ '--i': i }"
      >
        <span class="flex items-center gap-1.5 text-xs font-semibold">
          <UIcon
            :name="s.icon"
            class="size-3.5 flex-none"
          />
          <span class="truncate">{{ t(`home.scenes.${s.key}`) }}</span>
        </span>
        <span
          class="bar absolute inset-x-0 bottom-0 h-[3px] bg-blueprint-400"
          aria-hidden="true"
        />
      </li>
    </ol>
  </div>
</template>

<style scoped>
/* One clock: 4 scenes x 5 s. Each layer waits its turn (delay = i x 5 s),
   holds its first keyframe while waiting, and is shown for a quarter of it. */
.scenes { --len: 20s; --slot: 5s }
.frame {
  box-shadow: 0 30px 60px -30px rgb(0 10 30 / .7), 0 0 0 1px rgb(124 190 255 / .12);
  transform: perspective(1600px) rotateY(-7deg) rotateX(2deg);
  transform-origin: right center;
  animation: settle 1.2s cubic-bezier(.2, .8, .2, 1) both;
}
.scene, .url { opacity: 0; animation: show var(--len) linear infinite both; animation-delay: calc(var(--i) * var(--slot)) }
.scene { animation-name: push }
.chip { animation: lit var(--len) linear infinite both; animation-delay: calc(var(--i) * var(--slot)) }
.bar { transform: scaleX(0); transform-origin: left; animation: fill var(--len) linear infinite both; animation-delay: calc(var(--i) * var(--slot)) }

@keyframes push {
  0% { opacity: 0; transform: scale(1.02) }
  3% { opacity: 1 }
  25% { opacity: 1 }
  28%, 100% { opacity: 0; transform: scale(1.14) }
}
@keyframes show {
  0% { opacity: 0 }
  3%, 25% { opacity: 1 }
  28%, 100% { opacity: 0 }
}
@keyframes lit {
  0%, 25% { color: #fff; background: rgb(255 255 255 / .12) }
  28%, 100% { color: rgb(255 255 255 / .55); background: rgb(255 255 255 / .05) }
}
@keyframes fill {
  0% { transform: scaleX(0); opacity: 1 }
  25% { transform: scaleX(1); opacity: 1 }
  27%, 100% { transform: scaleX(1); opacity: 0 }
}
@keyframes settle { from { opacity: 0; transform: perspective(1600px) rotateY(-16deg) rotateX(4deg) translateY(16px) } }

@media (max-width: 1023px) {
  .frame { transform: none; animation: none }
}
@media (prefers-reduced-motion: reduce) {
  .frame, .scene, .url, .chip, .bar { animation: none }
  .scene:first-of-type, .url:first-child { opacity: 1 }
  .chip:first-child { color: #fff; background: rgb(255 255 255 / .12) }
}
</style>
