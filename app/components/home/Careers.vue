<script setup lang="ts">
// Where the Academy leads: the Salesforce roles this skill is used in, drawn
// as a staircase — each step a role, a little higher than the last. Job
// titles and one line on the work; no pay figures.
const { t } = useI18n()
const localePath = useLocalePath()
const ROLES = [
  { key: 'analyst', icon: 'i-lucide-chart-pie', tone: 'var(--sky)' },
  { key: 'developer', icon: 'i-lucide-code-xml', tone: 'var(--signal)' },
  { key: 'consultant', icon: 'i-lucide-handshake', tone: 'var(--violet)' },
  { key: 'revops', icon: 'i-lucide-trending-up', tone: 'var(--teal)' }
]
</script>

<template>
  <section class="border-y border-(--line) bg-(--card)">
    <div class="mx-auto max-w-(--ui-container) px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div class="reveal flex flex-wrap items-end justify-between gap-4">
        <div class="max-w-2xl">
          <p class="eyebrow">
            {{ t('home.careers.eyebrow') }}
          </p>
          <h2 class="bp-h2 mt-3">
            {{ t('home.careers.title') }}
          </h2>
          <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
            {{ t('home.careers.lead') }}
          </p>
        </div>
        <UButton
          :to="localePath('/start')"
          size="lg"
          trailing-icon="i-lucide-arrow-right"
        >
          {{ t('nav.main.start') }}
        </UButton>
      </div>

      <ol class="stairs reveal mt-12 grid gap-3 md:grid-cols-4 md:items-end md:gap-0">
        <li
          v-for="(r, i) in ROLES"
          :key="r.key"
          class="step tone-solid flex flex-col justify-between gap-6 p-5 max-md:rounded-2xl"
          :style="{ '--tone': r.tone, '--rise': i }"
        >
          <UIcon
            :name="r.icon"
            class="size-8"
          />
          <span>
            <span class="block text-lg font-extrabold leading-tight">{{ t(`home.careers.${r.key}`) }}</span>
            <span class="mt-1 block text-sm text-white/85">{{ t(`home.careers.${r.key}Text`) }}</span>
          </span>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
/* Each step stands a little taller than the one before it. */
@media (min-width: 48rem) {
  .step { min-height: calc(11rem + var(--rise) * 2.75rem); }
  .step:first-child { border-start-start-radius: 1rem; border-end-start-radius: 1rem; }
  .step:last-child { border-start-end-radius: 1rem; border-end-end-radius: 1rem; }
  .step + .step { border-start-start-radius: 1rem; }
}
</style>
