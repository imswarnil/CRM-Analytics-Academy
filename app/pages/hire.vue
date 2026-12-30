<script setup lang="ts">
import { AUTHOR } from '~/data/author'

/**
 * /hire — hire the author for CRM Analytics work, on one calm column: who,
 * what, how a project runs, the track record, then how to reach him. Facts come from
 * app/data/author.ts only (the resume), never embellished here.
 * The way in is a LinkedIn message.
 */
const localePath = useLocalePath()
const linkedin = AUTHOR.social.find(s => s.key === 'linkedin')!.url

const title = 'Hire Swarnil — CRM Analytics consultant'
const description = 'Seven years of Salesforce CRM Analytics for sales and revenue teams: data prep, dashboards, SAQL, bindings, security, Einstein Discovery and migrations, delivered end to end.'
useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: 'Hire me for CRM Analytics', description, headline: 'Consulting', spec: '7 YEARS · END TO END' })

const services = [
  { icon: 'i-lucide-workflow', title: 'Data prep and modelling', text: 'Sync, recipes, joins without fan-out, snapshots, one dataset per decision.' },
  { icon: 'i-lucide-layout-dashboard', title: 'Dashboards people open', text: 'Pipeline, forecast, funnel, CPQ and adoption dashboards for Sales, RevOps and leadership.' },
  { icon: 'i-lucide-link-2', title: 'SAQL and bindings', text: 'Interactive dashboards: faceting, selection and results bindings, windowing, compare tables.' },
  { icon: 'i-lucide-shield-check', title: 'Security and performance', text: 'Predicates, sharing inheritance, and slow dashboards made fast.' },
  { icon: 'i-lucide-arrow-right-left', title: 'Migrations', text: 'From Qlik Sense, Tableau or Salesforce reports to CRM Analytics, without breaking continuity.' },
  { icon: 'i-lucide-sparkles', title: 'Einstein Discovery', text: 'Win, churn and risk models, read honestly and put on the record page.' }
]

usePageSchema(() => ({
  name: title,
  description,
  type: 'WebPage',
  trail: [{ name: 'Hire me', path: '/hire' }],
  extra: [{
    '@type': 'ProfessionalService',
    'name': `${AUTHOR.name} — CRM Analytics consulting`,
    'description': description,
    'url': `${SITE.url}/hire`,
    'areaServed': 'Worldwide',
    'availableLanguage': 'English',
    'serviceType': 'Salesforce CRM Analytics consulting',
    'provider': {
      '@type': 'Person',
      'name': AUTHOR.name,
      'url': 'https://imswarnil.com',
      'jobTitle': AUTHOR.role,
      'sameAs': AUTHOR.social.map(s => s.url)
    },
    'knowsAbout': AUTHOR.skills.flatMap(g => g.items),
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'CRM Analytics services',
      'itemListElement': services.map(s => ({
        '@type': 'Offer',
        'itemOffered': { '@type': 'Service', 'name': s.title, 'description': s.text }
      }))
    }
  }]
}))

// How a whole project runs with one person and AI-assisted tooling.
const steps = [
  { icon: 'i-lucide-search', title: 'Discover', text: 'One workshop: the decisions, the audience, the 5 numbers, the data owners.', ai: 'Notes, KPI definitions and a data map drafted the same day.' },
  { icon: 'i-lucide-network', title: 'Model', text: 'Sources, keys, grain and security designed before any build.', ai: 'Field inventories and join checks generated from org metadata.' },
  { icon: 'i-lucide-hammer', title: 'Build', text: 'Recipes, datasets and dashboards in a sandbox, reviewed weekly.', ai: 'SAQL, recipe formulas and dashboard JSON scaffolded, then verified by hand.' },
  { icon: 'i-lucide-rocket', title: 'Ship', text: 'Tested as real users, deployed with the CLI and git, monitored.', ai: 'Test scripts, row-count reconciliation and deploy checks automated.' },
  { icon: 'i-lucide-graduation-cap', title: 'Hand over', text: 'Docs, short videos and a training session, so your team owns it.', ai: 'Runbooks and walkthrough scripts written from the build itself.' }
]
</script>

