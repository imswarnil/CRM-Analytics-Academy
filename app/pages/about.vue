<script setup lang="ts">
import { AUTHOR } from '~/data/author'
import { ROADMAP } from '~/data/roadmap'

const { t } = useI18n()
const localePath = useLocalePath()
const title = computed(() => t('seo.aboutTitle'))
const description = computed(() => t('seo.aboutDesc'))

useSeoMeta({
  title,
  ogTitle: title,
  description,
  ogDescription: description
})

defineOgImage('Docs', { title: title.value, description: description.value })

usePageSchema(() => ({
  name: title.value,
  description: description.value,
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

// About: who teaches this and why it exists, in four short blocks — the
// person, what the training is, the work behind it, and what to do next.
const PILLARS = [
  { key: 'free', icon: 'i-lucide-gift', tone: 'var(--leaf)' },
  { key: 'path', icon: 'i-lucide-route', tone: 'var(--signal)' },
  { key: 'hands', icon: 'i-lucide-database', tone: 'var(--violet)' }
]
const skills = AUTHOR.skills.filter(g => ['GTM', 'Salesforce', 'Data'].includes(g.group))
const stats = computed(() => [
  { value: '7+', label: t('about.stats.years') },
  { value: String(ROADMAP.length), label: t('about.stats.sections') },
  { value: '7', label: t('about.stats.languages') }
])
const links = AUTHOR.social.filter(s => ['linkedin', 'github', 'site'].includes(s.key))
</script>

<template>
  <div>
    <!-- Who -->
    <section class="border-b border-(--line) bg-(--card)">
      <div class="mx-auto grid max-w-(--ui-container) items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:px-8">
        <div>
          <p class="eyebrow">
            {{ t('about.header.sheet') }}
          </p>
          <h1 class="bp-h2 mt-2">
            {{ t('about.page.title') }}
          </h1>
          <p class="mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-(--ink2)">
            {{ t('about.page.lead') }}
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <UButton
              :to="localePath('/training')"
              size="lg"
              icon="i-lucide-circle-play"
            >
              {{ t('home.hero.start') }}
            </UButton>
            <UButton
              :to="localePath('/hire')"
              size="lg"
              color="neutral"
              variant="outline"
              icon="i-lucide-briefcase"
            >
              {{ t('nav.hire') }}
            </UButton>
          </div>
        </div>

        <div class="rounded-3xl border border-(--line) bg-(--paper) p-6">
          <div class="flex items-center gap-4">
            <span class="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-(--signal) to-(--violet) text-xl font-extrabold text-white">{{ AUTHOR.initials }}</span>
            <div>
              <p class="text-xl font-bold text-(--ink)">
                {{ AUTHOR.name }}
              </p>
              <p class="text-sm text-(--ink2)">
                {{ AUTHOR.role }} · {{ AUTHOR.company }}
              </p>
              <p class="mt-0.5 flex items-center gap-1 text-xs text-(--ink2)">
                <UIcon
                  name="i-lucide-map-pin"
                  class="size-3.5"
                />{{ AUTHOR.place }}
              </p>
            </div>
          </div>
          <dl class="mt-5 grid grid-cols-3 gap-2">
            <div
              v-for="st in stats"
              :key="st.label"
              class="rounded-2xl bg-(--card) px-3 py-3 text-center"
            >
              <dd class="text-2xl font-extrabold tabular-nums text-(--signal)">
                {{ st.value }}
              </dd>
              <dt class="text-xs text-(--ink2)">
                {{ st.label }}
              </dt>
            </div>
          </dl>
          <div class="mt-5 flex flex-wrap gap-2">
            <UButton
              v-for="l in links"
              :key="l.key"
              :to="l.url"
              target="_blank"
              :icon="l.icon"
              size="sm"
              color="neutral"
              variant="outline"
            >
              {{ l.label }}
            </UButton>
          </div>
        </div>
      </div>
    </section>

    <!-- What the training is -->
    <section class="mx-auto max-w-(--ui-container) px-4 pt-12 sm:px-6 lg:px-8">
      <h2 class="bp-h3">
        {{ t('about.what.title') }}
      </h2>
      <ul class="mt-5 grid divide-(--line) overflow-hidden rounded-3xl border border-(--line) bg-(--card) max-md:divide-y md:grid-cols-3 md:divide-x">
        <li
          v-for="p in PILLARS"
          :key="p.key"
          class="flex items-start gap-3 p-5"
          :style="{ '--tone': p.tone }"
        >
          <UIcon
            :name="p.icon"
            class="mt-0.5 size-6 shrink-0 text-(--tone)"
          />
          <span>
            <span class="block font-bold text-(--ink)">{{ t(`about.page.pillars.${p.key}`) }}</span>
            <span class="mt-0.5 block text-sm leading-relaxed text-(--ink2)">{{ t(`about.what.${p.key}`) }}</span>
          </span>
        </li>
      </ul>
    </section>

    <!-- The work behind it -->
    <section class="mx-auto grid max-w-(--ui-container) gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:px-8">
      <div>
        <h2 class="bp-h3">
          {{ t('about.work.title') }}
        </h2>
        <ol class="mt-5 border-s-2 border-(--line) ps-5">
          <li
            v-for="r in AUTHOR.roles"
            :key="r.years"
            class="relative pb-6 last:pb-0"
          >
            <span
              class="absolute -start-[1.72rem] top-1 size-3 rounded-full ring-4 ring-(--paper)"
              :class="r.current ? 'bg-(--signal)' : 'bg-(--line)'"
            />
            <p class="text-xs font-bold text-(--label)">
              {{ r.years }}
            </p>
            <p class="mt-0.5 font-bold text-(--ink)">
              {{ r.title }}
            </p>
            <p class="text-sm text-(--ink2)">
              {{ r.company }} · {{ r.place }}
            </p>
          </li>
        </ol>
      </div>
      <div>
        <h2 class="bp-h3">
          {{ t('about.built.title') }}
        </h2>
        <ul class="mt-5 space-y-3">
          <li
            v-for="h in AUTHOR.highlights"
            :key="h"
            class="flex gap-3 rounded-2xl border border-(--line) bg-(--card) p-4 text-[0.9375rem] leading-relaxed text-(--ink)"
          >
            <UIcon
              name="i-lucide-circle-check-big"
              class="mt-0.5 size-5 shrink-0 text-(--leaf)"
            />{{ h }}
          </li>
        </ul>
        <div class="mt-6 space-y-3">
          <div
            v-for="g in skills"
            :key="g.group"
            class="flex flex-wrap items-center gap-1.5"
          >
            <span class="w-20 shrink-0 text-xs font-bold text-(--label)">{{ g.group }}</span>
            <span
              v-for="i in g.items.slice(0, 7)"
              :key="i"
              class="rounded-full border border-(--line) bg-(--card) px-2.5 py-1 text-xs font-semibold text-(--ink)"
            >{{ i }}</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
