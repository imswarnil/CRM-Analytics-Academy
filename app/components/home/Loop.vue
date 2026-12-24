<script setup lang="ts">
// How one lesson goes: Watch, then Build, then Ship. One strip, three
// numbered cells divided by hairlines; it stacks on phones. No quiz step.
const { t } = useI18n()
const STEPS = [
  { key: 'watch', icon: 'i-lucide-play', tone: 'var(--signal)', title: t('home.v2.watch'), text: t('home.v2.watchText') },
  { key: 'build', icon: 'i-lucide-hammer', tone: 'var(--violet)', title: t('home.v2.build'), text: t('home.v2.buildText') },
  { key: 'ship', icon: 'i-lucide-rocket', tone: 'var(--teal)', title: 'Ship', text: 'Share the dashboard with the people who will use it.' }
]
</script>

<template>
  <ol class="grid divide-y divide-(--line) overflow-hidden rounded-xl border border-(--line) bg-(--card) sm:grid-cols-3 sm:divide-x sm:divide-y-0">
    <li
      v-for="(s, i) in STEPS"
      :key="s.key"
      class="flex gap-4 p-5 sm:block"
      :style="{ '--tone': s.tone }"
    >
      <span class="flex flex-none items-center gap-3 sm:justify-between">
        <span class="tone-fill flex size-9 items-center justify-center rounded-md">
          <UIcon
            :name="s.icon"
            class="size-[1.125rem]"
          />
        </span>
        <span class="mono-label bp-num max-sm:hidden">Step {{ i + 1 }}</span>
      </span>
      <span class="block min-w-0 sm:mt-4">
        <span class="bp-h3 block">{{ s.title }}</span>
        <span class="bp-small mt-1 block">{{ s.text }}</span>
      </span>
    </li>
  </ol>
</template>
