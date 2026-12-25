<script setup lang="ts">
/**
 * /pro — pricing, kept to two things to buy.
 *
 *   Individual  one person, billed monthly, self-serve: the button starts a
 *               checkout (POST /api/billing/checkout { plan: 'monthly' });
 *               signed-out visitors create an account first and come back.
 *   Teams       seats for a company team, a college or a training institute,
 *               at a lower price per seat: a calculator (seatQuote) beside a
 *               short request → POST /api/leads, then an org in /admin. The
 *               request must come from the organisation's own email address;
 *               Gmail and other personal mailboxes are refused here and by
 *               the API.
 *
 * Free lessons need neither, which the page says in one line.
 */
const { locale } = useI18n()
const localePath = useLocalePath()
const { user } = useAuth()
const { pro } = useProgress()

const usd = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

const FREE_FEATURES = ['Every free lesson and article', 'Your progress saved', 'Practice in your own Salesforce org', 'The resources library']
const INDIVIDUAL_FEATURES = ['Every lesson, member-only ones included', 'New lessons as they are published', 'No ads', 'Cancel any time']
const TEAM_FEATURES = ['Everything in Individual, for every seat', 'One join code, or automatic access by email domain', 'Add and remove people yourself', 'See your team\'s progress', 'One invoice for the organisation']
const faq = [
  { q: 'What is free?', a: 'Every lesson that is not marked for members, the practice data and your progress. You need an account, not a card.' },
  { q: 'How does Individual work?', a: `It is ${usd(PRICES.monthly.usd)} a month for one person. You pay by card at checkout, it renews each month, and you can cancel from your account page at any time.` },
  { q: 'Who are seats for?', a: 'A company upskilling a team, a college giving access to its students, or a training institute running a batch. You buy a number of seats and decide who sits in them.' },
  { q: 'Why can I not request seats with a Gmail address?', a: 'Seats belong to an organisation, so the request has to come from its own domain, like you@your-company.com or you@your-college.edu. For yourself, choose Individual: any email works there.' }
]

/* --- Individual: straight to checkout ------------------------------------------ */
const buying = ref(false)
const buyError = ref('')
async function buy() {
  buyError.value = ''
  if (!user.value) {
    await navigateTo({ path: localePath('/sign-up'), query: { redirect: localePath('/pro') } })
    return
  }
  buying.value = true
  try {
    useNuxtApp().$track?.('checkout', 'monthly')
    const { url } = await $fetch<{ url: string }>('/api/billing/checkout', { method: 'POST', body: { plan: 'monthly' } })
    window.location.href = url
  } catch (e) {
    buyError.value = apiError(e) || GENERIC_ERROR
    buying.value = false
  }
}

/* --- Teams & institutions: a short seat request ---------------------------------- */
const NEXT_STEPS = ['You get a reply with a quote and an invoice.', 'Your organisation is set up with its seats and a join code.', 'Your people join with the code and start learning.']
// `team` is the stored value for a training institute (app.lead.org_kind).
const KIND_LABEL: Record<OrgKind, string> = { company: 'Company', college: 'College', team: 'Training institute' }
const KIND_ICON: Record<OrgKind, string> = { company: 'i-lucide-building-2', college: 'i-lucide-graduation-cap', team: 'i-lucide-presentation' }
const NAME_LABEL: Record<OrgKind, string> = { company: 'Company name', college: 'College or university', team: 'Institute name' }
const WHEN_LABEL = { now: 'This month', quarter: 'This quarter', exploring: 'Just exploring' } as const
const GENERIC_ERROR = 'That did not go through. Please try again.'
const form = reactive({ orgKind: 'company' as OrgKind, company: '', seats: 25, when: 'now' as 'now' | 'quarter' | 'exploring', email: '', message: '', website: '' })
// Prefilled only when the signed-in address is an organisation's own.
watch(user, (u) => {
  if (!form.email && u?.email && !looksPersonalEmail(u.email)) form.email = u.email
}, { immediate: true })
const emailError = computed(() => (form.email.includes('@') && looksPersonalEmail(form.email) ? ORG_EMAIL_ERROR : ''))
const token = ref('')
const human = ref<{ reset: () => void } | null>(null)
const sending = ref(false)
const sent = ref(false)
// The calculator and the form share one number of seats.
const quote = computed(() => seatQuote(form.seats))
function toTeams() {
  document.getElementById('teams')?.scrollIntoView({ behavior: 'smooth' })
}
const formError = ref('')
async function send() {
  formError.value = ''
  if (emailError.value) {
    formError.value = emailError.value
    return
  }
  if (!token.value) {
    formError.value = 'One moment, still checking you are human.'
    return
  }
  sending.value = true
  try {
    const source = (useNuxtApp().$firstTouch as (() => string) | undefined)?.() ?? ''
    await $fetch('/api/leads', {
      method: 'POST',
      body: { product: 'seats', company: form.company, orgKind: form.orgKind, seats: form.seats, email: form.email, message: [`For: ${KIND_LABEL[form.orgKind]}`, `Start: ${form.when}`, quote.value.custom ? 'Estimate: custom quote' : `Estimate shown: ${quote.value.perSeat} USD a seat a month, ${quote.value.total} USD a month`, form.message.trim()].filter(Boolean).join('\n'), website: form.website, token: token.value, locale: locale.value, source, landing: '/pro' }
    })
    sent.value = true
  } catch (e) {
    formError.value = apiError(e) || GENERIC_ERROR
    human.value?.reset()
  } finally {
    sending.value = false
  }
}

