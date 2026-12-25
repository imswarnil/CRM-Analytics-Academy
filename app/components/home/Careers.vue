<script setup lang="ts">
// Where the Academy leads: the Salesforce roles this skill is used in. The
// title on the left, the four roles as a plain list on the right, each under
// a rule in its own colour. Job titles and one line on the work; no pay.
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
    <div class="mx-auto grid max-w-(--ui-container) gap-8 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-12 lg:px-8">
      <div class="reveal">
        <p class="eyebrow">
          {{ t('home.careers.eyebrow') }}
        </p>
        <h2 class="bp-h2 mt-2">
          {{ t('home.careers.title') }}
        </h2>
        <p class="bp-lead mt-3">
          {{ t('home.careers.lead') }}
        </p>
        <UButton
          :to="`${localePath('/training')}#start-here`"
          class="mt-5"
          trailing-icon="i-lucide-arrow-right"
        >
          {{ t('nav.main.start') }}
        </UButton>
      </div>

      <ol class="reveal grid content-start gap-x-8 gap-y-6 sm:grid-cols-2">
        <li
          v-for="r in ROLES"
          :key="r.key"
          class="flex gap-3 border-t-2 border-(--tone) pt-4"
          :style="{ '--tone': r.tone }"
        >
          <UIcon
            :name="r.icon"
            class="mt-0.5 size-5 flex-none text-(--tone)"
          />
          <span class="min-w-0">
            <span class="bp-h3 block">{{ t(`home.careers.${r.key}`) }}</span>
            <span class="bp-small mt-1 block">{{ t(`home.careers.${r.key}Text`) }}</span>
          </span>
        </li>
      </ol>
    </div>
  </section>
</template>
