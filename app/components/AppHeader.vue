<script setup lang="ts">
const { header } = useAppConfig()
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

// A compact app bar: the logo, four links (icon + label), search, the
// and the channel. Everything else (GitHub, Hire me, the theme) is
// in the footer and the phone menu.
// "Start here" IS the training: the plan, from lesson one.
const NAV = [
  { key: 'start', icon: 'i-lucide-flag', to: '/training' },
  { key: 'about', icon: 'i-lucide-info', to: '/about' },
  { key: 'resources', icon: 'i-lucide-library', to: '/resources' }
] as const

const menuItems = computed(() => NAV.map(n => ({ label: t(`nav.main.${n.key}`), icon: n.icon, to: localePath(n.to) })))

function isActive(item: { to: string }) {
  return route.path === item.to || route.path.startsWith(`${item.to}/`)
}

// The rest of the site, for the phone menu only.
const extraItems = computed(() => [
  { label: t('nav.hire'), icon: 'i-lucide-briefcase', to: localePath('/hire') },
  { label: t('nav.youtube'), icon: 'i-simple-icons-youtube', to: SITE.youtube, target: '_blank' },
  { label: t('nav.github'), icon: 'i-simple-icons-github', to: SITE.github, target: '_blank' }
])
</script>

<template>
  <UHeader
    :ui="{ container: 'max-w-(--ui-container)', center: 'hidden', left: 'lg:min-w-0 lg:flex-1', right: 'lg:flex-none', body: 'flex flex-col h-full p-0 overflow-hidden', toggle: 'rounded-md size-9 flex items-center justify-center' }"
    :to="localePath('/')"
  >
    <template #left>
      <NuxtLink
        :to="localePath('/')"
        class="shrink-0"
        :aria-label="t('nav.homeAria')"
      >
        <AppLogo compact />
      </NuxtLink>

      <nav
        class="ms-6 hidden min-w-0 items-center gap-0.5 lg:flex"
        aria-label="Main"
      >
        <NuxtLink
          v-for="item in menuItems"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="isActive(item) ? 'nav-link--on' : ''"
          :aria-current="isActive(item) ? 'page' : undefined"
        >
          <UIcon
            :name="item.icon"
            class="size-4 shrink-0"
          />
          {{ item.label }}
        </NuxtLink>
      </nav>
    </template>

    <template #right>
      <div class="ms-auto flex shrink-0 items-center gap-1.5">
        <UContentSearchButton
          v-if="header?.search"
          class="nav-icon"
          variant="ghost"
          color="neutral"
        />
        <a
          :href="SITE.youtube"
          target="_blank"
          rel="noopener"
          class="nav-icon max-sm:hidden"
          :aria-label="t('nav.youtube')"
          :title="t('nav.youtube')"
        ><UIcon
          name="i-simple-icons-youtube"
          class="size-[1.125rem]"
        /></a>
      </div>
    </template>

    <template #body>
      <nav
        class="min-h-0 flex-1 overflow-y-auto p-3"
        aria-label="Menu"
      >
        <NuxtLink
          v-for="item in [...menuItems, ...extraItems]"
          :key="item.to"
          :to="item.to"
          :target="'target' in item ? item.target : undefined"
          class="flex min-h-12 items-center gap-3 rounded-md px-3 text-base font-semibold"
          :class="isActive(item) ? 'bg-(--ice) text-(--signal)' : 'text-(--ink) hover:bg-(--paper2)'"
        >
          <UIcon
            :name="item.icon"
            class="size-5 shrink-0"
            :class="isActive(item) ? 'text-(--signal)' : 'text-(--ink2)'"
          />
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center justify-between gap-2 border-t border-(--line) px-5 py-3">
        <UColorModeButton class="ms-auto" />
      </div>
    </template>
  </UHeader>
</template>

<style scoped>
.nav-link {
  display: inline-flex;
  height: 2.25rem;
  align-items: center;
  gap: .4375rem;
  border-radius: var(--radius-md);
  padding-inline: .75rem;
  font-size: .875rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--ink2);
  transition: background-color .15s, color .15s;
}
.nav-link:hover { background: var(--paper2); color: var(--ink); }
.nav-link--on, .nav-link--on:hover { background: var(--ice); color: var(--signal); }
.nav-icon {
  display: inline-flex;
  height: 2.25rem;
  min-width: 2.25rem;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  color: var(--ink2);
  transition: background-color .15s, color .15s;
}
.nav-icon:hover { background: var(--paper2); color: var(--ink); }
</style>
