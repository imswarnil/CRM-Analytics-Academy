<script setup lang="ts">
import { CAMPUSES, CAMPUS_PLANS, REGION_ORDER, type Region, type CampusPlan } from '~/data/campuses'

/**
 * /academy — a FICTIONAL global training institute, a side-project demo for
 * building the GTM stack end to end. It is NOT a real school: no enrolment and
 * no payment are taken. The interest form writes a sample Salesforce lead
 * (POST /api/leads, product 'enroll') so there's real data to work with.
 * A prominent disclaimer says so on the page and again in the form.
 */
const { t, locale } = useI18n()
const localePath = useLocalePath()

const title = computed(() => t('academyPage.title'))
const description = computed(() => t('academyPage.lead'))
useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: t('academyPage.title'), description: t('academyPage.lead'), headline: 'Demo' })

const byRegion = (r: Region) => CAMPUSES.filter(c => c.region === r)
const money = (currency: string, n: number) => `${currency}${n.toLocaleString('en-US')}`

// The interest form (mirrors /hire): honeypot + proof-of-work captcha → /api/leads.
const open = ref(false)
const form = reactive({ name: '', email: '', company: '', campus: CAMPUSES[0]!.id, plan: 'cohort' as CampusPlan['id'], message: '', website: '' })
const token = ref('')
const human = ref<{ reset: () => void } | null>(null)
const sending = ref(false)
const sent = ref(false)
const error = ref('')

function express(campusId?: string) {
  if (campusId) form.campus = campusId
  sent.value = false
  error.value = ''
  open.value = true
}

async function send() {
  error.value = ''
  if (!token.value) {
    error.value = t('human.wait')
    return
  }
  sending.value = true
  try {
    const campus = CAMPUSES.find(c => c.id === form.campus)
    const plan = CAMPUS_PLANS.find(p => p.id === form.plan)
    const source = (useNuxtApp().$firstTouch as (() => string) | undefined)?.() ?? ''
    await $fetch('/api/leads', {
      method: 'POST',
      body: {
        product: 'enroll',
        name: form.name,
        email: form.email,
        company: form.company,
        message: [`[DEMO] Campus: ${campus?.city}, ${campus?.country}`, `Plan: ${plan?.name}`, form.message.trim()].filter(Boolean).join('\n'),
        website: form.website,
        token: token.value,
        locale: locale.value,
        source,
        landing: '/academy'
      }
    })
    sent.value = true
  } catch (e) {
    error.value = apiError(e) || 'Could not send. Please try again.'
    human.value?.reset()
  } finally {
    sending.value = false
  }
}
</script>

