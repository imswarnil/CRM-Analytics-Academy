<script setup lang="ts">
const { header } = useAppConfig()
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()

// A compact app bar: the logo, four plain links, search, the channel, and
// one action. The same for everyone, signed in or out, so the bar never
// changes shape. Everything else (datasets, GitHub, Hire me, the
// theme) is in the footer and the phone menu.
const NAV = [
  { key: 'start', icon: 'i-lucide-flag', to: '/start' },
  { key: 'course', icon: 'i-lucide-circle-play', to: '/training' },
  { key: 'pricing', icon: 'i-lucide-tag', to: '/pro' },
  { key: 'about', icon: 'i-lucide-badge-info', to: '/about' }
] as const
// Exam mode (a running practice paper): the bar shrinks to the logo, the
// paper's name and one way out, like a test centre's screen.
const focusState = useState('exam-focus', () => false)
const examMode = computed(() => Boolean(route.meta.focus) || focusState.value)
// While the clock runs the paper puts its own controls (progress, timer,
// navigator, submit, exit) into #exam-bar, so there is one bar, not two.
const examRunning = useState('exam-running', () => false)

const menuItems = computed(() => NAV.map(n => ({ label: t(`nav.main.${n.key}`), icon: n.icon, to: localePath(n.to) })))

function isActive(item: { to: string }) {
  return route.path === item.to || route.path.startsWith(`${item.to}/`)
}

// The rest of the site, for the phone menu only.
const extraItems = computed(() => [
  { label: t('nav.datasets'), icon: 'i-lucide-database', to: localePath('/datasets') },
  { label: t('nav.hire'), icon: 'i-lucide-briefcase', to: localePath('/hire') },
  { label: t('nav.youtube'), icon: 'i-simple-icons-youtube', to: SITE.youtube, target: '_blank' },
  { label: t('nav.github'), icon: 'i-simple-icons-github', to: SITE.github, target: '_blank' }
])

const signInTo = computed(() => ({ path: localePath('/sign-in'), query: route.path.match(/\/sign-(in|up)/) ? {} : { redirect: route.fullPath } }))

// Account menu — the session itself is fetched once in app.vue.
const { user, isSignedIn, signOut } = useAuth()
// The admin flag arrives with progress (one request, made once a session
// exists). The console checks it on every request; this is navigation only.
const { admin, pro } = useProgress()

// Shown for the admin account; the console itself re-checks id + email on
// every request, so this only decides whether the link appears.
const isAdminUser = computed(() => admin.value || user.value?.email?.toLowerCase() === 'imswarnil@gmail.com')
const initials = computed(() => (user.value?.name || user.value?.email || '?').trim().slice(0, 1).toUpperCase())
const firstName = computed(() => (user.value?.name || '').trim().split(/\s+/)[0] || t('nav.account'))

const accountItems = computed(() => [
  [{ type: 'label' as const, slot: 'profile' as const, label: user.value?.name || user.value?.email || t('nav.account') }],
  [
    { label: t('nav.dashboard'), icon: 'i-lucide-layout-dashboard', to: localePath('/dashboard') },
    { label: t('nav.billing'), icon: 'i-lucide-credit-card', to: localePath('/account') },
    { label: t('nav.team'), icon: 'i-lucide-building-2', to: localePath('/team') },
    { label: t('nav.submit'), icon: 'i-lucide-circle-plus', to: localePath('/submit') }
  ],
  ...(isAdminUser.value
    ? [[{ label: 'Admin console', icon: 'i-lucide-shield-check', to: '/admin', color: 'primary' as const }]]
    : []),
  [{ label: t('nav.signOut'), icon: 'i-lucide-log-out', onSelect: () => signOut() }]
])
</script>

