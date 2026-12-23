<script setup lang="ts">
// The mental model behind the whole course: CRM Analytics Academy is run like a
// real go-to-market company on Salesforce, and you learn every layer by building
// the business that sells the course you're taking. A static, prerendered page.
const { t } = useI18n()
const localePath = useLocalePath()
const title = computed(() => t('seo.conceptTitle'))
const description = computed(() => t('seo.conceptDesc'))

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})
defineOgImage('Docs', { title: title.value, description: description.value })

const bizPoints = [
  { key: 'crm', icon: 'i-lucide-database' },
  { key: 'data', icon: 'i-lucide-bar-chart-3' },
  { key: 'ai', icon: 'i-lucide-sparkles' },
  { key: 'share', icon: 'i-lucide-shield-check' }
]
const stages = [
  { key: 'attract', icon: 'i-lucide-megaphone' },
  { key: 'qualify', icon: 'i-lucide-filter' },
  { key: 'close', icon: 'i-lucide-handshake' },
  { key: 'retain', icon: 'i-lucide-repeat' }
]
const answers = ['win', 'pipe', 'adopt', 'churn']
const roles = [
  { key: 'rep', icon: 'i-lucide-user' },
  { key: 'manager', icon: 'i-lucide-users' },
  { key: 'exec', icon: 'i-lucide-building-2' }
]
const stack = [
  { key: 'foundation', icon: 'i-lucide-database' },
  { key: 'prep', icon: 'i-lucide-git-merge' },
  { key: 'analytics', icon: 'i-lucide-line-chart' },
  { key: 'activation', icon: 'i-lucide-share-2' }
]
const aiSteps = ['model', 'build', 'validate', 'ship']
const vsItems = ['a', 'b', 'c', 'd']
const glossary = ['dataset', 'recipe', 'lens', 'dashboard', 'saql', 'binding', 'discovery']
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
          {{ t('concept.eyebrow') }}
        </p>
        <h1 class="mt-3 max-w-3xl text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
          {{ t('concept.title') }}
        </h1>
        <p class="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-white/70">
          {{ t('concept.lead') }}
        </p>
        <!-- the four layers, as a flow -->
        <ol class="mt-8 flex flex-wrap items-center gap-2 text-sm font-semibold">
          <template
            v-for="(p, i) in bizPoints"
            :key="p.key"
          >
            <li class="flex items-center gap-2 rounded-[6px] border border-white/15 bg-white/5 px-3 py-2">
              <UIcon
                :name="p.icon"
                class="size-4 text-blueprint-200"
              />{{ t(`concept.layer.${p.key}`) }}
            </li>
            <UIcon
              v-if="i < bizPoints.length - 1"
              name="i-lucide-arrow-right"
              class="size-4 shrink-0 text-white/35"
            />
          </template>
        </ol>
      </div>
    </section>

    <!-- The stack: four layers as strata -->
    <section class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div class="max-w-2xl">
        <p class="eyebrow">
          {{ t('concept.stack.eyebrow') }}
        </p>
        <h2 class="bp-h2 mt-3">
          {{ t('concept.stack.title') }}
        </h2>
        <p class="mt-3 text-(--ink2)">
          {{ t('concept.stack.lead') }}
        </p>
      </div>
      <div class="mt-10 space-y-2">
        <div
          v-for="(l, i) in stack"
          :key="l.key"
          class="flex flex-col gap-3 rounded-[8px] border border-(--line) bg-(--card) p-5 sm:flex-row sm:items-center sm:gap-5"
          :style="{ marginInlineStart: `${i * 1.1}rem` }"
        >
          <div class="flex items-center gap-4">
            <span class="mono-label w-8 text-(--ink2)">0{{ i + 1 }}</span>
            <span class="flex size-11 shrink-0 items-center justify-center rounded-[8px] bg-(--navy) text-white">
              <UIcon
                :name="l.icon"
                class="size-5"
              />
            </span>
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-x-3 gap-y-1">
              <h3 class="font-bold text-(--ink)">
                {{ t(`concept.stack.layers.${l.key}.t`) }}
              </h3>
              <span class="rounded-[4px] bg-(--ice) px-2 py-0.5 text-[0.7rem] font-semibold uppercase tracking-wider text-(--signal)">
                {{ t(`concept.stack.layers.${l.key}.tag`) }}
              </span>
            </div>
            <p class="mt-1 text-sm text-(--ink2)">
              {{ t(`concept.stack.layers.${l.key}.d`) }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- The business -->
    <section class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div class="max-w-2xl">
        <p class="eyebrow">
          {{ t('concept.biz.eyebrow') }}
        </p>
        <h2 class="bp-h2 mt-3">
          {{ t('concept.biz.title') }}
        </h2>
        <p class="mt-3 text-(--ink2)">
          {{ t('concept.biz.lead') }}
        </p>
      </div>
      <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="p in bizPoints"
          :key="p.key"
          class="flex flex-col rounded-[8px] border border-(--line) bg-(--card) p-5"
        >
          <span class="flex size-11 items-center justify-center rounded-[8px] bg-(--ice) text-(--signal)">
            <UIcon
              :name="p.icon"
              class="size-5"
            />
          </span>
          <p class="mt-4 text-sm leading-relaxed text-(--ink)">
            {{ t(`concept.biz.points.${p.key}`) }}
          </p>
        </li>
      </ul>
    </section>

    <!-- The GTM motion -->
    <section class="border-y border-(--line) bg-(--card)">
      <div class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div class="max-w-2xl">
          <p class="eyebrow">
            {{ t('concept.gtm.eyebrow') }}
          </p>
          <h2 class="bp-h2 mt-3">
            {{ t('concept.gtm.title') }}
          </h2>
          <p class="mt-3 text-(--ink2)">
            {{ t('concept.gtm.lead') }}
          </p>
        </div>
        <ol class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li
            v-for="(s, i) in stages"
            :key="s.key"
            class="relative rounded-[8px] border border-(--line) bg-(--paper) p-5"
          >
            <div class="flex items-center justify-between">
              <span class="flex size-10 items-center justify-center rounded-[8px] bg-(--navy) text-white">
                <UIcon
                  :name="s.icon"
                  class="size-5"
                />
              </span>
              <span class="mono-label text-(--ink2)">{{ i + 1 }} / {{ stages.length }}</span>
            </div>
            <h3 class="mt-4 font-bold text-(--ink)">
              {{ t(`concept.gtm.stages.${s.key}.t`) }}
            </h3>
            <p class="mt-1 text-sm text-(--ink2)">
              {{ t(`concept.gtm.stages.${s.key}.d`) }}
            </p>
          </li>
        </ol>
      </div>
    </section>

    <!-- Built with AI: numbered vertical stepper -->
    <section class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div class="max-w-2xl">
        <p class="eyebrow">
          {{ t('concept.ai.eyebrow') }}
        </p>
        <h2 class="bp-h2 mt-3">
          {{ t('concept.ai.title') }}
        </h2>
        <p class="mt-3 text-(--ink2)">
          {{ t('concept.ai.lead') }}
        </p>
      </div>
      <ol class="relative mt-10 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[1.4375rem] before:w-px before:bg-(--line)">
        <li
          v-for="(s, i) in aiSteps"
          :key="s"
          class="relative flex gap-5"
        >
          <span class="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-(--line) bg-(--card) font-bold text-(--signal)">
            {{ i + 1 }}
          </span>
          <div class="pt-1.5">
            <h3 class="font-bold text-(--ink)">
              {{ t(`concept.ai.steps.${s}.t`) }}
            </h3>
            <p class="mt-1 text-sm text-(--ink2)">
              {{ t(`concept.ai.steps.${s}.d`) }}
            </p>
          </div>
        </li>
      </ol>
    </section>

    <!-- Old way vs GTM engineering: compare split -->
    <section class="border-y border-(--line) bg-(--card)">
      <div class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div class="max-w-2xl">
          <p class="eyebrow">
            {{ t('concept.vs.eyebrow') }}
          </p>
          <h2 class="bp-h2 mt-3">
            {{ t('concept.vs.title') }}
          </h2>
        </div>
        <div class="mt-10 grid gap-4 lg:grid-cols-2">
          <div class="rounded-[8px] border border-(--line) bg-(--paper) p-6">
            <p class="mono-label text-(--ink2)">
              {{ t('concept.vs.old.label') }}
            </p>
            <ul class="mt-4 space-y-3">
              <li
                v-for="k in vsItems"
                :key="k"
                class="flex items-start gap-3 text-sm text-(--ink2)"
              >
                <UIcon
                  name="i-lucide-x"
                  class="mt-0.5 size-4 shrink-0 text-(--ink2)"
                />
                {{ t(`concept.vs.old.items.${k}`) }}
              </li>
            </ul>
          </div>
          <div class="rounded-[8px] border border-(--line) bg-(--ice) p-6">
            <p class="mono-label text-(--signal)">
              {{ t('concept.vs.new.label') }}
            </p>
            <ul class="mt-4 space-y-3">
              <li
                v-for="k in vsItems"
                :key="k"
                class="flex items-start gap-3 text-sm font-medium text-(--ink)"
              >
                <UIcon
                  name="i-lucide-check"
                  class="mt-0.5 size-4 shrink-0 text-(--signal)"
                />
                {{ t(`concept.vs.new.items.${k}`) }}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- What analytics answers -->
    <section class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div class="max-w-2xl">
        <p class="eyebrow">
          {{ t('concept.answers.eyebrow') }}
        </p>
        <h2 class="bp-h2 mt-3">
          {{ t('concept.answers.title') }}
        </h2>
      </div>
      <ul class="mt-8 grid gap-4 sm:grid-cols-2">
        <li
          v-for="a in answers"
          :key="a"
          class="flex items-start gap-3 rounded-[8px] border border-(--line) bg-(--card) p-5"
        >
          <UIcon
            name="i-lucide-help-circle"
            class="mt-0.5 size-5 shrink-0 text-(--signal)"
          />
          <p class="font-semibold text-(--ink)">
            {{ t(`concept.answers.items.${a}`) }}
          </p>
        </li>
      </ul>
    </section>

    <!-- The building blocks: definition list -->
    <section class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div class="max-w-2xl">
        <p class="eyebrow">
          {{ t('concept.glossary.eyebrow') }}
        </p>
        <h2 class="bp-h2 mt-3">
          {{ t('concept.glossary.title') }}
        </h2>
        <p class="mt-3 text-(--ink2)">
          {{ t('concept.glossary.lead') }}
        </p>
      </div>
      <dl class="mt-8 grid gap-x-10 sm:grid-cols-2">
        <div
          v-for="g in glossary"
          :key="g"
          class="flex flex-col gap-1 border-b border-(--line) py-4 sm:flex-row sm:gap-5"
        >
          <dt class="font-bold text-(--ink) sm:w-36 sm:shrink-0">
            {{ t(`concept.glossary.terms.${g}.t`) }}
          </dt>
          <dd class="text-sm text-(--ink2)">
            {{ t(`concept.glossary.terms.${g}.d`) }}
          </dd>
        </div>
      </dl>
    </section>

    <!-- Sharing what matters -->
    <section class="border-t border-(--line) bg-(--card)">
      <div class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div class="max-w-2xl">
          <p class="eyebrow">
            {{ t('concept.share.eyebrow') }}
          </p>
          <h2 class="bp-h2 mt-3">
            {{ t('concept.share.title') }}
          </h2>
          <p class="mt-3 text-(--ink2)">
            {{ t('concept.share.lead') }}
          </p>
        </div>
        <ul class="mt-8 grid gap-4 sm:grid-cols-3">
          <li
            v-for="r in roles"
            :key="r.key"
            class="rounded-[8px] border border-(--line) bg-(--paper) p-5"
          >
            <span class="flex size-10 items-center justify-center rounded-full bg-(--ice) text-(--signal)">
              <UIcon
                :name="r.icon"
                class="size-5"
              />
            </span>
            <h3 class="mt-3 font-bold text-(--ink)">
              {{ t(`concept.share.roles.${r.key}.t`) }}
            </h3>
            <p class="mt-1 text-sm text-(--ink2)">
              {{ t(`concept.share.roles.${r.key}.d`) }}
            </p>
          </li>
        </ul>
      </div>
    </section>

    <!-- Close band -->
    <section class="relative overflow-hidden bg-(--navy) text-white">
      <div
        class="graph-paper-navy pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <div class="relative mx-auto max-w-(--ui-container) px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
        <p class="eyebrow text-blueprint-200">
          {{ t('concept.close.eyebrow') }}
        </p>
        <h2 class="mx-auto mt-3 max-w-2xl text-[1.75rem] font-bold leading-tight tracking-[-0.02em] sm:text-3xl">
          {{ t('concept.close.title') }}
        </h2>
        <p class="mx-auto mt-3 max-w-xl text-white/70">
          {{ t('concept.close.lead') }}
        </p>
        <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
          <UButton
            :to="localePath('/course')"
            size="xl"
            trailing-icon="i-lucide-arrow-right"
          >
            {{ t('concept.cta') }}
          </UButton>
          <UButton
            :to="localePath('/hire')"
            size="xl"
            color="neutral"
            variant="ghost"
            icon="i-lucide-briefcase"
            class="text-white ring-1 ring-white/25 hover:bg-white/10"
          >
            {{ t('concept.close.hire') }}
          </UButton>
        </div>
      </div>
    </section>
  </div>
</template>
