<script setup lang="ts">
import { AUTHOR } from '~/data/author'

const localePath = useLocalePath()
const title = 'About'
const description = 'The story behind CRM Analytics Academy, free training for Salesforce CRM Analytics, and the person who builds it.'

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

defineOgImage('Docs', { title, description })

usePageSchema(() => ({
  name: title,
  description,
  type: 'AboutPage',
  extra: [{
    '@type': 'Person',
    'name': AUTHOR.name,
    'url': 'https://imswarnil.com',
    'image': `${SITE.url}${AUTHOR.avatar}`,
    'description': AUTHOR.summary,
    'jobTitle': AUTHOR.role,
    'worksFor': { '@type': 'Organization', 'name': AUTHOR.company },
    'workLocation': { '@type': 'Place', 'name': AUTHOR.place },
    'alumniOf': { '@type': 'CollegeOrUniversity', 'name': AUTHOR.education.school },
    'hasOccupation': AUTHOR.roles.map(r => ({ '@type': 'Occupation', 'name': r.title, 'description': `${r.company}, ${r.place} (${r.years})` })),
    'knowsAbout': AUTHOR.skills.flatMap(g => g.items),
    'sameAs': AUTHOR.social.map(s => s.url)
  }]
}))

// About: one centred column. Who, what this is, then the work history as the
// main thread, skills and one way to get in touch. Facts come from AUTHOR only.
const linkedin = AUTHOR.social.find(s => s.key === 'linkedin')
const socials = AUTHOR.social.filter(s => ['site', 'github', 'x', 'instagram'].includes(s.key))

// One line per role, shortened from AUTHOR.highlights. Roles without a
// recorded highlight show only their title, company, place and dates.
const ROLE_NOTES: Record<string, string> = {
  'Education First': 'Migrated Qlik Sense reporting to CRM Analytics, keeping Sales, Marketing and Customer Service running throughout.',
  'Twilio': 'Owned GTM analytics for Sales Operations: pipeline, forecast, funnel velocity and CPQ dashboards in CRM Analytics.'
}
const roles = AUTHOR.roles.map(r => ({ ...r, note: ROLE_NOTES[r.company] }))

const skills = AUTHOR.skills
  .filter(g => ['Salesforce', 'Data', 'GTM'].includes(g.group))
  .flatMap(g => g.items.slice(0, 5))

// Years of experience, from the earliest role's start year — so the intro
// stays true without a number to maintain by hand.
const yearsOfExperience = computed(() => {
  const start = Math.min(...AUTHOR.roles.map(r => parseInt(r.years, 10)).filter(n => !isNaN(n)))
  return new Date().getFullYear() - start
})
</script>

