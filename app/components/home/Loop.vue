<script setup lang="ts">
// How one lesson goes, as a single line you can follow with a finger:
// Watch, then Build, then Check, joined by a track with a dot that travels
// along it. Three words and three short lines; no cards. Stacks on phones.
const { t } = useI18n()
const STEPS = [
  { key: 'watch', icon: 'i-lucide-play', tone: 'var(--signal)' },
  { key: 'build', icon: 'i-lucide-hammer', tone: 'var(--violet)' },
  { key: 'check', icon: 'i-lucide-check', tone: 'var(--leaf)' }
]
</script>

<template>
  <ol class="loop relative grid gap-8 sm:grid-cols-3 sm:gap-6">
    <li
      v-for="(s, i) in STEPS"
      :key="s.key"
      class="relative flex items-start gap-4 sm:block sm:text-center"
      :style="{ '--tone': s.tone }"
    >
      <span class="dot tone-solid relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full ring-8 ring-(--paper) sm:mx-auto">
        <UIcon
          :name="s.icon"
          class="size-7"
        />
      </span>
      <span class="block sm:mt-4">
        <span class="block text-xs font-bold tabular-nums text-(--tone)">{{ i + 1 }}</span>
        <span class="block text-2xl font-extrabold tracking-[-0.01em] text-(--ink)">{{ t(`home.v2.${s.key}`) }}</span>
        <span class="mx-auto mt-1 block max-w-[16rem] text-sm leading-relaxed text-(--ink2)">{{ t(`home.v2.${s.key}Text`) }}</span>
      </span>
    </li>
  </ol>
</template>

<style scoped>
/* The track behind the three dots, and the dot that runs along it. */
@media (min-width: 40rem) {
  .loop::before {
    content: '';
    position: absolute;
    top: 2rem;
    inset-inline: 16.66%;
    height: 3px;
    margin-top: -1.5px;
    border-radius: 3px;
    background: linear-gradient(90deg, var(--signal), var(--violet), var(--leaf));
    opacity: .35;
  }
  .loop::after {
    content: '';
    position: absolute;
    top: 2rem;
    left: 16.66%;
    width: .75rem;
    height: .75rem;
    margin: -.375rem;
    border-radius: 50%;
    background: var(--signal);
    animation: run 4s ease-in-out infinite;
  }
}
@keyframes run {
  0%, 10% { left: 16.66%; background: var(--signal); }
  45%, 55% { left: 50%; background: var(--violet); }
  90%, 100% { left: 83.33%; background: var(--leaf); }
}
@media (prefers-reduced-motion: reduce) { .loop::after { display: none; } }
</style>