const title = `${SITE.name} pricing: Individual and Teams`
const description = `Learn Salesforce CRM Analytics. Individual is ${usd(PRICES.monthly.usd)} a month, cancel any time. Teams, colleges and training institutes pay ${usd(SEAT_USD)} per seat a month.`
useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: 'Free to start. One plan for you. Seats for your team.', description, headline: 'Pricing', spec: 'INDIVIDUAL · TEAMS · COLLEGES · INSTITUTES' })
usePageSchema(() => ({
  name: title,
  description,
  type: 'WebPage',
  trail: [{ name: 'Pricing', path: '/pro' }],
  extra: [
    {
      '@type': 'Product',
      'name': SITE.name,
      'description': 'Video lessons and articles on Salesforce CRM Analytics, practised in your own org.',
      'brand': { '@type': 'Organization', 'name': SITE.name },
      'offers': [
        { '@type': 'Offer', 'name': 'Free', 'price': '0', 'priceCurrency': 'USD', 'url': `${SITE.url}/pro` },
        { '@type': 'Offer', 'name': 'Individual', 'price': String(PRICES.monthly.usd), 'priceCurrency': 'USD', 'url': `${SITE.url}/pro` },
        { '@type': 'Offer', 'name': 'Teams, per seat', 'price': String(SEAT_USD), 'priceCurrency': 'USD', 'url': `${SITE.url}/pro#teams` }
      ]
    },
    {
      '@type': 'FAQPage',
      'mainEntity': faq.map(f => ({
        '@type': 'Question',
        'name': f.q,
        'acceptedAnswer': { '@type': 'Answer', 'text': f.a }
      }))
    }
  ]
}))
</script>