<template>
  <div class="bg-(--paper)">
    <header class="border-b border-(--line) bg-(--card)">
      <div class="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <p class="eyebrow">
          Consulting
        </p>
        <h1 class="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-(--ink) sm:text-4xl">
          Hire me to build your CRM Analytics, end to end
        </h1>
        <p class="mt-3 text-[1.0625rem] leading-relaxed text-(--ink2)">
          {{ AUTHOR.summary }}
        </p>
        <p class="mt-3 text-sm font-semibold text-(--ink2)">
          {{ AUTHOR.name }} · {{ AUTHOR.role }}, {{ AUTHOR.company }} · {{ AUTHOR.place }}
        </p>
        <div class="mt-6 flex flex-wrap gap-3">
          <UButton
            :to="linkedin"
            target="_blank"
            rel="noopener"
            size="lg"
            icon="i-simple-icons-linkedin"
          >
            Message me on LinkedIn
          </UButton>
        </div>
      </div>
    </header>

    <div class="mx-auto max-w-3xl space-y-10 px-4 py-10 sm:px-6">
      <!-- What I do -->
      <section>
        <h2 class="bp-h3">
          What I can do for you
        </h2>
        <ul class="mt-4 divide-y divide-(--line) overflow-hidden rounded-2xl border border-(--line) bg-(--card)">
          <li
            v-for="s in services"
            :key="s.title"
            class="flex gap-3 px-5 py-4"
          >
            <UIcon
              :name="s.icon"
              class="mt-0.5 size-5 flex-none text-(--signal)"
            />
            <div class="min-w-0">
              <h3 class="font-bold text-(--ink)">
                {{ s.title }}
              </h3>
              <p class="mt-0.5 text-sm leading-relaxed text-(--ink2)">
                {{ s.text }}
              </p>
            </div>
          </li>
        </ul>
      </section>

      <!-- How a project runs: one person, AI-assisted -->
      <section>
        <h2 class="bp-h3">
          How a project runs
        </h2>
        <p class="mt-2 text-(--ink2)">
          One person, no hand-offs. I use AI tools to move faster on code, documentation and testing, and I check every number myself.
        </p>
        <ol class="mt-4 divide-y divide-(--line) overflow-hidden rounded-2xl border border-(--line) bg-(--card)">
          <li
            v-for="(st, i) in steps"
            :key="st.title"
            class="flex gap-3 px-5 py-4"
          >
            <span class="flex size-6 flex-none items-center justify-center rounded-full bg-(--signal) text-xs font-extrabold text-(--card)">{{ i + 1 }}</span>
            <div class="min-w-0">
              <h3 class="font-bold text-(--ink)">
                {{ st.title }}
              </h3>
              <p class="mt-0.5 text-sm leading-relaxed text-(--ink2)">
                {{ st.text }} {{ st.ai }}
              </p>
            </div>
          </li>
        </ol>
      </section>

      <!-- Track record -->
      <section>
        <h2 class="bp-h3">
          Track record
        </h2>
        <ul class="mt-4 space-y-2.5">
          <li
            v-for="h in AUTHOR.highlights"
            :key="h"
            class="flex gap-3 text-[0.9375rem] leading-relaxed text-(--ink)"
          >
            <UIcon
              name="i-lucide-check"
              class="mt-1 size-4 flex-none text-(--signal)"
            />{{ h }}
          </li>
        </ul>
        <p class="mt-4 text-sm text-(--ink2)">
          The full work history is on the
          <NuxtLink
            :to="localePath('/about')"
            class="font-semibold text-(--signal) hover:underline"
          >About page</NuxtLink>.
        </p>
      </section>

      <section class="rounded-2xl border border-(--line) bg-(--card) p-5 sm:p-8">
        <h2 class="bp-h3">
          Tell me about your project
        </h2>
        <p class="mt-2 text-sm text-(--ink2)">
          A few lines is enough: what you need, and who it is for.
        </p>
        <UButton
          :to="linkedin"
          target="_blank"
          rel="noopener"
          size="lg"
          icon="i-simple-icons-linkedin"
          class="mt-5"
        >
          Message me on LinkedIn
        </UButton>
      </section>
    </div>
  </div>
</template>
