<script setup lang="ts">
/**
 * /pro — pricing.
 *
 *   Free    every free lesson and article
 *   Member  a YouTube channel membership: member-only lessons carry a
 *           member-only YouTube video, and YouTube decides who can play it.
 *           Nothing is paid or verified on this site; the page only explains
 *           it and links to the channel's Join page.
 *   Teams   seats for companies, colleges and teams — a price calculator
 *           (seatQuote, an estimate) beside a talk-to-sales form
 *           → POST /api/leads (kept in our own database), then an org in /admin
 */
const { locale } = useI18n()
const localePath = useLocalePath()
const { user } = useAuth()
const { pro } = useProgress()

const JOIN_URL = `${SITE.youtube}/join`
const usd = (n: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(n)

interface PlanColumn {
  id: 'free' | 'member' | 'teams'
  name: string
  tagline: string
  price: string
  unit: string
}
const columns: PlanColumn[] = [
  { id: 'free', name: 'Free', tagline: 'Start today. No card.', price: usd(0), unit: 'forever' },
  { id: 'member', name: 'Member', tagline: 'Join on YouTube. Cancel there any time.', price: 'YouTube', unit: 'Price shown on YouTube' },
  { id: 'teams', name: 'Teams', tagline: 'Seats for companies, colleges and teams.', price: 'Custom', unit: 'Per seat, invoiced yearly' }
]
// One list of rows, so the three plans read as a single comparison.
const rows: { label: string, has: PlanColumn['id'][] }[] = [
  { label: 'Every free lesson and article', has: ['free', 'member', 'teams'] },
  { label: 'Practice in your own Salesforce org', has: ['free', 'member', 'teams'] },
  { label: 'Every member-only video lesson', has: ['member'] },
  { label: 'New member videos as they are published', has: ['member'] },
  { label: 'Seats, a join code and progress for admins', has: ['teams'] },
  { label: 'Invoiced billing and volume pricing', has: ['teams'] }
]
const steps = [
  { icon: 'i-simple-icons-youtube', title: 'Join the channel', body: 'Pick a membership on YouTube.' },
  { icon: 'i-lucide-lock-open', title: 'Open a member-only lesson', body: 'Any lesson here marked for members.' },
  { icon: 'i-lucide-circle-play', title: 'Sign in and watch', body: 'Sign in to YouTube in the player.' }
]
const faq = [
  { q: 'What do members get?', a: 'Every member-only video lesson, including new ones as they are published. Free lessons and articles stay free for everyone.' },
  { q: 'How do I join?', a: 'Press Join on YouTube, choose a membership on the channel and pay there. YouTube sets the price for your country and handles billing; you can cancel on YouTube at any time.' },
  { q: 'I joined, why is the video locked?', a: 'The player only knows you are a member when you are signed in to YouTube in the same browser, with the account that joined. If the embedded player still will not play, open the video on YouTube.' },
  { q: 'Can my team get access?', a: 'Yes. Seats cover a company, college or team on one invoice. Price it with the calculator below and send the request.' }
]

/* --- Teams & institutions: a short seat request ---------------------------------- */
const TEAM_FEATURES = ['Full access for every member', 'One join code; colleges can limit it to their email domain', 'Seat management and progress for admins', 'Invoiced billing and volume pricing', 'Onboarding help for your org']
const NEXT_STEPS = ['You get a reply with a quote and an invoice.', 'Your organisation is set up with its seats and a join code.', 'Your people join with the code and start learning.']
const KIND_LABEL: Record<OrgKind, string> = { company: 'Company', college: 'College', team: 'Team' }
const WHEN_LABEL = { now: 'This month', quarter: 'This quarter', exploring: 'Just exploring' } as const
const GENERIC_ERROR = 'That did not go through. Please try again.'
const form = reactive({ orgKind: 'company' as OrgKind, company: '', seats: 25, when: 'now' as 'now' | 'quarter' | 'exploring', email: '', message: '', website: '' })
watch(user, u => (form.email ||= u?.email ?? ''), { immediate: true })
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
  if (!token.value) {
    formError.value = 'One moment, still checking you are human.'
    return
  }
  sending.value = true
  try {
    const source = (useNuxtApp().$firstTouch as (() => string) | undefined)?.() ?? ''
    await $fetch('/api/leads', {
      method: 'POST',
      body: { product: 'seats', company: form.company, orgKind: form.orgKind, seats: form.seats, email: form.email, message: [`Start: ${form.when}`, quote.value.custom ? 'Estimate: custom quote' : `Estimate shown: ${quote.value.perSeat} USD a seat, ${quote.value.total} USD a year (${quote.value.off}% off)`, form.message.trim()].filter(Boolean).join('\n'), website: form.website, token: token.value, locale: locale.value, source, landing: '/pro' }
    })
    sent.value = true
  } catch (e) {
    formError.value = apiError(e) || GENERIC_ERROR
    human.value?.reset()
  } finally {
    sending.value = false
  }
}

