<script setup lang="ts">
/**
 * /start — "Start here", first in the navbar. One page that gets a new
 * learner from nothing to lesson one: the concept in a single strip (what
 * you build: Salesforce data, a recipe, a query, a dashboard), then four
 * setup steps down one line, each with the one thing to do — create an
 * Academy account, get a free Salesforce org with CRM Analytics, download the
 * Academy's Salesforce project (only the salesforce folder) and deploy it to
 * your org (commands, with a copy button), start watching. The courses themselves are on /training.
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

// The concept: what every course adds to, left to right.
const CHAIN = [
  { key: 'data', icon: 'i-lucide-database', tone: 'var(--signal)' },
  { key: 'recipe', icon: 'i-lucide-workflow', tone: 'var(--violet)' },
  { key: 'query', icon: 'i-lucide-code-xml', tone: 'var(--pink)' },
  { key: 'dashboard', icon: 'i-lucide-layout-dashboard', tone: 'var(--teal)' }
]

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
  <div>
    <!-- One sentence and one button -->
    <section class="border-b border-(--line) bg-(--card)">
      <div class="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-16">
        <p class="mx-auto flex w-fit items-center gap-2 rounded-full bg-(--ice) px-3 py-1 text-xs font-bold text-(--signal)">
          <UIcon
            name="i-lucide-flag"
            class="size-4"
          />{{ t('nav.main.start') }}
        </p>
        <h1 class="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.02em] text-(--ink) sm:text-5xl">
          {{ t('startPage.title') }}
        </h1>
        <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-(--ink2)">
          {{ t('startPage.lead') }}
        </p>
        <UButton
          href="#setup"
          size="xl"
          class="mt-7"
          trailing-icon="i-lucide-arrow-down"
        >
          {{ t('startPage.begin') }}
        </UButton>
      </div>
    </section>

    <!-- The concept: one chain, left to right -->
    <section class="mx-auto max-w-(--ui-container) px-4 pt-14 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="eyebrow">
          {{ t('startPage.concept.eyebrow') }}
        </p>
        <h2 class="bp-h2 mt-2">
          {{ t('startPage.concept.title') }}
        </h2>
      </div>
      <ol class="chain mt-10 grid gap-3 md:grid-cols-4 md:gap-0">
        <li
          v-for="(c, i) in CHAIN"
          :key="c.key"
          class="link tone-solid relative flex items-center gap-3 px-6 py-5 max-md:rounded-2xl md:flex-col md:items-start md:gap-2 md:py-7 md:ps-10"
          :class="{ first: i === 0, last: i === CHAIN.length - 1 }"
          :style="{ '--tone': c.tone }"
        >
          <UIcon
            :name="c.icon"
            class="size-7 shrink-0"
          />
          <span>
            <span class="block text-lg font-extrabold leading-tight">{{ t(`startPage.concept.${c.key}`) }}</span>
            <span class="block text-sm text-white/85">{{ t(`startPage.concept.${c.key}Text`) }}</span>
          </span>
        </li>
      </ol>
    </section>

    <!-- Setup: four steps down one line -->
    <section
      id="setup"
      class="mx-auto max-w-3xl scroll-mt-24 px-4 py-16 sm:px-6"
    >
      <h2 class="bp-h2 text-center">
        {{ t('startPage.steps.title') }}
      </h2>
      <ol class="mt-10">
        <!-- 1. Academy account -->
        <li class="step">
          <span class="num">1</span>
          <h3 class="step-title">
            {{ t('startPage.steps.account') }}
          </h3>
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
              {{ t('curriculumPage.start.account') }}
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
          <h3 class="step-title">
            {{ t('startPage.steps.org') }}
          </h3>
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
          <h3 class="step-title">
            {{ t('startPage.steps.copy') }}
          </h3>
          <p class="step-text">
            {{ t('startPage.steps.copyText') }}
          </p>
          <div class="mt-3 overflow-hidden rounded-2xl bg-[#06142a] text-start">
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
            ><span class="select-none text-[#7cbeff]">$ </span>{{ c }}</span></code></pre>
          </div>
          <p class="mt-3 text-sm text-(--ink2)">
            {{ t('startPage.steps.copyNote') }}
            <NuxtLink
              :to="localePath('/datasets')"
              class="font-semibold text-(--signal)"
            >{{ t('startPage.steps.copyData') }}</NuxtLink>
          </p>
        </li>

        <!-- 4. Watch -->
        <li class="step">
          <span class="num">4</span>
          <h3 class="step-title">
            {{ t('startPage.steps.watch') }}
          </h3>
          <p class="step-text">
            {{ t('startPage.steps.watchText') }}
          </p>
          <UButton
            :to="localePath('/training')"
            size="lg"
            icon="i-lucide-play"
            class="mt-3"
          >
            {{ t('startPage.toTraining') }}
          </UButton>
        </li>
      </ol>
    </section>
  </div>
</template>

<style scoped>
/* The concept chain: four arrows pointing into each other on wide screens. */
@media (min-width: 48rem) {
  .link { clip-path: polygon(0 0, calc(100% - 1.5rem) 0, 100% 50%, calc(100% - 1.5rem) 100%, 0 100%, 1.5rem 50%); margin-inline-start: -1rem; }
  .link.first { clip-path: polygon(0 0, calc(100% - 1.5rem) 0, 100% 50%, calc(100% - 1.5rem) 100%, 0 100%); margin-inline-start: 0; border-start-start-radius: 1rem; border-end-start-radius: 1rem; padding-inline-start: 1.5rem; }
  .link.last { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 1.5rem 50%); border-start-end-radius: 1rem; border-end-end-radius: 1rem; }
  [dir='rtl'] .link { transform: scaleX(-1); }
  [dir='rtl'] .link > * { transform: scaleX(-1); }
}

/* The setup line: a number on a rail, the step beside it. */
.step { position: relative; padding-inline-start: 4rem; padding-bottom: 2.5rem; }
.step:last-child { padding-bottom: 0; }
.step::before {
  content: '';
  position: absolute;
  inset-inline-start: 1.25rem;
  top: 2.75rem;
  bottom: .25rem;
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
  width: 2.5rem;
  height: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  background: var(--signal);
  color: #fff;
  font-weight: 800;
}
.step-title { font-size: 1.25rem; font-weight: 800; color: var(--ink); line-height: 2.5rem; }
.step-text { color: var(--ink2); max-width: 36rem; }
</style>
