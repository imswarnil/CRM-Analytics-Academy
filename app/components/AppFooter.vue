<script setup lang="ts">
/**
 * The footer, slim: one row of links and the two channels, then one line of
 * copyright, legal links and the theme. It also carries what the header
 * leaves out on purpose (datasets, Hire me, GitHub), which keeps those
 * pages link-reachable from every page.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()

const links = computed(() => [
  { label: t('nav.main.start'), to: localePath('/start') },
  { label: t('nav.main.course'), to: localePath('/training') },
  { label: t('nav.datasets'), to: localePath('/datasets') },
  { label: t('nav.pro'), to: localePath('/pro') },
  { label: t('nav.about'), to: localePath('/about') },
  { label: t('nav.hire'), to: localePath('/hire') }
])
const social = [
  { label: 'YouTube', icon: 'i-simple-icons-youtube', to: SITE.youtube },
  { label: 'GitHub', icon: 'i-simple-icons-github', to: SITE.github }
]
</script>

<template>
  <footer class="border-t border-(--line) bg-(--card) text-sm text-(--ink2)">
    <div class="mx-auto max-w-(--ui-container) px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col gap-4 py-5 lg:flex-row lg:items-center lg:gap-8">
        <NuxtLink
          :to="localePath('/')"
          class="shrink-0"
          :aria-label="t('nav.homeAria')"
        >
          <AppLogo />
        </NuxtLink>
        <nav
          class="flex flex-1 flex-wrap items-center gap-x-5 gap-y-1"
          aria-label="Footer"
        >
          <NuxtLink
            v-for="link in links"
            :key="link.to"
            :to="link.to"
            class="flex min-h-8 items-center font-medium text-(--ink2) transition-colors hover:text-(--signal)"
          >
            {{ link.label }}
          </NuxtLink>
        </nav>
        <div class="flex items-center gap-1">
          <a
            v-for="s in social"
            :key="s.label"
            :href="s.to"
            target="_blank"
            rel="noopener"
            :aria-label="s.label"
            :title="s.label"
            class="flex size-9 items-center justify-center rounded-md text-(--ink2) transition-colors hover:bg-(--paper2) hover:text-(--ink)"
          >
            <UIcon
              :name="s.icon"
              class="size-[1.125rem]"
            />
          </a>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-(--line) py-4 text-xs">
        <span>© {{ new Date().getFullYear() }} CRM Analytics Academy · {{ t('footer.notAffiliated') }}</span>
        <span class="flex flex-wrap items-center gap-5">
          <NuxtLink
            :to="localePath('/terms')"
            class="hover:text-(--ink)"
          >{{ t('nav.terms') }}</NuxtLink>
          <NuxtLink
            :to="localePath('/privacy')"
            class="hover:text-(--ink)"
          >{{ t('nav.privacy') }}</NuxtLink>
          <ClientOnly>
            <button
              type="button"
              class="flex items-center gap-1.5 hover:text-(--ink)"
              :aria-label="t('nav.theme')"
              @click="colorMode.preference = colorMode.value === 'dark' ? 'light' : 'dark'"
            >
              <UIcon
                :name="colorMode.value === 'dark' ? 'i-lucide-sun' : 'i-lucide-moon'"
                class="size-4"
              />{{ t('nav.theme') }}
            </button>
          </ClientOnly>
        </span>
      </div>
    </div>
  </footer>
</template>
