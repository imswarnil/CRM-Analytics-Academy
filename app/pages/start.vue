<script setup lang="ts">
import { PLAN_SECTIONS } from '~/data/curriculum'

/**
 * /start — "Start here", first in the navbar. One short header, then four
 * setup steps down one line: create an Academy account, get a free Salesforce
 * org with CRM Analytics, download the Academy's Salesforce project (only the
 * salesforce folder) and deploy it to your org (commands, with a copy button),
 * start watching. The plan itself is on /training.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const { isSignedIn } = useAuth()

const title = computed(() => t('startPage.seo.title'))
const description = computed(() => t('startPage.seo.description'))
useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: t('startPage.title'), description: t('startPage.lead'), headline: t('nav.main.start') })
usePageSchema(() => ({
  name: title.value,
  description: description.value,
  type: 'WebPage',
  extra: [{
    '@type': 'HowTo',
    'name': t('startPage.title'),
    'step': ['account', 'org', 'copy', 'watch'].map((k, i) => ({ '@type': 'HowToStep', 'position': i + 1, 'name': t(`startPage.steps.${k}`), 'text': t(`startPage.steps.${k}Text`) }))
  }]
}))

const first = PLAN_SECTIONS[0]!
const firstPath = `/training/${first.slug}/${first.lessons[0]!.slug}`

// A Developer Edition org that already has CRM Analytics switched on.
const ORG_SIGNUP = 'https://trailhead.salesforce.com/promo/orgs/analytics-de'
// Only the salesforce folder is downloaded (a sparse checkout), not the site.
const COMMANDS = [
  `git clone --depth 1 --filter=blob:none --sparse ${SITE.github}.git academy`,
  'cd academy',
  'git sparse-checkout set salesforce',
  'cd salesforce',
  'sf org login web --alias my-org --set-default',
  'sf project deploy start'
]
const copied = ref(false)
async function copyCommands() {
  await navigator.clipboard.writeText(COMMANDS.join('\n'))
  copied.value = true
  setTimeout(() => {
    copied.value = false
  }, 2000)
}
</script>

<template>
  <div class="bg-(--paper)">
    <header class="border-b border-(--line) bg-(--card)">
      <div class="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <p class="eyebrow">
          {{ t('nav.main.start') }}
        </p>
        <h1 class="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-(--ink) sm:text-4xl">
          {{ t('startPage.title') }}
        </h1>
        <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
          {{ t('startPage.lead') }}
        </p>
      </div>
    </header>

    <!-- Setup: four steps down one line -->
    <ol class="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <!-- 1. Academy account -->
      <li class="step">
        <span class="num">1</span>
        <h2 class="step-title">
          {{ t('startPage.steps.account') }}
        </h2>
        <p class="step-text">
          {{ t('startPage.steps.accountText') }}
        </p>
        <ClientOnly>
          <UButton
            v-if="!isSignedIn"
            :to="localePath('/sign-up')"
            icon="i-lucide-user-plus"
            class="mt-3"
          >
            Create a free account
          </UButton>
          <p
            v-else
            class="mt-3 flex items-center gap-2 text-sm font-bold text-(--leaf)"
          >
            <UIcon
              name="i-lucide-circle-check-big"
              class="size-5"
            />{{ t('startPage.steps.accountDone') }}
          </p>
        </ClientOnly>
      </li>

      <!-- 2. A Salesforce org of your own -->
      <li class="step">
        <span class="num">2</span>
        <h2 class="step-title">
          {{ t('startPage.steps.org') }}
        </h2>
        <p class="step-text">
          {{ t('startPage.steps.orgText') }}
        </p>
        <UButton
          :to="ORG_SIGNUP"
          target="_blank"
          rel="noopener"
          color="neutral"
          variant="outline"
          icon="i-lucide-cloud"
          trailing-icon="i-lucide-arrow-up-right"
          class="mt-3"
        >
          {{ t('startPage.steps.orgCta') }}
        </UButton>
      </li>

      <!-- 3. The Academy's project, and your org connected to it -->
      <li class="step">
        <span class="num">3</span>
        <h2 class="step-title">
          {{ t('startPage.steps.copy') }}
        </h2>
        <p class="step-text">
          {{ t('startPage.steps.copyText') }}
        </p>
        <div class="mt-3 overflow-hidden rounded-2xl bg-(--navy) text-start">
          <div class="flex items-center justify-between border-b border-white/10 px-4 py-2">
            <span class="flex items-center gap-2 text-xs font-semibold text-white/70">
              <UIcon
                name="i-lucide-terminal"
                class="size-4"
              />Terminal
            </span>
            <button
              type="button"
              class="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-white hover:bg-white/20"
              @click="copyCommands"
            >
              <UIcon
                :name="copied ? 'i-lucide-check' : 'i-lucide-copy'"
                class="size-3.5"
              />{{ copied ? t('startPage.steps.copied') : t('startPage.steps.copyBtn') }}
            </button>
          </div>
          <pre
            class="overflow-x-auto p-4 font-mono text-[13px] leading-7 text-white/90"
            dir="ltr"
          ><code><span
            v-for="c in COMMANDS"
            :key="c"
            class="block"
          ><span class="select-none text-white/50">$ </span>{{ c }}</span></code></pre>
        </div>
        <p class="mt-3 text-sm text-(--ink2)">
          {{ t('startPage.steps.copyNote') }}
          <NuxtLink
            :to="localePath('/datasets')"
            class="font-semibold text-(--signal) hover:underline"
          >{{ t('startPage.steps.copyData') }}</NuxtLink>
        </p>
      </li>

      <!-- 4. Watch -->
      <li class="step">
        <span class="num">4</span>
        <h2 class="step-title">
          {{ t('startPage.steps.watch') }}
        </h2>
        <p class="step-text">
          {{ t('startPage.steps.watchText') }}
        </p>
        <div class="mt-3 flex flex-wrap gap-3">
          <UButton
            :to="localePath(firstPath)"
            size="lg"
            icon="i-lucide-play"
          >
            Start lesson 1
          </UButton>
          <UButton
            :to="localePath('/training')"
            size="lg"
            color="neutral"
            variant="outline"
          >
            See the whole plan
          </UButton>
        </div>
      </li>
    </ol>
  </div>
</template>

<style scoped>
/* The setup line: a number on a rail, the step beside it. */
.step { position: relative; padding-inline-start: 3.25rem; padding-bottom: 2.5rem; }
.step:last-child { padding-bottom: 0; }
.step::before {
  content: '';
  position: absolute;
  inset-inline-start: 1rem;
  top: 2.5rem;
  bottom: .5rem;
  width: 2px;
  margin-inline-start: -1px;
  background: var(--line);
}
.step:last-child::before { display: none; }
.num {
  position: absolute;
  inset-inline-start: 0;
  top: 0;
  display: flex;
  width: 2rem;
  height: 2rem;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: var(--signal);
  color: var(--card);
  font-size: .875rem;
  font-weight: 800;
}
.step-title { font-size: 1.125rem; font-weight: 800; color: var(--ink); line-height: 1.4; padding-top: .2rem; }
.step-text { margin-top: .25rem; color: var(--ink2); max-width: 36rem; }
</style>
