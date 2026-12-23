<script setup lang="ts">
/**
 * The home page's content-marketing band: the free, open, top-of-funnel work
 * that teaches before anyone signs up — the YouTube channel on one side, the
 * free library (interview questions, practice exams, one-page notes, curated
 * resources) on the other. Every card is a real route; nothing fetches here.
 */
const { t } = useI18n()
const localePath = useLocalePath()

const CARDS = [
  { key: 'notes', icon: 'i-lucide-notebook-pen', to: '/notes', external: false },
  { key: 'datasets', icon: 'i-lucide-database', to: '/datasets', external: false },
  { key: 'resources', icon: 'i-lucide-library-big', to: '/resources', external: false },
  { key: 'github', icon: 'i-simple-icons-github', to: SITE.github, external: true }
] as const
</script>

<template>
  <section class="border-y border-(--line) bg-(--card)">
    <div class="mx-auto max-w-(--ui-container) px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div class="reveal max-w-2xl">
        <p class="eyebrow">
          {{ t('home.learn.eyebrow') }}
        </p>
        <h2 class="bp-h2 mt-3">
          {{ t('home.learn.title') }}
        </h2>
        <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
          {{ t('home.learn.lead') }}
        </p>
      </div>

      <div class="mt-10 grid gap-4 lg:grid-cols-5">
        <!-- YouTube feature -->
        <a
          :href="SITE.youtube"
          target="_blank"
          rel="noopener"
          class="yt reveal group relative flex flex-col justify-between overflow-hidden rounded-[10px] bg-(--navy) p-6 text-white sm:p-8 lg:col-span-3"
        >
          <div
            class="hero-grid pointer-events-none absolute inset-0 opacity-70"
            aria-hidden="true"
          />
          <div class="relative">
            <span class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[.09em] text-blueprint-200">
              <UIcon
                name="i-simple-icons-youtube"
                class="size-4 text-[#FF4D4D]"
              />{{ t('home.learn.yt.tag') }}
            </span>
            <h3 class="mt-5 max-w-sm text-2xl font-bold leading-tight tracking-tight">
              {{ t('home.learn.yt.title') }}
            </h3>
            <p class="mt-2 max-w-sm text-white/70">
              {{ t('home.learn.yt.text') }}
            </p>
          </div>

          <!-- a play surface, drawn -->
          <div class="relative mt-6 flex items-center gap-4">
            <span class="play flex size-14 shrink-0 items-center justify-center rounded-full bg-white text-(--navy) shadow-lg">
              <UIcon
                name="i-lucide-play"
                class="size-6 translate-x-0.5 fill-current"
              />
            </span>
            <span class="inline-flex items-center gap-1.5 font-semibold text-white">
              {{ t('home.learn.yt.cta') }}
              <UIcon
                name="i-lucide-arrow-up-right"
                class="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </span>
          </div>
        </a>

        <!-- free library -->
        <ul class="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          <li
            v-for="(c, i) in CARDS"
            :key="c.key"
            class="reveal"
            :style="{ '--i': i }"
          >
            <NuxtLink
              :to="c.external ? c.to : localePath(c.to)"
              :target="c.external ? '_blank' : undefined"
              :rel="c.external ? 'noopener' : undefined"
              class="lib group flex h-full flex-col rounded-[10px] border border-(--line) bg-(--paper) p-5"
            >
              <span class="flex size-11 items-center justify-center rounded-[8px] bg-(--ice) text-(--signal) transition-colors group-hover:bg-(--signal) group-hover:text-white">
                <UIcon
                  :name="c.icon"
                  class="size-5"
                />
              </span>
              <span class="mt-4 flex items-center gap-1.5 font-bold leading-snug text-(--ink) group-hover:text-(--signal)">
                {{ t(`home.learn.cards.${c.key}.title`) }}
              </span>
              <span class="mt-1 text-sm leading-relaxed text-(--ink2)">
                {{ t(`home.learn.cards.${c.key}.text`) }}
              </span>
              <span class="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-(--signal)">
                {{ t('home.learn.open') }}
                <UIcon
                  name="i-lucide-arrow-right"
                  class="size-3.5 transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero-grid {
  background-image: linear-gradient(rgb(124 190 255 / .1) 1px, transparent 1px), linear-gradient(90deg, rgb(124 190 255 / .1) 1px, transparent 1px);
  background-size: 40px 40px;
  mask-image: radial-gradient(ellipse at 80% 20%, #000 10%, transparent 70%);
}
.yt { transition: transform .25s cubic-bezier(.2, .8, .2, 1), box-shadow .25s }
.yt:hover { transform: translateY(-2px); box-shadow: 0 20px 40px -24px rgb(0 10 30 / .8) }
.play { transition: transform .25s cubic-bezier(.2, .8, .2, 1) }
.yt:hover .play { transform: scale(1.08) }
.lib { transition: transform .25s cubic-bezier(.2, .8, .2, 1), border-color .25s, box-shadow .25s }
.lib:hover { transform: translateY(-2px); border-color: var(--signal); box-shadow: 0 12px 28px -16px rgb(3 45 96 / .4) }
</style>
