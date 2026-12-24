<script setup lang="ts">
// The phone's bottom tab bar: four thumb-reach destinations, so the site
// moves like an installed app. Hidden from lg up (the header has the links)
// and on focus pages; body gets `has-tabbar` so content clears it.
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { isSignedIn } = useAuth()

const tabs = computed(() => [
  { key: 'home', icon: 'i-lucide-house', to: localePath('/'), exact: true },
  { key: 'course', icon: 'i-lucide-circle-play', to: localePath('/training') },
  { key: 'build', icon: 'i-lucide-layout-dashboard', to: localePath('/dashboards') },
  { key: 'me', icon: 'i-lucide-circle-user-round', to: localePath(isSignedIn.value ? '/dashboard' : '/sign-in') }
])
const active = (tab: { to: string, exact?: boolean }) => {
  const path = route.path.replace(/\/+$/, '') || '/'
  const to = tab.to.replace(/\/+$/, '') || '/'
  return tab.exact ? path === to : path === to || path.startsWith(`${to}/`)
}
useHead({ bodyAttrs: { class: 'has-tabbar' } })
</script>

<template>
  <nav
    class="tabbar fixed inset-x-0 bottom-0 z-40 border-t border-(--line) bg-(--card)/92 backdrop-blur-lg lg:hidden"
    aria-label="App"
  >
    <ul class="mx-auto grid max-w-md grid-cols-4">
      <li
        v-for="tab in tabs"
        :key="tab.key"
      >
        <NuxtLink
          :to="tab.to"
          class="flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-bold transition-colors"
          :class="active(tab) ? 'text-(--signal)' : 'text-(--ink2)'"
          :aria-current="active(tab) ? 'page' : undefined"
        >
          <span
            class="flex h-7 w-14 items-center justify-center rounded-full transition-colors"
            :class="active(tab) ? 'bg-(--ice)' : ''"
          >
            <UIcon
              :name="tab.icon"
              class="size-5"
            />
          </span>
          {{ t(`nav.tab.${tab.key}`) }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<style scoped>
.tabbar { padding-bottom: env(safe-area-inset-bottom); }
</style>