<template>
  <div class="mx-auto w-full max-w-[44rem] px-4 pb-16 pt-10 sm:px-6 sm:pb-24 sm:pt-16">
    <!-- Who -->
    <header class="flex flex-col items-center text-center">
      <span
        class="flex size-16 items-center justify-center rounded-full bg-(--signal) text-xl font-extrabold tracking-wide text-white"
        aria-hidden="true"
      >{{ AUTHOR.initials }}</span>
      <p class="eyebrow mt-5">
        About
      </p>
      <h1 class="bp-h2 mt-2">
        {{ AUTHOR.name }}
      </h1>
      <p class="mt-2 text-[1.0625rem] text-(--ink2)">
        {{ AUTHOR.role }} at {{ AUTHOR.company }}, {{ AUTHOR.place }}
      </p>
      <div class="mt-6 flex flex-wrap justify-center gap-3">
        <UButton
          :to="localePath('/training')"
          size="lg"
          icon="i-lucide-circle-play"
        >
          Start training
        </UButton>
        <UButton
          v-if="linkedin"
          :to="linkedin.url"
          target="_blank"
          rel="noopener"
          size="lg"
          color="neutral"
          variant="outline"
          :icon="linkedin.icon"
        >
          LinkedIn
        </UButton>
      </div>
      <ul class="mt-4 flex items-center justify-center gap-1">
        <li
          v-for="s in socials"
          :key="s.key"
        >
          <UButton
            :to="s.url"
            target="_blank"
            rel="noopener"
            :icon="s.icon"
            :aria-label="s.label"
            :title="s.label"
            color="neutral"
            variant="ghost"
            size="md"
          />
        </li>
      </ul>
    </header>

    <!-- Introduction -->
    <section class="mt-12 border-t border-(--line) pt-10 sm:mt-14 sm:pt-12">
      <h2 class="bp-h3">
        Hi, I'm Swarnil
      </h2>
      <div class="mt-3 space-y-4 text-[1.0625rem] leading-relaxed text-(--ink2)">
        <p>
          I'm a Salesforce engineer in {{ AUTHOR.place }}, and I've spent
          {{ yearsOfExperience }} years turning go-to-market data — pipeline, funnel,
          CPQ, forecasting and product usage — into dashboards that sales teams
          actually open every morning. I've done that for Twilio, Cognizant,
          Accenture and now {{ AUTHOR.company }}.
        </p>
        <p>
          I built {{ SITE.name }} to teach CRM Analytics the way I learned it on the
          job: in order, on real data, in a free org that is yours alone. Off the
          clock I build the whole thing end to end — the site, the theme it runs on,
          the design system under the theme, and the lessons on top.
        </p>
      </div>
    </section>

    <!-- What this is -->
    <section class="mt-12 sm:mt-14">
      <h2 class="bp-h3">
        What this is
      </h2>
      <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
        {{ SITE.name }} is free training for Salesforce CRM Analytics.
        The lessons are videos, in the order you would learn the work on the job,
        and you build every dashboard in your own Salesforce org.
      </p>
    </section>

    <!-- Work history -->
    <section class="mt-12 sm:mt-14">
      <h2 class="bp-h3">
        Work history
      </h2>
      <ol class="mt-6 border-s-2 border-(--line) ps-6">
        <li
          v-for="r in roles"
          :key="r.years"
          class="relative pb-8"
        >
          <span
            class="absolute -start-[1.9375rem] top-1.5 size-3 rounded-full ring-4 ring-(--paper)"
            :class="r.current ? 'bg-(--signal)' : 'bg-(--line)'"
            aria-hidden="true"
          />
          <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
            <h3 class="font-bold text-(--ink)">
              {{ r.title }}
            </h3>
            <p class="text-sm font-semibold tabular-nums text-(--label)">
              {{ r.years }}<template v-if="r.current">
                now
              </template>
            </p>
          </div>
          <p class="mt-0.5 text-sm text-(--ink2)">
            {{ r.company }} · {{ r.place }}
          </p>
          <p
            v-if="r.note"
            class="mt-2 text-[0.9375rem] leading-relaxed text-(--ink2)"
          >
            {{ r.note }}
          </p>
        </li>
        <li class="relative">
          <span
            class="absolute -start-[1.9375rem] top-1.5 size-3 rounded-full bg-(--line) ring-4 ring-(--paper)"
            aria-hidden="true"
          />
          <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
            <h3 class="font-bold text-(--ink)">
              {{ AUTHOR.education.degree }}
            </h3>
            <p class="text-sm font-semibold tabular-nums text-(--label)">
              {{ AUTHOR.education.years }}
            </p>
          </div>
          <p class="mt-0.5 text-sm text-(--ink2)">
            {{ AUTHOR.education.school }}
          </p>
        </li>
      </ol>
    </section>

    <!-- Skills -->
    <section class="mt-12 sm:mt-14">
      <h2 class="bp-h3">
        Skills
      </h2>
      <ul class="mt-4 flex flex-wrap gap-2">
        <li
          v-for="s in skills"
          :key="s"
          class="rounded-full border border-(--line) bg-(--card) px-3 py-1 text-sm font-medium text-(--ink)"
        >
          {{ s }}
        </li>
      </ul>
    </section>

    <!-- Next -->
    <p class="mt-12 border-t border-(--line) pt-8 text-center text-[1.0625rem] text-(--ink2) sm:mt-14">
      Need this kind of work on your team?
      <NuxtLink
        :to="localePath('/hire')"
        class="font-semibold text-(--signal) underline-offset-4 hover:underline"
      >Hire me</NuxtLink>.
    </p>
  </div>
</template>
