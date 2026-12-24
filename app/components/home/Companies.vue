<script setup lang="ts">
import data from '~/data/companies.json'

// Real organisations only, each with the public source that names CRM
// Analytics (or its older names, Tableau CRM / Einstein Analytics / Wave):
// app/data/companies.json. Each name links to that source, behind a small
// mark: the brand's icon where the icon set has one, else its initial.
const { t } = useI18n()
type Kind = 'uses' | 'hires' | 'partner'
const GROUPS: { kind: Kind, icon: string, tone: string }[] = [
  { kind: 'uses', icon: 'i-lucide-chart-column', tone: 'var(--signal)' },
  { kind: 'hires', icon: 'i-lucide-briefcase', tone: 'var(--violet)' },
  { kind: 'partner', icon: 'i-lucide-handshake', tone: 'var(--teal)' }
]
const groups = GROUPS.map(g => ({
  ...g,
  rows: (data.companies as { name: string, kind: string, industry: string, icon?: string, evidence: { url: string }[] }[]).filter(c => c.kind === g.kind).map(c => ({ name: c.name, industry: c.industry, icon: c.icon, initial: c.name.replace(/^[^A-Za-z]+/, '').slice(0, 1).toUpperCase(), url: c.evidence[0]?.url }))
}))
</script>

<template>
  <section class="mx-auto max-w-(--ui-container) px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
    <div class="reveal max-w-2xl">
      <p class="eyebrow">
        {{ t('home.companies.eyebrow') }}
      </p>
      <h2 class="bp-h2 mt-3">
        {{ t('home.companies.title') }}
      </h2>
      <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
        {{ t('home.companies.lead') }}
      </p>
    </div>
    <div class="mt-10 grid gap-4 lg:grid-cols-3">
      <div
        v-for="g in groups"
        :key="g.kind"
        class="reveal rounded-2xl border border-(--line) bg-(--card) p-5 shadow-(--soft)"
        :style="{ '--tone': g.tone }"
      >
        <p class="flex items-center gap-2.5 font-bold text-(--ink)">
          <span class="tone-fill flex size-9 items-center justify-center rounded-xl">
            <UIcon
              :name="g.icon"
              class="size-5"
            />
          </span>{{ t(`home.companies.${g.kind}`) }}
        </p>
        <ul class="mt-4 flex flex-wrap gap-2">
          <li
            v-for="c in g.rows"
            :key="c.name"
          >
            <a
              :href="c.url"
              target="_blank"
              rel="noopener nofollow"
              :title="c.industry"
              class="inline-flex items-center gap-2 rounded-full border border-(--line) bg-(--paper) py-1 ps-1 pe-3 text-sm font-semibold text-(--ink) transition-colors hover:border-(--tone) hover:text-(--tone)"
            ><span class="tone-fill flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold">
              <UIcon
                v-if="c.icon"
                :name="c.icon"
                class="size-4"
              />
              <template v-else>{{ c.initial }}</template>
            </span>{{ c.name }}<UIcon
              name="i-lucide-arrow-up-right"
              class="size-3.5 opacity-50"
            /></a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