<template>
  <div class="bg-(--paper)">
    <!-- DEMO DISCLAIMER — unmissable, top of page -->
    <div class="border-b border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-200">
      <div class="mx-auto flex max-w-(--ui-container) items-start gap-3 px-4 py-3 text-sm sm:px-6 lg:px-8">
        <UIcon
          name="i-lucide-triangle-alert"
          class="mt-0.5 size-5 shrink-0"
        />
        <p>
          <strong>{{ t('academyPage.demoTitle') }}</strong> {{ t('academyPage.demo') }}
        </p>
      </div>
    </div>

    <!-- HERO -->
    <section class="relative overflow-hidden bg-(--navy) text-white">
      <div
        class="graph-paper-navy pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />
      <div class="relative mx-auto max-w-(--ui-container) px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <p class="eyebrow text-blueprint-200">
          {{ t('academyPage.eyebrow') }}
        </p>
        <h1 class="mt-3 max-w-3xl text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem]">
          {{ t('academyPage.title') }}
        </h1>
        <p class="mt-4 max-w-2xl text-[1.0625rem] leading-relaxed text-white/70">
          {{ t('academyPage.lead') }}
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <UButton
            size="xl"
            icon="i-lucide-send"
            @click="express()"
          >
            {{ t('academyPage.cta') }}
          </UButton>
          <UButton
            :to="localePath('/course')"
            size="xl"
            color="neutral"
            variant="ghost"
            icon="i-lucide-book-open"
            class="text-white ring-1 ring-inset ring-white/30 hover:bg-white/10 hover:text-white"
          >
            {{ t('academyPage.free') }}
          </UButton>
        </div>
        <div class="mt-8 flex flex-wrap gap-2 text-sm">
          <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-white/80">
            <UIcon
              name="i-lucide-map-pin"
              class="size-4 text-blueprint-200"
            />{{ t('academyPage.inPerson') }} — {{ CAMPUSES.length }} {{ t('academyPage.campusesWord') }}, {{ REGION_ORDER.length }} {{ t('academyPage.regionsWord') }}
          </span>
          <span class="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-semibold text-white/80">
            <UIcon
              name="i-lucide-globe"
              class="size-4 text-blueprint-200"
            />{{ t('academyPage.onlineEverywhere') }} — {{ t('academyPage.freeCore') }}
          </span>
        </div>
      </div>
    </section>

    <!-- PLANS -->
    <section class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
      <h2 class="bp-h2 text-center">
        {{ t('academyPage.plansTitle') }}
      </h2>
      <p class="bp-lead mx-auto mt-3 max-w-2xl text-center">
        {{ t('academyPage.plansLead') }}
      </p>
      <ul class="mt-10 grid gap-5 lg:grid-cols-3">
        <li
          v-for="p in CAMPUS_PLANS"
          :key="p.id"
          class="flex flex-col rounded-[10px] border bg-(--card) p-6"
          :class="p.featured ? 'border-(--signal) ring-1 ring-(--signal)' : 'border-(--line)'"
        >
          <div class="flex items-center justify-between gap-2">
            <h3 class="text-lg font-bold text-(--ink)">
              {{ p.name }}
            </h3>
            <span
              v-if="p.featured"
              class="mono-label rounded-full bg-(--signal) px-2.5 py-1 text-white"
            >{{ t('academyPage.popular') }}</span>
          </div>
          <p class="mt-1 text-sm text-(--ink2)">
            {{ p.tagline }}
          </p>
          <span class="mt-2 inline-flex w-fit items-center gap-1 rounded-full border border-(--line) px-2.5 py-0.5 text-[11px] font-semibold text-(--ink2)">
            <UIcon
              :name="p.id === 'self' ? 'i-lucide-globe' : 'i-lucide-building-2'"
              class="size-3"
            />{{ p.id === 'self' ? t('academyPage.onlineEverywhere') : t('academyPage.inPerson') }}
          </span>
          <ul class="mt-4 space-y-2">
            <li
              v-for="inc in p.includes"
              :key="inc"
              class="flex gap-2 text-sm text-(--ink)"
            >
              <UIcon
                name="i-lucide-check"
                class="mt-0.5 size-4 shrink-0 text-(--signal)"
              />{{ inc }}
            </li>
          </ul>
          <UButton
            class="mt-6"
            block
            :color="p.featured ? 'primary' : 'neutral'"
            :variant="p.featured ? 'solid' : 'outline'"
            :to="p.id === 'self' ? localePath('/course') : undefined"
            @click="p.id === 'self' ? undefined : express()"
          >
            {{ p.id === 'self' ? t('academyPage.startFree') : t('academyPage.interest') }}
          </UButton>
        </li>
      </ul>
    </section>

    <!-- CAMPUSES BY REGION -->
    <section class="border-t border-(--line) bg-(--card)">
      <div class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <h2 class="bp-h2">
          {{ t('academyPage.campusesTitle') }}
        </h2>
        <p class="bp-lead mt-3 max-w-2xl">
          {{ t('academyPage.campusesLead') }}
        </p>

        <div
          v-for="r in REGION_ORDER"
          :key="r"
          class="mt-10"
        >
          <h3 class="flex items-center gap-2 text-sm font-bold uppercase tracking-[.09em] text-(--label)">
            <UIcon
              name="i-lucide-map-pin"
              class="size-4 text-(--signal)"
            />{{ r }}
          </h3>
          <ul class="mt-4 grid gap-4 sm:grid-cols-2">
            <li
              v-for="c in byRegion(r)"
              :key="c.id"
              class="flex flex-col rounded-[10px] border border-(--line) bg-(--paper) p-5"
            >
              <div class="flex items-start justify-between gap-2">
                <div>
                  <p class="text-lg font-bold text-(--ink)">
                    {{ c.city }}
                  </p>
                  <p class="text-sm text-(--ink2)">
                    {{ c.country }} · {{ c.tz }}
                  </p>
                  <span class="mt-1.5 inline-flex items-center gap-1 rounded-full bg-(--ice) px-2 py-0.5 text-[11px] font-semibold text-(--signal)">
                    <UIcon
                      name="i-lucide-building-2"
                      class="size-3"
                    />{{ t('academyPage.inPerson') }}
                  </span>
                </div>
                <span class="mono-label rounded-full bg-success/10 px-2.5 py-1 text-success">{{ t('academyPage.seatsLeft', { n: c.seatsLeft }) }}</span>
              </div>
              <p class="mt-2 text-sm text-(--ink2)">
                {{ c.blurb }}
              </p>
              <dl class="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt class="mono-label text-(--label)">
                    {{ t('academyPage.cohortLabel') }}
                  </dt>
                  <dd class="font-bold text-(--ink)">
                    {{ money(c.currency, c.cohort) }}
                  </dd>
                </div>
                <div>
                  <dt class="mono-label text-(--label)">
                    {{ t('academyPage.mentorLabel') }}
                  </dt>
                  <dd class="font-bold text-(--ink)">
                    {{ money(c.currency, c.mentor) }}
                  </dd>
                </div>
              </dl>
              <div class="mt-4 flex items-center justify-between gap-2">
                <p class="text-xs text-(--ink2)">
                  {{ t('academyPage.nextCohort') }} <span class="font-semibold text-(--ink)">{{ c.nextCohort }}</span>
                </p>
                <UButton
                  size="sm"
                  variant="soft"
                  trailing-icon="i-lucide-arrow-right"
                  @click="express(c.id)"
                >
                  {{ t('academyPage.interest') }}
                </UButton>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- INTEREST FORM -->
    <UModal
      v-model:open="open"
      :title="t('academyPage.modalTitle')"
      :description="t('academyPage.modalDesc')"
    >
      <template #body>
        <div
          v-if="sent"
          class="py-6 text-center"
        >
          <UIcon
            name="i-lucide-check-circle-2"
            class="size-10 text-success"
          />
          <p class="mt-3 font-bold text-(--ink)">
            {{ t('academyPage.sentTitle') }}
          </p>
          <p class="mt-1 text-sm text-(--ink2)">
            {{ t('academyPage.sentBody') }}
          </p>
        </div>
        <form
          v-else
          class="grid gap-4"
          @submit.prevent="send"
        >
          <div class="flex items-start gap-2 rounded-[6px] bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">
            <UIcon
              name="i-lucide-triangle-alert"
              class="mt-0.5 size-4 shrink-0"
            />
            <span>{{ t('academyPage.demo') }}</span>
          </div>
          <input
            v-model="form.website"
            name="website"
            tabindex="-1"
            autocomplete="off"
            aria-hidden="true"
            class="hidden"
          >
          <div class="grid gap-4 sm:grid-cols-2">
            <UFormField :label="t('academyPage.nameLabel')">
              <UInput
                v-model="form.name"
                required
                class="w-full"
              />
            </UFormField>
            <UFormField :label="t('academyPage.emailLabel')">
              <UInput
                v-model="form.email"
                type="email"
                required
                class="w-full"
              />
            </UFormField>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <UFormField :label="t('academyPage.campusLabel')">
              <USelect
                v-model="form.campus"
                :items="CAMPUSES.map(c => ({ label: `${c.city}, ${c.country}`, value: c.id }))"
                class="w-full"
              />
            </UFormField>
            <UFormField :label="t('academyPage.planLabel')">
              <USelect
                v-model="form.plan"
                :items="CAMPUS_PLANS.filter(p => p.id !== 'self').map(p => ({ label: p.name, value: p.id }))"
                class="w-full"
              />
            </UFormField>
          </div>
          <UFormField :label="t('academyPage.employerLabel')">
            <UInput
              v-model="form.company"
              class="w-full"
            />
          </UFormField>
          <UFormField :label="t('academyPage.msgLabel')">
            <UTextarea
              v-model="form.message"
              :rows="3"
              class="w-full"
            />
          </UFormField>
          <HumanCheck
            ref="human"
            v-model="token"
          />
          <UAlert
            v-if="error"
            color="error"
            variant="subtle"
            :description="error"
          />
          <UButton
            type="submit"
            size="lg"
            block
            :loading="sending"
            icon="i-lucide-send"
          >
            {{ t('academyPage.send') }}
          </UButton>
        </form>
      </template>
    </UModal>
  </div>
</template>
