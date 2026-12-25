<script setup lang="ts">
/**
 * The footer: the brand and what the site is, then three short columns of
 * links (each with its icon), then one line of copyright, legal links and the
 * theme. It also carries what the header leaves out on purpose (Start here,
 * Hire me, GitHub), which keeps those pages link-reachable from every page.
 */
const { t } = useI18n()
const localePath = useLocalePath()
const colorMode = useColorMode()

interface FooterLink {
  label: string
  icon: string
  to: string
  external?: boolean
}
const columns = computed<{ title: string, links: FooterLink[] }[]>(() => [
  {
    title: t('footer.learn'),
    links: [
      { label: t('nav.main.start'), icon: 'i-lucide-flag', to: `${localePath('/training')}#start-here` },
      { label: t('nav.main.course'), icon: 'i-lucide-graduation-cap', to: localePath('/training') },
      { label: t('nav.datasets'), icon: 'i-lucide-database', to: localePath('/datasets') },
      { label: t('nav.dashboard'), icon: 'i-lucide-layout-dashboard', to: localePath('/dashboard') }
    ]
  },
  {
    title: t('footer.project'),
    links: [
      { label: t('nav.pro'), icon: 'i-lucide-tag', to: localePath('/pro') },
      { label: t('nav.about'), icon: 'i-lucide-info', to: localePath('/about') },
      { label: t('nav.hire'), icon: 'i-lucide-briefcase', to: localePath('/hire') },
      { label: t('nav.submit'), icon: 'i-lucide-circle-plus', to: localePath('/submit') }
    ]
  },
  {
    title: t('footer.community'),
    links: [
      { label: 'YouTube', icon: 'i-simple-icons-youtube', to: SITE.youtube, external: true },
      { label: 'GitHub', icon: 'i-simple-icons-github', to: SITE.github, external: true }
    ]
  }
])
</script>

<template>
  <footer class="border-t border-(--line) bg-(--card) text-sm text-(--ink2)">
    <div class="mx-auto max-w-(--ui-container) px-4 sm:px-6 lg:px-8">
      <div class="grid gap-x-8 gap-y-10 py-10 sm:grid-cols-3 lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
        <div class="sm:col-span-3 lg:col-span-1">
          <NuxtLink
            :to="localePath('/')"
            class="inline-flex"
            :aria-label="t('nav.homeAria')"
          >
            <AppLogo />
          </NuxtLink>
          <p class="mt-3 max-w-sm leading-relaxed">
            {{ t('footer.tagline') }}
          </p>
          <UButton
            :to="SITE.youtube"
            target="_blank"
            rel="noopener"
            icon="i-simple-icons-youtube"
            color="neutral"
            variant="outline"
            size="sm"
            class="mt-4"
          >
            {{ t('footer.subscribe') }}
          </UButton>
        </div>

        <nav
          v-for="col in columns"
          :key="col.title"
          :aria-label="col.title"
        >
          <p class="eyebrow">
            {{ col.title }}
          </p>
          <ul class="mt-3 space-y-0.5">
            <li
              v-for="link in col.links"
              :key="link.to"
            >
              <NuxtLink
                :to="link.to"
                :target="link.external ? '_blank' : undefined"
                :rel="link.external ? 'noopener' : undefined"
                class="group -mx-2 flex min-h-9 items-center gap-2.5 rounded-md px-2 font-medium text-(--ink2) transition-colors hover:bg-(--paper) hover:text-(--ink)"
              >
                <UIcon
                  :name="link.icon"
                  class="size-4 flex-none text-(--x) transition-colors group-hover:text-(--signal)"
                />
                {{ link.label }}
                <UIcon
                  v-if="link.external"
                  name="i-lucide-arrow-up-right"
                  class="size-3.5 flex-none text-(--x)"
                />
              </NuxtLink>
            </li>
          </ul>
        </nav>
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
