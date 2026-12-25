<script setup lang="ts">
/**
 * "Start here": the one-time setup, as the first block of /training. Four
 * steps in a row — an Academy account, a free Salesforce org with CRM
 * Analytics, the Academy's Salesforce project deployed to it (the commands
 * unfold, with a copy button), then lesson one. /start redirects here.
 */
const props = defineProps<{
  /** The first lesson of the plan. */
  firstPath: string
}>()
const { t } = useI18n()
const localePath = useLocalePath()
const { isSignedIn } = useAuth()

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

const steps = [
  { key: 'account', icon: 'i-lucide-user-plus', tone: 'signal' },
  { key: 'org', icon: 'i-lucide-cloud', tone: 'sky' },
  { key: 'copy', icon: 'i-lucide-terminal', tone: 'violet' },
  { key: 'watch', icon: 'i-lucide-circle-play', tone: 'teal' }
] as const

useJsonLd([{
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  'name': t('startPage.title'),
  'description': t('startPage.lead'),
  'step': steps.map((s, i) => ({ '@type': 'HowToStep', 'position': i + 1, 'name': t(`startPage.steps.${s.key}`), 'text': t(`startPage.steps.${s.key}Text`) }))
}])
</script>

<template>
  <section
    id="start-here"
    class="scroll-mt-24"
    aria-labelledby="start-here-title"
  >
    <div class="flex items-center gap-4">
      <span class="flex size-12 flex-none items-center justify-center rounded-2xl bg-(--signal) text-white">
        <UIcon
          name="i-lucide-flag"
          class="size-6"
        />
      </span>
      <div class="min-w-0">
        <p class="text-xs font-bold uppercase tracking-[.08em] text-(--signal)">
          {{ t('nav.main.start') }}
        </p>
        <h2
          id="start-here-title"
          class="text-xl font-extrabold tracking-[-0.01em] text-(--ink) sm:text-2xl"
        >
          {{ t('startPage.title') }}
        </h2>
      </div>
      <p class="ms-auto hidden items-center gap-1.5 text-sm font-semibold text-(--ink2) sm:flex">
        <UIcon
          name="i-lucide-clock"
          class="size-4"
        />{{ t('startPage.time') }}
      </p>
    </div>

    <ol class="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <li
        v-for="(s, i) in steps"
        :key="s.key"
        class="flex flex-col rounded-2xl border border-(--line) bg-(--card) p-4"
        :style="{ '--tone': `var(--${s.tone})` }"
      >
        <div class="flex items-center gap-2.5">
          <span class="tone-fill flex size-9 flex-none items-center justify-center rounded-xl">
            <UIcon
              :name="s.icon"
              class="size-[1.125rem]"
            />
          </span>
          <span class="text-xs font-bold uppercase tracking-[.08em] text-(--label)">{{ t('startPage.step', { n: i + 1 }) }}</span>
        </div>
        <h3 class="mt-3 text-[0.9375rem] font-bold leading-snug text-(--ink)">
          {{ t(`startPage.steps.${s.key}`) }}
        </h3>
        <p class="mt-1 flex-1 text-sm leading-relaxed text-(--ink2)">
          {{ t(`startPage.steps.${s.key}Text`) }}
        </p>

        <div class="mt-3">
          <ClientOnly v-if="s.key === 'account'">
            <UButton
              v-if="!isSignedIn"
              :to="localePath('/sign-up')"
              icon="i-lucide-user-plus"
              size="sm"
            >
              {{ t('startPage.steps.accountCta') }}
            </UButton>
            <p
              v-else
              class="flex items-center gap-1.5 text-sm font-bold text-(--leaf)"
            >
              <UIcon
                name="i-lucide-circle-check-big"
                class="size-4"
              />{{ t('startPage.steps.accountDone') }}
            </p>
            <template #fallback>
              <div class="h-8" />
            </template>
          </ClientOnly>
          <UButton
            v-else-if="s.key === 'org'"
            :to="ORG_SIGNUP"
            target="_blank"
            rel="noopener"
            color="neutral"
            variant="outline"
            size="sm"
            trailing-icon="i-lucide-arrow-up-right"
          >
            {{ t('startPage.steps.orgCta') }}
          </UButton>
          <UButton
            v-else-if="s.key === 'copy'"
            :to="localePath('/datasets')"
            color="neutral"
            variant="outline"
            size="sm"
            icon="i-lucide-database"
          >
            {{ t('startPage.steps.copyData') }}
          </UButton>
          <UButton
            v-else
            :to="localePath(props.firstPath)"
            size="sm"
            icon="i-lucide-play"
          >
            {{ t('startPage.steps.watchCta') }}
          </UButton>
        </div>
      </li>
    </ol>

    <!-- Step 3's commands: folded away until someone needs them. -->
    <details class="group mt-3 overflow-hidden rounded-2xl border border-(--line) bg-(--card)">
      <summary class="flex cursor-pointer list-none items-center gap-3 px-4 py-3 text-sm font-bold text-(--ink) hover:bg-(--paper)">
        <UIcon
          name="i-lucide-terminal"
          class="size-4 flex-none text-(--violet)"
        />
        <span class="min-w-0 flex-1">{{ t('startPage.steps.commands') }}</span>
        <UIcon
          name="i-lucide-chevron-down"
          class="size-4 flex-none text-(--ink2) transition-transform group-open:rotate-180"
        />
      </summary>
      <div class="border-t border-(--line) bg-(--paper) p-4">
        <div class="flex items-center justify-between gap-3">
          <p class="text-sm text-(--ink2)">
            {{ t('startPage.steps.copyNote') }}
          </p>
          <UButton
            :icon="copied ? 'i-lucide-check' : 'i-lucide-copy'"
            color="neutral"
            variant="outline"
            size="xs"
            class="flex-none"
            @click="copyCommands"
          >
            {{ copied ? t('startPage.steps.copied') : t('startPage.steps.copyBtn') }}
          </UButton>
        </div>
        <pre
          class="mt-3 overflow-x-auto rounded-xl border border-(--line) bg-(--card) p-4 font-mono text-[13px] leading-7 text-(--ink)"
          dir="ltr"
        ><code><span
          v-for="c in COMMANDS"
          :key="c"
          class="block"
        ><span class="select-none text-(--x)">$ </span>{{ c }}</span></code></pre>
      </div>
    </details>
  </section>
</template>

<style scoped>
summary::-webkit-details-marker { display: none; }
</style>