<template>
  <UHeader
    :toggle="!examMode"
    :ui="{ container: examRunning ? 'max-w-none' : 'max-w-(--ui-container)', center: 'hidden', left: examMode ? 'min-w-0 flex-1' : 'lg:min-w-0 lg:flex-1', right: examMode ? 'flex-none lg:flex-none' : 'lg:flex-none', body: 'flex flex-col h-full p-0 overflow-hidden', toggle: 'rounded-md size-9 flex items-center justify-center' }"
    :to="localePath('/')"
  >
    <template #left>
      <NuxtLink
        :to="localePath('/')"
        class="shrink-0"
        :aria-label="t('nav.homeAria')"
      >
        <AppLogo
          compact
          :short="examRunning"
        />
      </NuxtLink>

      <div
        v-if="examMode"
        id="exam-bar"
        class="contents"
      />
      <p
        v-if="examMode && !examRunning"
        class="ms-4 flex min-w-0 items-center gap-2 border-s border-(--line) ps-4 text-sm font-semibold text-(--ink)"
      >
        <UIcon
          name="i-lucide-badge-check"
          class="size-4 shrink-0 text-(--signal)"
        />
        <span class="truncate max-sm:sr-only">{{ t('nav.examMode') }}</span>
      </p>
      <nav
        v-show="!examMode"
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
          {{ item.label }}
        </NuxtLink>
      </nav>
    </template>

    <template #right>
      <UButton
        v-if="examMode && !examRunning"
        :to="localePath('/training')"
        icon="i-lucide-x"
        color="neutral"
        variant="outline"
        size="sm"
      >
        {{ t('nav.exitExam') }}
      </UButton>
      <div
        v-else-if="!examMode"
        class="ms-auto flex shrink-0 items-center gap-1.5"
      >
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

        <!-- Account: one slot either way, so the bar keeps its shape across
             sign-in. Dashboard and admin live in the menu. -->
        <div class="ms-1 flex shrink-0 items-center justify-end">
          <ClientOnly>
            <UDropdownMenu
              v-if="isSignedIn"
              :items="accountItems"
              :content="{ align: 'end', sideOffset: 8 }"
              :ui="{ content: 'w-64', item: 'py-2 text-sm', itemLeadingIcon: 'size-4' }"
            >
              <template #profile>
                <div class="flex items-center gap-3 px-1 py-1.5">
                  <span class="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-(--signal) text-sm font-bold text-white">
                    <img
                      v-if="user?.image"
                      :src="user.image"
                      alt=""
                      class="size-full object-cover"
                    >
                    <template v-else>{{ initials }}</template>
                  </span>
                  <span class="min-w-0">
                    <span class="flex items-center gap-2 text-sm font-bold normal-case tracking-normal text-(--ink)">
                      <span class="truncate">{{ user?.name || firstName }}</span>
                      <span
                        v-if="pro"
                        class="shrink-0 rounded-full bg-(--navy) px-2 py-0.5 text-[0.6875rem] font-bold uppercase tracking-[.08em] text-white"
                      >{{ t('pro.tag') }}</span>
                    </span>
                    <span class="block truncate text-xs font-normal normal-case tracking-normal text-(--ink2)">{{ user?.email }}</span>
                  </span>
                </div>
              </template>
              <button
                type="button"
                class="flex h-9 max-w-full items-center gap-2 rounded-md ps-1 pe-2 text-sm font-semibold text-(--ink) hover:bg-(--paper2)"
                :aria-label="user?.name || user?.email || t('nav.account')"
              >
                <span class="flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-(--signal) text-xs font-bold text-white">
                  <img
                    v-if="user?.image"
                    :src="user.image"
                    alt=""
                    class="size-full object-cover"
                  >
                  <template v-else>{{ initials }}</template>
                </span>
                <span class="truncate max-sm:hidden">{{ firstName }}</span>
                <UIcon
                  name="i-lucide-chevron-down"
                  class="size-4 shrink-0 text-(--ink2) max-sm:hidden"
                />
              </button>
            </UDropdownMenu>
            <UButton
              v-else
              :to="signInTo"
              size="md"
              class="whitespace-nowrap"
            >
              {{ t('nav.signIn') }}
            </UButton>
            <template #fallback>
              <div class="h-9 w-20" />
            </template>
          </ClientOnly>
        </div>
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
        <ClientOnly>
          <UButton
            v-if="!isSignedIn"
            :to="signInTo"
            size="sm"
          >
            {{ t('nav.signIn') }}
          </UButton>
        </ClientOnly>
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
