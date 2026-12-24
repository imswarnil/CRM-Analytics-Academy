<script setup lang="ts">
import data from '~/data/companies.json'

// Real organisations only, each with the public source that names CRM
// Analytics (or its older names, Tableau CRM / Einstein Analytics / Wave):
// app/data/companies.json. One panel, a row per kind (uses it, hires for it,
// builds it for clients); each name is a tag that opens its source.
const { t } = useI18n()
type Kind = 'uses' | 'hires' | 'partner'
const GROUPS: { kind: Kind, icon: string, tone: string }[] = [
  { kind: 'uses', icon: 'i-lucide-chart-column', tone: 'var(--signal)' },
  { kind: 'hires', icon: 'i-lucide-briefcase', tone: 'var(--violet)' },
  { kind: 'partner', icon: 'i-lucide-handshake', tone: 'var(--teal)' }
]
const groups = GROUPS.map(g => ({
  ...g,
  rows: (data.companies as { name: string, kind: string, industry: string, icon?: string, evidence: { url: string }[] }[]).filter(c => c.kind === g.kind).map(c => ({ name: c.name, industry: c.industry, icon: c.icon, url: c.evidence[0]?.url }))
}))
</script>

<template>
  <section class="mx-auto max-w-(--ui-container) px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
    <div class="reveal max-w-2xl">
      <p class="eyebrow">
        {{ t('home.companies.eyebrow') }}
      </p>
      <h2 class="bp-h2 mt-2">
        {{ t('home.companies.title') }}
      </h2>
      <p class="bp-lead mt-3">
        {{ t('home.companies.lead') }}
      </p>
    </div>
    <dl class="reveal mt-6 divide-y divide-(--line) rounded-xl border border-(--line) bg-(--card)">
      <div
        v-for="g in groups"
        :key="g.kind"
        class="grid gap-3 p-4 sm:p-5 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-6"
        :style="{ '--tone': g.tone }"
      >
        <dt class="flex items-center gap-2 self-start text-sm font-semibold text-(--ink) md:min-h-8">
          <UIcon
            :name="g.icon"
            class="size-4 flex-none text-(--tone)"
          />{{ t(`home.companies.${g.kind}`) }}
          <span class="bp-num text-xs font-medium text-(--ink2)">{{ g.rows.length }}</span>
        </dt>
        <dd>
          <ul class="flex flex-wrap gap-1.5">
            <li
              v-for="c in g.rows"
              :key="c.name"
            >
              <a
                :href="c.url"
                target="_blank"
                rel="noopener nofollow"
                :title="c.industry"
                class="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-(--line) bg-(--paper) px-3 text-sm font-medium text-(--ink) transition-colors hover:border-(--tone) hover:text-(--tone)"
              ><UIcon
                v-if="c.icon"
                :name="c.icon"
                class="size-3.5"
              />{{ c.name }}<UIcon
                name="i-lucide-arrow-up-right"
                class="size-3.5 opacity-50"
              /></a>
            </li>
          </ul>
        </dd>
      </div>
    </dl>
  </section>
</template>
