<script setup lang="ts">
import { ROADMAP } from '~/data/roadmap'

/**
 * /start — "Start here", first in the navbar. What the project is and how to
 * begin, for someone who has never seen it: how one lesson goes (HomeLoop:
 * watch, build, check), the first four steps as one numbered list (the
 * concept, an account, the practice data, lesson one), and three links to
 * read more. The courses themselves are listed on /training.
 */
const { t, locales } = useI18n()
const localePath = useLocalePath()
const { isSignedIn } = useAuth()

const title = computed(() => t('startPage.seo.title'))
const description = computed(() => t('startPage.seo.description'))
useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: t('startPage.title'), description: t('startPage.lead'), headline: t('nav.main.start') })
usePageSchema(() => ({ name: title.value, description: description.value, type: 'WebPage' }))

const steps = computed(() => [
  { key: 'concept', tone: 'var(--sun)', to: localePath('/concept') },
  { key: 'account', tone: 'var(--violet)', to: localePath(isSignedIn.value ? '/dashboard' : '/sign-up') },
  { key: 'data', tone: 'var(--teal)', to: localePath('/datasets') },
  { key: 'lesson', tone: 'var(--signal)', to: localePath('/training') }
])
const more = computed(() => [
  { key: 'concept', icon: 'i-lucide-lightbulb', to: localePath('/concept') },
  { key: 'about', icon: 'i-lucide-user-round', to: localePath('/about') },
  { key: 'pricing', icon: 'i-lucide-tag', to: localePath('/pro') }
])
const facts = computed(() => [
  { n: ROADMAP.length, label: t('curriculumPage.stat.courses') },
  { n: ROADMAP.reduce((n, s) => n + s.lessons, 0), label: t('startPage.lessons') },
  { n: locales.value.length, label: t('curriculumPage.stat.languages') }
])
</script>

<template>
  <div>
    <!-- What this is, in one screen -->
    <section class="hero border-b border-(--line) bg-(--card)">
      <div class="mx-auto grid max-w-(--ui-container) items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1fr)_22rem] lg:px-8">
        <div>
          <p class="eyebrow">
            {{ t('nav.main.start') }}
          </p>
          <h1 class="mt-2 text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-(--ink) sm:text-5xl">
            {{ t('startPage.title') }}
          </h1>
          <p class="mt-4 max-w-xl text-lg leading-relaxed text-(--ink2)">
            {{ t('startPage.lead') }}
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <UButton
              :to="localePath('/training')"
              size="xl"
              icon="i-lucide-circle-play"
            >
              {{ t('startPage.toTraining') }}
            </UButton>
            <ClientOnly>
              <UButton
                v-if="!isSignedIn"
                :to="localePath('/sign-up')"
                size="xl"
                color="neutral"
                variant="outline"
                icon="i-lucide-user-plus"
              >
                {{ t('curriculumPage.start.account') }}
              </UButton>
            </ClientOnly>
          </div>
        </div>
        <ul class="space-y-3 border-s-2 border-(--line) ps-5">
          <li
            v-for="f in facts"
            :key="f.label"
            class="flex items-baseline gap-3"
          >
            <span class="w-12 text-4xl font-extrabold tabular-nums text-(--signal)">{{ f.n }}</span>
            <span class="font-semibold text-(--ink2)">{{ f.label }}</span>
          </li>
        </ul>
      </div>
    </section>

    <!-- The project: one lesson, as a line to follow -->
    <section class="mx-auto max-w-(--ui-container) px-4 pt-14 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <h2 class="bp-h2">
          {{ t('startPage.what.title') }}
        </h2>
        <p class="mt-3 text-(--ink2)">
          {{ t('startPage.what.lead') }}
        </p>
      </div>
      <HomeLoop class="mt-12" />
    </section>

    <!-- The first four steps: one list, top to bottom -->
    <section class="mx-auto max-w-3xl px-4 pt-16 sm:px-6">
      <h2 class="bp-h2 text-center">
        {{ t('startPage.steps.title') }}
      </h2>
      <ol class="mt-8 overflow-hidden rounded-3xl border border-(--line) bg-(--card) shadow-(--soft)">
        <li
          v-for="(st, i) in steps"
          :key="st.key"
          class="border-b border-(--line) last:border-b-0"
        >
          <NuxtLink
            :to="st.to"
            class="group flex items-center gap-4 p-4 transition-colors hover:bg-(--paper) sm:gap-5 sm:p-5"
            :style="{ '--tone': st.tone }"
          >
            <span class="w-8 shrink-0 text-center text-3xl font-extrabold tabular-nums text-(--tone)">{{ i + 1 }}</span>
            <span class="min-w-0 flex-1">
              <span class="block text-lg font-bold text-(--ink)">{{ t(`startPage.steps.${st.key}`) }}</span>
              <span class="block text-sm text-(--ink2)">{{ t(`startPage.steps.${st.key}Text`) }}</span>
            </span>
            <span class="tone-fill flex size-11 shrink-0 items-center justify-center rounded-full transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
              <UIcon
                name="i-lucide-arrow-right"
                class="size-5 rtl:rotate-180"
              />
            </span>
          </NuxtLink>
        </li>
      </ol>
    </section>

    <!-- Read more: three plain links -->
    <nav class="mx-auto flex max-w-3xl flex-wrap justify-center gap-x-8 gap-y-3 px-4 py-12 sm:px-6">
      <NuxtLink
        v-for="m in more"
        :key="m.key"
        :to="m.to"
        class="flex items-center gap-2 font-semibold text-(--ink) hover:text-(--signal)"
      >
        <UIcon
          :name="m.icon"
          class="size-5 text-(--signal)"
        />{{ t(`startPage.more.${m.key}`) }}
      </NuxtLink>
    </nav>
  </div>
</template>

<style scoped>
.hero { background-image: radial-gradient(60rem 20rem at 85% 0%, color-mix(in srgb, var(--signal) 10%, transparent), transparent); }
</style>
