<script setup lang="ts">
import { DASHBOARDS, DASHBOARD_CATEGORIES, type DashboardCategory } from '~/data/dashboards'

// A catalogue of the dashboards you build in the course, grouped into
// go-to-market and generic/reusable, each with the steps to build it and where
// AI helps. Static, prerendered; the specs are data (English), the chrome i18n.
const { t } = useI18n()
const localePath = useLocalePath()
const title = computed(() => t('dashboardsPage.title'))
const description = computed(() => t('dashboardsPage.lead'))

useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: title.value, description: description.value })

const byCat = (cat: DashboardCategory) => DASHBOARDS.filter(d => d.category === cat)

usePageSchema(() => ({
  name: title.value,
  description: description.value,
  type: 'CollectionPage',
  extra: [{
    '@type': 'ItemList',
    'itemListElement': DASHBOARDS.map((d, i) => ({ '@type': 'ListItem', 'position': i + 1, 'name': d.title }))
  }]
}))
</script>

<template>
  <div>
    <!-- Header -->
    <section class="relative overflow-hidden bg-(--navy) text-white">
      <div
        class="graph-paper-navy pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <div class="relative mx-auto max-w-(--ui-container) px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p class="eyebrow text-blueprint-200">
          {{ t('dashboardsPage.eyebrow') }}
        </p>
        <h1 class="mt-3 max-w-3xl text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
          {{ t('dashboardsPage.title') }}
        </h1>
        <p class="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-white/70">
          {{ t('dashboardsPage.lead') }}
        </p>
        <div class="mt-6 flex flex-wrap gap-2 text-sm font-semibold">
          <span
            v-for="c in DASHBOARD_CATEGORIES"
            :key="c.key"
            class="flex items-center gap-2 rounded-[6px] border border-white/15 bg-white/5 px-3 py-2"
          >
            <UIcon
              :name="c.icon"
              class="size-4 text-blueprint-200"
            />{{ t(`dashboardsPage.cat.${c.key}`) }}
            <span class="text-white/40">{{ byCat(c.key).length }}</span>
          </span>
        </div>
      </div>
    </section>

    <!-- Catalogue, by category -->
    <section
      v-for="c in DASHBOARD_CATEGORIES"
      :key="c.key"
      class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div class="flex items-center gap-3">
        <span class="flex size-10 items-center justify-center rounded-[8px] bg-(--ice) text-(--signal)">
          <UIcon
            :name="c.icon"
            class="size-5"
          />
        </span>
        <div>
          <h2 class="bp-h3">
            {{ t(`dashboardsPage.cat.${c.key}`) }}
          </h2>
          <p class="text-sm text-(--ink2)">
            {{ t(`dashboardsPage.catDesc.${c.key}`) }}
          </p>
        </div>
      </div>

      <ul class="mt-8 grid gap-5 lg:grid-cols-2">
        <li
          v-for="d in byCat(c.key)"
          :key="d.id"
          class="flex flex-col rounded-[10px] border border-(--line) bg-(--card) p-6"
        >
          <div class="flex items-start justify-between gap-3">
            <span class="flex size-11 items-center justify-center rounded-[8px] bg-(--ice) text-(--signal)">
              <UIcon
                :name="d.icon"
                class="size-5"
              />
            </span>
            <span class="mono-label rounded-full border border-(--line) px-2.5 py-1 text-(--ink2)">{{ d.level }}</span>
          </div>
          <h3 class="mt-4 text-lg font-bold text-(--ink)">
            {{ d.title }}
          </h3>
          <p class="mt-1 text-sm leading-relaxed text-(--ink2)">
            {{ d.blurb }}
          </p>

          <p class="mt-4 mono-label text-(--label)">
            {{ t('dashboardsPage.uses') }}
          </p>
          <div class="mt-1.5 flex flex-wrap gap-1.5">
            <span
              v-for="u in d.uses"
              :key="u"
              class="rounded-full bg-(--paper) px-2.5 py-0.5 text-xs font-medium text-(--ink)"
            >{{ u }}</span>
          </div>

          <p class="mt-4 mono-label text-(--label)">
            {{ t('dashboardsPage.build') }}
          </p>
          <ol class="mt-2 space-y-1.5">
            <li
              v-for="(s, i) in d.steps"
              :key="i"
              class="flex gap-2.5 text-sm text-(--ink)"
            >
              <span class="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-(--navy) text-[11px] font-bold text-white">{{ i + 1 }}</span>
              <span class="leading-snug">{{ s }}</span>
            </li>
          </ol>

          <p class="mt-4 flex items-start gap-2 rounded-[6px] bg-(--ice) px-3 py-2 text-sm text-(--ink)">
            <UIcon
              name="i-lucide-sparkles"
              class="mt-0.5 size-4 shrink-0 text-(--signal)"
            />
            <span>{{ d.ai }}</span>
          </p>
        </li>
      </ul>
    </section>

    <!-- CTA -->
    <section class="border-t border-(--line) bg-(--card)">
      <div class="mx-auto max-w-(--ui-container) px-4 py-16 text-center sm:px-6 lg:px-8">
        <h2 class="bp-h2">
          {{ t('dashboardsPage.ctaTitle') }}
        </h2>
        <UButton
          :to="localePath('/course')"
          size="xl"
          trailing-icon="i-lucide-arrow-right"
          class="mt-6"
        >
          {{ t('dashboardsPage.cta') }}
        </UButton>
      </div>
    </section>
  </div>
</template>