<template>
  <div>
    <section class="border-b border-(--line) bg-(--card)">
      <div class="mx-auto max-w-3xl px-4 py-10 text-center sm:py-12">
        <p class="eyebrow">
          Pricing
        </p>
        <h1 class="mt-2 text-3xl font-bold leading-tight tracking-[-0.02em] text-(--ink) sm:text-4xl">
          Free to start. One plan for you. Seats for your team.
        </h1>
        <p class="mx-auto mt-3 max-w-xl text-[1.0625rem] text-(--ink2)">
          Start with the free lessons: no card needed.
          <NuxtLink
            :to="localePath('/training')"
            class="font-semibold text-(--signal) hover:underline"
          >Start here</NuxtLink>
        </p>
      </div>
    </section>

    <div
      id="plans"
      class="mx-auto max-w-(--ui-container) scroll-mt-24 space-y-14 px-4 py-10 sm:px-6 lg:px-8"
    >
      <!-- Three plans: Free · Individual · Teams -->
      <section class="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
        <article class="flex flex-col rounded-2xl border border-(--line) bg-(--card) p-6 shadow-(--soft) sm:p-7">
          <h2 class="flex items-center gap-2 text-lg font-bold text-(--ink)">
            <UIcon
              name="i-lucide-gift"
              class="size-5 text-(--signal)"
            />Free
          </h2>
          <p class="mt-1 text-sm text-(--ink2)">
            Sign in and open the free lessons.
          </p>
          <p class="mt-5 flex items-baseline gap-2">
            <span class="text-4xl font-bold tracking-tight tabular-nums text-(--ink)">{{ usd(0) }}</span>
            <span class="text-sm text-(--ink2)">no card</span>
          </p>
          <UButton
            block
            size="lg"
            color="neutral"
            variant="outline"
            :icon="user ? 'i-lucide-play' : 'i-lucide-log-in'"
            :to="localePath(user ? '/training' : '/sign-in')"
            class="mt-5"
          >
            {{ user ? 'Go to the free lessons' : 'Sign in for the free lessons' }}
          </UButton>
          <ul class="mt-6 space-y-2.5 border-t border-(--line) pt-5">
            <li
              v-for="f in FREE_FEATURES"
              :key="f"
              class="flex items-start gap-2.5 text-sm text-(--ink)"
            >
              <UIcon
                name="i-lucide-check"
                class="mt-0.5 size-4 shrink-0 text-(--signal)"
              />{{ f }}
            </li>
          </ul>
        </article>

        <article class="flex flex-col rounded-2xl border-2 border-(--signal) bg-(--card) p-6 shadow-(--soft) sm:p-7">
          <h2 class="flex items-center gap-2 text-lg font-bold text-(--ink)">
            <UIcon
              name="i-lucide-user-round"
              class="size-5 text-(--signal)"
            />Individual
          </h2>
          <p class="mt-1 text-sm text-(--ink2)">
            For one person learning for themselves.
          </p>
          <p class="mt-5 flex items-baseline gap-2">
            <span class="text-4xl font-bold tracking-tight tabular-nums text-(--ink)">{{ usd(PRICES.monthly.usd) }}</span>
            <span class="text-sm text-(--ink2)">a month</span>
          </p>
          <ClientOnly>
            <UButton
              v-if="pro"
              :to="localePath('/account')"
              block
              size="lg"
              color="neutral"
              variant="outline"
              icon="i-lucide-check"
              class="mt-5"
            >
              You are a member: manage it
            </UButton>
            <UButton
              v-else
              block
              size="lg"
              :loading="buying"
              icon="i-lucide-credit-card"
              class="mt-5"
              @click="buy"
            >
              {{ user ? 'Subscribe' : 'Create an account and subscribe' }}
            </UButton>
            <template #fallback>
              <UButton
                block
                size="lg"
                icon="i-lucide-credit-card"
                class="mt-5"
                @click="buy"
              >
                Subscribe
              </UButton>
            </template>
          </ClientOnly>
          <p
            v-if="buyError"
            class="mt-2 text-sm text-error"
            role="alert"
          >
            {{ buyError }}
          </p>
          <ul class="mt-6 space-y-2.5 border-t border-(--line) pt-5">
            <li
              v-for="f in INDIVIDUAL_FEATURES"
              :key="f"
              class="flex items-start gap-2.5 text-sm text-(--ink)"
            >
              <UIcon
                name="i-lucide-check"
                class="mt-0.5 size-4 shrink-0 text-(--signal)"
              />{{ f }}
            </li>
          </ul>
        </article>

        <article class="flex flex-col rounded-2xl border border-(--line) bg-(--card) p-6 shadow-(--soft) sm:p-7">
          <h2 class="flex items-center gap-2 text-lg font-bold text-(--ink)">
            <UIcon
              name="i-lucide-users"
              class="size-5 text-(--signal)"
            />Teams
          </h2>
          <p class="mt-1 text-sm text-(--ink2)">
            For companies, colleges and training institutes.
          </p>
          <p class="mt-5 flex items-baseline gap-2">
            <span class="text-4xl font-bold tracking-tight tabular-nums text-(--ink)">{{ usd(SEAT_USD) }}</span>
            <span class="text-sm text-(--ink2)">per seat, a month</span>
          </p>
          <UButton
            block
            size="lg"
            color="neutral"
            variant="outline"
            icon="i-lucide-calculator"
            class="mt-5"
            @click="toTeams"
          >
            Price it for your team
          </UButton>
          <ul class="mt-6 space-y-2.5 border-t border-(--line) pt-5">
            <li
              v-for="f in TEAM_FEATURES"
              :key="f"
              class="flex items-start gap-2.5 text-sm text-(--ink)"
            >
              <UIcon
                name="i-lucide-check"
                class="mt-0.5 size-4 shrink-0 text-(--signal)"
              />{{ f }}
            </li>
          </ul>
        </article>
      </section>

      <!-- Seats: price it, then talk to sales -->
      <section
        id="teams"
        class="scroll-mt-24"
      >
        <div class="mx-auto max-w-2xl text-center">
          <p class="eyebrow">
            Companies, colleges and training institutes
          </p>
          <h2 class="bp-h2 mt-3">
            Price it for your team
          </h2>
          <p class="mt-3 text-(--ink2)">
            {{ usd(SEAT_USD) }} per seat a month, less than the {{ usd(PRICES.monthly.usd) }} one person pays. Move the slider to see the total.
          </p>
        </div>
        <div class="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <!-- The calculator -->
          <div class="calc flex flex-col rounded-3xl p-6 text-white sm:p-8">
            <label
              for="seat-range"
              class="flex items-baseline justify-between gap-3 font-bold"
            >
              {{ form.orgKind === 'company' ? 'Seats' : 'How many students?' }}
              <span class="text-4xl font-extrabold tabular-nums">{{ quote.seats }}{{ quote.custom ? '+' : '' }}</span>
            </label>
            <input
              id="seat-range"
              v-model.number="form.seats"
              type="range"
              :min="SEAT_MIN"
              :max="SEAT_CUSTOM_FROM"
              step="1"
              class="seat-range mt-4 w-full"
            >
            <div class="mt-3 flex flex-wrap gap-2">
              <button
                v-for="n in [5, 10, 25, 50, 100, SEAT_CUSTOM_FROM]"
                :key="n"
                type="button"
                class="rounded-full px-3 py-1 text-sm font-bold tabular-nums transition-colors"
                :class="form.seats === n ? 'bg-white text-(--navy)' : 'bg-white/15 hover:bg-white/25'"
                @click="form.seats = n"
              >
                {{ n }}{{ n === SEAT_CUSTOM_FROM ? '+' : '' }}
              </button>
            </div>

            <div
              class="mt-8 flex-1"
              aria-live="polite"
            >
              <template v-if="quote.custom">
                <p class="text-4xl font-extrabold">
                  Let us talk
                </p>
                <p class="mt-2 text-white/85">
                  For {{ SEAT_CUSTOM_FROM }} seats or more we write the quote with you.
                </p>
              </template>
              <template v-else>
                <p class="flex items-baseline gap-2">
                  <span class="text-5xl font-extrabold tabular-nums">{{ usd(quote.perSeat) }}</span>
                  <span class="text-sm text-white/80">per seat, per month</span>
                </p>
                <p class="mt-2 flex flex-wrap items-center gap-2 text-sm text-white/80">
                  <span class="rounded-full bg-white px-2.5 py-0.5 font-bold text-(--navy)">{{ quote.off }}% less than Individual</span>
                  <span class="line-through">{{ usd(quote.list) }} a person</span>
                </p>
                <p class="mt-6 border-t border-white/20 pt-4 text-sm text-white/80">
                  Estimated total per month
                </p>
                <p class="text-3xl font-extrabold tabular-nums">
                  {{ usd(quote.total) }}
                </p>
              </template>
            </div>
            <ul class="mt-6 space-y-2">
              <li
                v-for="f in TEAM_FEATURES"
                :key="f"
                class="flex items-start gap-2 text-sm text-white/90"
              >
                <UIcon
                  name="i-lucide-check"
                  class="mt-0.5 size-4 shrink-0 text-white"
                />{{ f }}
              </li>
            </ul>
            <p class="mt-5 text-xs text-white/70">
              An estimate, not an invoice.
            </p>
          </div>

          <!-- Talk to sales -->
          <div class="rounded-3xl border border-(--line) bg-(--card) p-6 shadow-(--soft) sm:p-8">
            <h3 class="flex items-center gap-2 text-xl font-bold text-(--ink)">
              <UIcon
                name="i-lucide-message-square-plus"
                class="size-5 text-(--signal)"
              />Request seats
            </h3>
            <p class="mb-6 mt-1 text-sm text-(--ink2)">
              Send the numbers and you get a quote by email.
            </p>
            <div
              v-if="sent"
              class="flex flex-col items-center py-8 text-center"
            >
              <span class="flex size-14 items-center justify-center rounded-full bg-success/10">
                <UIcon
                  name="i-lucide-check"
                  class="size-7 text-success"
                />
              </span>
              <p class="mt-4 text-xl font-bold text-(--ink)">
                Request received
              </p>
              <p class="mt-2 max-w-sm text-(--ink2)">
                Swarnil will reply by email within two working days with the next steps.
              </p>
              <ol class="mt-6 space-y-2 text-start text-sm text-(--ink)">
                <li
                  v-for="n in 3"
                  :key="n"
                  class="flex items-start gap-2.5"
                >
                  <span class="flex size-6 shrink-0 items-center justify-center rounded-full bg-(--ice) text-xs font-bold text-(--signal)">{{ n }}</span>{{ NEXT_STEPS[n - 1] }}
                </li>
              </ol>
            </div>
            <form
              v-else
              class="grid gap-5 sm:grid-cols-2"
              @submit.prevent="send"
            >
              <input
                v-model="form.website"
                name="website"
                tabindex="-1"
                autocomplete="off"
                aria-hidden="true"
                class="absolute -left-[9999px] size-px opacity-0"
              >
              <UFormField
                label="Who is it for?"
                class="sm:col-span-2"
              >
                <div class="grid grid-cols-3 gap-2">
                  <button
                    v-for="k in ORG_KINDS"
                    :key="k"
                    type="button"
                    class="flex flex-col items-center gap-1.5 rounded-lg border px-2 py-3 text-sm font-semibold transition-colors"
                    :class="form.orgKind === k ? 'border-(--signal) bg-(--ice) text-(--signal)' : 'border-(--line) text-(--ink2) hover:border-(--signal)'"
                    :aria-pressed="form.orgKind === k"
                    @click="form.orgKind = k"
                  >
                    <UIcon
                      :name="KIND_ICON[k]"
                      class="size-5"
                    />{{ KIND_LABEL[k] }}
                  </button>
                </div>
              </UFormField>
              <UFormField
                :label="NAME_LABEL[form.orgKind]"
                required
              >
                <UInput
                  v-model="form.company"
                  placeholder="Company, college or institute name"
                  size="lg"
                  class="w-full"
                  autocomplete="organization"
                  required
                />
              </UFormField>
              <UFormField
                label="When do you want to start?"
                class="sm:col-span-2"
              >
                <div class="flex flex-wrap gap-2">
                  <button
                    v-for="w in (['now', 'quarter', 'exploring'] as const)"
                    :key="w"
                    type="button"
                    class="rounded-full border px-3 py-1 text-sm font-medium transition-colors"
                    :class="form.when === w ? 'border-(--signal) bg-(--ice) text-(--signal)' : 'border-(--line) text-(--ink2) hover:border-(--signal)'"
                    @click="form.when = w"
                  >
                    {{ WHEN_LABEL[w] }}
                  </button>
                </div>
              </UFormField>
              <UFormField
                label="Your organisation email"
                :error="emailError || undefined"
                :help="form.orgKind === 'college' ? 'Your college address: students with the same domain can join automatically.' : 'Your organisation\'s own domain. Gmail and other personal addresses are not accepted.'"
                required
              >
                <UInput
                  v-model="form.email"
                  type="email"
                  placeholder="you@your-company.com"
                  size="lg"
                  class="w-full"
                  autocomplete="email"
                  required
                />
              </UFormField>
              <UFormField
                label="Anything we should know?"
                hint="Optional"
                class="sm:col-span-2"
              >
                <UTextarea
                  v-model="form.message"
                  placeholder="What do you need? (optional)"
                  :rows="3"
                  autoresize
                  class="w-full"
                />
              </UFormField>
              <HumanCheck
                ref="human"
                v-model="token"
                class="sm:col-span-2"
              />
              <UAlert
                v-if="formError"
                color="error"
                variant="subtle"
                :description="formError"
                class="sm:col-span-2"
              />
              <UButton
                type="submit"
                size="xl"
                :loading="sending"
                icon="i-lucide-send"
                block
                class="sm:col-span-2"
              >
                Request seats
              </UButton>
              <p class="flex items-center justify-center gap-1.5 text-xs text-(--ink2) sm:col-span-2">
                <UIcon
                  name="i-lucide-clock"
                  class="size-3.5"
                />A reply within two working days.
              </p>
            </form>
          </div>
        </div>
      </section>

      <!-- Questions -->
      <section class="mx-auto max-w-3xl">
        <h2 class="bp-h3 text-center">
          Questions
        </h2>
        <div class="mt-5 divide-y divide-(--line) rounded-xl border border-(--line) bg-(--card)">
          <details
            v-for="f in faq"
            :key="f.q"
            class="group px-5 py-4"
          >
            <summary class="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-(--ink) [&::-webkit-details-marker]:hidden">
              {{ f.q }}
              <UIcon
                name="i-lucide-chevron-down"
                class="size-4 shrink-0 text-(--ink2) transition-transform group-open:rotate-180"
              />
            </summary>
            <p class="mt-2 text-sm text-(--ink2)">
              {{ f.a }}
            </p>
          </details>
        </div>
      </section>

      <!-- Existing site subscribers keep their billing controls on the account page. -->
      <ClientOnly>
        <p
          v-if="pro"
          class="text-center text-sm text-(--ink2)"
        >
          Already paying on this site?
          <NuxtLink
            :to="localePath('/account')"
            class="font-semibold text-(--signal) hover:underline"
          >Manage your subscription</NuxtLink>
        </p>
      </ClientOnly>
    </div>
  </div>
</template>

<style scoped>
.calc {
  background:
    radial-gradient(60% 80% at 90% 0%, color-mix(in oklab, var(--violet) 55%, transparent), transparent 60%),
    linear-gradient(135deg, var(--navy), var(--signal));
}
.seat-range { accent-color: var(--sky); height: 1.5rem; }
</style>
