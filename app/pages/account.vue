<script setup lang="ts">
/**
 * /account — who you are signed in as and the access you hold: an older site
 * subscription (managed in the Stripe portal), a lifetime grant, a team seat,
 * or Free. New memberships are bought on YouTube (see /pro), not here.
 */
definePageMeta({ middleware: 'auth' })

interface Billing {
  configured: boolean
  access: Access
  lifetime: { product: string, at: string, until: string | null } | null
  subscription: { plan: 'monthly' | 'yearly', status: string, periodEnd: string | null, cancelAtPeriodEnd: boolean } | null
  org: { name: string, kind: string, role: string } | null
}

const { t, locale } = useI18n()
const localePath = useLocalePath()
const { user } = useAuth()
const { data: billing } = useLazyFetch<Billing>('/api/billing', { server: false })

const date = (d: string | null) => (d ? new Date(d).toLocaleDateString(locale.value, { day: 'numeric', month: 'long', year: 'numeric' }) : '')
const opening = ref(false)
async function portal() {
  opening.value = true
  try {
    window.location.href = (await $fetch<{ url: string }>('/api/billing/portal', { method: 'POST' })).url
  } catch {
    opening.value = false
  }
}

useSeoMeta({ title: () => t('account.title'), robots: 'noindex' })
</script>

<template>
  <div class="bg-(--paper)">
    <div class="mx-auto max-w-xl space-y-5 px-4 py-10 sm:px-6">
      <header>
        <p class="eyebrow">
          Account
        </p>
        <h1 class="mt-2 text-2xl font-extrabold tracking-[-0.02em] text-(--ink) sm:text-3xl">
          {{ user?.name || t('account.title') }}
        </h1>
        <p class="mt-1 truncate text-(--ink2)">
          {{ user?.email }}
        </p>
      </header>

      <section class="rounded-2xl border border-(--line) bg-(--card) p-5 sm:p-6">
        <h2 class="eyebrow">
          {{ t('account.current') }}
        </h2>
        <p class="mt-3 text-xl font-extrabold text-(--ink)">
          {{ billing?.access === 'pro' ? 'Full access' : 'Free' }}
        </p>

        <!-- How full access is held -->
        <div class="mt-2 space-y-1 text-sm text-(--ink2)">
          <p v-if="billing?.subscription">
            {{ t(`plans.${billing.subscription.plan}.name`) }} ·
            {{ billing.subscription.cancelAtPeriodEnd ? t('account.endsOn', { date: date(billing.subscription.periodEnd) }) : t('account.renewsOn', { date: date(billing.subscription.periodEnd) }) }}
          </p>
          <p v-if="billing?.lifetime">
            {{ billing.lifetime.product === 'lifetime' ? t('account.boughtOn', { date: date(billing.lifetime.at) }) : t('account.granted') }}
          </p>
          <p v-if="billing?.org">
            {{ t('account.seat', { org: billing.org.name }) }}
          </p>
          <p v-if="billing && billing.access !== 'pro'">
            You are on the free lessons.
            <NuxtLink
              :to="localePath('/pro')"
              class="font-semibold text-(--signal) hover:underline"
            >See plans</NuxtLink>
          </p>
        </div>

        <div class="mt-5 flex flex-wrap gap-3">
          <UButton
            v-if="billing?.subscription"
            color="neutral"
            variant="outline"
            icon="i-lucide-credit-card"
            :loading="opening"
            @click="portal"
          >
            {{ t('account.manage') }}
          </UButton>
          <UButton
            v-if="billing && billing.access !== 'pro'"
            :to="localePath('/pro')"
            color="neutral"
            variant="outline"
          >
            See membership
          </UButton>
          <UButton
            :to="localePath('/team')"
            color="neutral"
            variant="ghost"
            icon="i-lucide-building-2"
          >
            {{ billing?.org ? t('account.yourTeam') : t('account.haveCode') }}
          </UButton>
        </div>
      </section>

      <UButton
        :to="localePath('/dashboard')"
        color="neutral"
        variant="link"
        icon="i-lucide-arrow-left"
        class="px-0"
      >
        Back to dashboard
      </UButton>
    </div>
  </div>
</template>