const title = `${SITE.name} pricing: free, YouTube members and team seats`
const description = 'Learn Salesforce CRM Analytics free. Join the YouTube channel as a member to watch every member-only video lesson, or price seats for a company, college or team.'
useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: 'Start free. Join on YouTube for every video.', description, headline: 'Pricing', spec: 'FREE · YOUTUBE MEMBERS · TEAM SEATS' })
usePageSchema(() => ({
  name: title,
  description,
  type: 'WebPage',
  trail: [{ name: 'Pricing', path: '/pro' }],
  extra: [{
    '@type': 'Product',
    'name': SITE.name,
    'description': 'Free lessons and articles on Salesforce CRM Analytics. Member-only video lessons come with a YouTube channel membership, paid and managed on YouTube.',
    'brand': { '@type': 'Organization', 'name': SITE.name },
    'offers': [
      { '@type': 'Offer', 'name': 'Free', 'price': '0', 'priceCurrency': 'USD', 'url': `${SITE.url}/training` }
    ]
  }]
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
          Start free. Join on YouTube for every video.
        </h1>
        <p class="mx-auto mt-3 max-w-xl text-[1.0625rem] text-(--ink2)">
          Nothing to pay on this site. Members join the YouTube channel and watch the member-only lessons here.
        </p>
      </div>
    </section>

    <div
      id="plans"
      class="mx-auto max-w-(--ui-container) scroll-mt-24 space-y-14 px-4 py-10 sm:px-6 lg:px-8"
    >
      <!-- One comparison: Free · Member (YouTube) · Teams -->
      <section class="mx-auto max-w-5xl">
        <div class="grid overflow-hidden rounded-xl border border-(--line) bg-(--card) shadow-(--soft) lg:grid-cols-3">
          <article
            v-for="c in columns"
            :key="c.id"
            class="flex flex-col border-(--line) p-6 max-lg:border-t max-lg:first:border-t-0 sm:p-7 lg:border-s lg:first:border-s-0"
            :class="c.id === 'member' ? 'bg-(--ice)' : ''"
          >
            <div class="flex items-center justify-between gap-2">
              <h2 class="flex items-center gap-2 text-lg font-bold text-(--ink)">
                <UIcon
                  v-if="c.id === 'member'"
                  name="i-simple-icons-youtube"
                  class="size-5 text-(--signal)"
                />{{ c.name }}
              </h2>
              <span
                v-if="c.id === 'member'"
                class="rounded-full bg-(--signal) px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[.09em] whitespace-nowrap text-white"
              >Every video</span>
            </div>
            <p class="mt-1 text-sm text-(--ink2)">
              {{ c.tagline }}
            </p>
            <p class="mt-5 text-4xl font-bold tracking-tight tabular-nums text-(--ink)">
              {{ c.price }}
            </p>
            <p class="mt-1 text-sm text-(--ink2)">
              {{ c.unit }}
            </p>
            <UButton
              v-if="c.id === 'free'"
              :to="localePath('/training')"
              block
              size="lg"
              color="neutral"
              variant="outline"
              class="mt-5"
            >
              Start training
            </UButton>
            <UButton
              v-else-if="c.id === 'member'"
              :to="JOIN_URL"
              target="_blank"
              rel="noopener"
              external
              block
              size="lg"
              icon="i-simple-icons-youtube"
              class="mt-5"
            >
              Join on YouTube
            </UButton>
            <UButton
              v-else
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
                v-for="r in rows"
                :key="r.label"
                class="flex items-start gap-2.5 text-sm"
                :class="r.has.includes(c.id) ? 'text-(--ink)' : 'text-(--ink2) opacity-60'"
              >
                <UIcon
                  :name="r.has.includes(c.id) ? 'i-lucide-check' : 'i-lucide-minus'"
                  class="mt-0.5 size-4 shrink-0"
                  :class="r.has.includes(c.id) ? 'text-(--signal)' : ''"
                />
                <span>{{ r.label }}<span class="sr-only">{{ r.has.includes(c.id) ? ': included' : ': not included' }}</span></span>
              </li>
            </ul>
          </article>
        </div>

        <!-- How membership works -->
        <ol class="mt-4 grid gap-3 sm:grid-cols-3">
          <li
            v-for="(s, i) in steps"
            :key="s.title"
            class="flex items-start gap-3 rounded-lg border border-(--line) bg-(--card) p-4"
          >
            <span class="tone-fill flex size-9 shrink-0 items-center justify-center rounded-lg">
              <UIcon
                :name="s.icon"
                class="size-4.5"
              />
            </span>
            <span class="min-w-0">
              <span class="block text-sm font-bold text-(--ink)">{{ i + 1 }}. {{ s.title }}</span>
              <span class="block text-sm text-(--ink2)">{{ s.body }}</span>
            </span>
          </li>
        </ol>
        <p class="mt-4 text-center text-sm text-(--ink2)">
          Membership is paid and managed on YouTube. This site never takes your card.
        </p>
      </section>

      <!-- Seats: price it, then talk to sales -->
      <section
        id="teams"
        class="scroll-mt-24"
      >
        <div class="mx-auto max-w-2xl text-center">
          <p class="eyebrow">
            Teams, companies and colleges
          </p>
          <h2 class="bp-h2 mt-3">
            Price it for your team
          </h2>
          <p class="mt-3 text-(--ink2)">
            Full access for every seat, billed once a year. Move the slider to see the price.
          </p>
        </div>
        <div class="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <!-- The calculator -->
          <div class="calc flex flex-col rounded-3xl p-6 text-white sm:p-8">
            <label
              for="seat-range"
              class="flex items-baseline justify-between gap-3 font-bold"
            >
              {{ form.orgKind === 'college' ? 'How many students?' : 'Seats' }}
              <span class="text-4xl font-extrabold tabular-nums">{{ quote.seats }}{{ quote.custom ? '+' : '' }}</span>
            </label>
            <input
              id="seat-range"
              v-model.number="form.seats"
              type="range"
              min="2"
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
                  <span class="text-sm text-white/80">per seat, per year</span>
                </p>
                <p class="mt-2 flex flex-wrap items-center gap-2 text-sm text-white/80">
                  <span class="rounded-full bg-white px-2.5 py-0.5 font-bold text-(--navy)">{{ quote.off }}% volume discount</span>
                  <span class="line-through">List price {{ usd(quote.list) }} a seat</span>
                </p>
                <p class="mt-6 border-t border-white/20 pt-4 text-sm text-white/80">
                  Estimated total per year
                </p>
                <p class="text-3xl font-extrabold tabular-nums">
                  {{ usd(quote.total) }}
                </p>
              </template>
            </div>
            <ul class="mt-6 space-y-2">
              <li
                v-for="n in 5"
                :key="n"
                class="flex items-start gap-2 text-sm text-white/90"
              >
                <UIcon
                  name="i-lucide-check"
                  class="mt-0.5 size-4 shrink-0 text-white"
                />{{ TEAM_FEATURES[n - 1] }}
              </li>
            </ul>
            <p class="mt-5 text-xs text-white/70">
              An estimate, not an invoice. Colleges and non-profits can ask for education pricing.
            </p>
          </div>

          <!-- Talk to sales -->
          <div class="rounded-3xl border border-(--line) bg-(--card) p-6 shadow-(--soft) sm:p-8">
            <h3 class="flex items-center gap-2 text-xl font-bold text-(--ink)">
              <UIcon
                name="i-lucide-message-square-plus"
                class="size-5 text-(--signal)"
              />Talk to sales
            </h3>
            <p class="mb-6 mt-1 text-sm text-(--ink2)">
              Send the numbers above and we reply with a quote.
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
                      :name="{ company: 'i-lucide-building-2', college: 'i-lucide-graduation-cap', team: 'i-lucide-users' }[k]"
                      class="size-5"
                    />{{ KIND_LABEL[k] }}
                  </button>
                </div>
              </UFormField>
              <UFormField
                :label="form.orgKind === 'college' ? 'College or university' : 'Organisation name'"
                required
              >
                <UInput
                  v-model="form.company"
                  placeholder="Company, college or team name"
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
                label="Your work email"
                :help="form.orgKind === 'college' ? 'Use your college email: students with the same domain can join automatically.' : undefined"
                required
              >
                <UInput
                  v-model="form.email"
                  type="email"
                  placeholder="Email"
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
                Talk to sales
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
