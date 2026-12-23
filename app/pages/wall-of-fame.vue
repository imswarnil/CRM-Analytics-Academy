<script setup lang="ts">
import { WALL_PEOPLE, WALL_TYPE_ICONS, WALL_TYPES, type WallPersonType } from '~/data/wall-of-fame'

const localePath = useLocalePath()

const { t, locale, locales } = useI18n()
const title = computed(() => t('wall.title'))
const description = computed(() => t('wall.subtitle'))

useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: title.value, description: description.value })

// Curated people plus approved community nominations (useWall).
const { people } = useWall()
const selected = ref<'all' | WallPersonType>('all')
const filtered = computed(() => selected.value === 'all' ? people.value : people.value.filter(p => p.type === selected.value))
const countFor = (key: 'all' | WallPersonType) => key === 'all' ? people.value.length : people.value.filter(p => p.type === key).length

// Initials for the monogram avatar — a person's own letters, never a made-up face.
const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() ?? '').join('')

useJsonLd({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  'name': title.value,
  'description': description.value,
  'url': `${SITE.url}/wall-of-fame`,
  'inLanguage': locales.value.find(l => l.code === locale.value)?.language || locale.value,
  'itemListElement': WALL_PEOPLE.map((p, i) => ({
    '@type': 'ListItem',
    'position': i + 1,
    'item': {
      '@type': 'Person',
      'name': p.name,
      'url': p.linkedin,
      'description': p.desc,
      ...(p.url ? { sameAs: [p.url] } : {})
    }
  }))
})
</script>

<template>
  <div>
    <BpPageHeader
      :sheet="t('wall.eyebrow')"
      :title="t('wall.title')"
      :lead="t('wall.subtitle')"
      center
    >
      <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
        <UButton
          :to="localePath(NOMINATE_PATH)"
          icon="i-lucide-heart-handshake"
          size="lg"
        >
          {{ t('wall.nominate') }}
        </UButton>
        <ShareBar
          :title="t('wall.title')"
          :text="t('share.wallText')"
        />
      </div>
    </BpPageHeader>

    <div class="mx-auto max-w-(--ui-container) px-4 py-14 sm:px-6 lg:px-8">
      <!-- Filter: a flat segmented control -->
      <div
        class="mx-auto mb-10 flex w-fit max-w-full flex-wrap justify-center gap-1 rounded-[8px] border border-(--line) bg-(--card) p-1"
        role="group"
        :aria-label="t('wall.filter')"
      >
        <button
          v-for="key in (['all', ...WALL_TYPES] as const)"
          :key="key"
          type="button"
          class="flex items-center gap-1.5 rounded-[5px] px-3.5 py-1.5 text-[13px] font-semibold transition-colors"
          :class="selected === key ? 'bg-(--signal) text-white' : 'text-(--ink2) hover:bg-(--ice) hover:text-(--ink)'"
          :aria-pressed="selected === key"
          @click="selected = key"
        >
          <UIcon
            :name="key === 'all' ? 'i-lucide-layout-grid' : WALL_TYPE_ICONS[key]"
            class="size-4"
          />
          {{ key === 'all' ? t('wall.all') : t(`wall.types.${key}`) }}
          <span
            class="tabular-nums"
            :class="selected === key ? 'text-white/70' : 'text-(--x)'"
          >{{ countFor(key) }}</span>
        </button>
      </div>

      <!-- The people, as flat cards -->
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="p in filtered"
          :key="p.name"
          class="person group relative flex flex-col rounded-[8px] border border-(--line) bg-(--card) p-5"
        >
          <div class="flex items-start gap-4">
            <!-- monogram avatar -->
            <span class="relative flex size-12 shrink-0 items-center justify-center rounded-[8px] bg-(--ice) text-base font-bold text-(--signal)">
              <img
                v-if="p.photo"
                :src="p.photo"
                :alt="p.name"
                loading="lazy"
                class="size-full rounded-[8px] object-cover"
              >
              <template v-else>{{ initials(p.name) }}</template>
              <span class="absolute -bottom-1.5 -right-1.5 flex size-6 items-center justify-center rounded-full border-2 border-(--card) bg-(--navy) text-white">
                <UIcon
                  :name="WALL_TYPE_ICONS[p.type]"
                  class="size-3"
                />
              </span>
            </span>
            <div class="min-w-0 flex-1">
              <a
                :href="p.linkedin"
                target="_blank"
                rel="noopener"
                class="block font-bold leading-snug text-(--ink) after:absolute after:inset-0 group-hover:text-(--signal)"
              >{{ p.name }}</a>
              <p class="mt-0.5 text-[11px] font-bold uppercase tracking-[.09em] text-(--label)">
                {{ t(`wall.types.${p.type}`) }}
              </p>
            </div>
          </div>
          <p class="mt-3 text-sm leading-relaxed text-(--ink2)">
            {{ p.desc }}
          </p>
          <div class="mt-4 flex items-center gap-3 border-t border-(--line) pt-3 text-(--ink2)">
            <a
              :href="p.linkedin"
              target="_blank"
              rel="noopener"
              :aria-label="`LinkedIn — ${p.name}`"
              class="relative z-10 inline-flex items-center gap-1.5 text-[13px] font-semibold hover:text-(--signal)"
            >
              <UIcon
                name="i-simple-icons-linkedin"
                class="size-4"
              />LinkedIn
            </a>
            <a
              v-if="p.url"
              :href="p.url"
              target="_blank"
              rel="noopener"
              :aria-label="`${t('wall.visit')} — ${p.name}`"
              class="relative z-10 inline-flex items-center gap-1.5 text-[13px] font-semibold hover:text-(--signal)"
            >
              <UIcon
                :name="p.icon || 'i-lucide-globe'"
                class="size-4"
              />{{ t('wall.visit') }}
            </a>
          </div>
        </li>

        <!-- an open invitation, not a padded stranger -->
        <li>
          <NuxtLink
            :to="localePath(NOMINATE_PATH)"
            class="invite group flex h-full min-h-[11rem] flex-col items-center justify-center gap-3 rounded-[8px] border border-dashed border-(--frost) bg-(--ice)/40 p-5 text-center"
          >
            <span class="flex size-12 items-center justify-center rounded-full bg-(--card) text-(--signal) ring-1 ring-(--frost) transition-transform group-hover:scale-105">
              <UIcon
                name="i-lucide-plus"
                class="size-6"
              />
            </span>
            <span class="font-bold text-(--signal)">{{ t('wall.emptyCaption') }}</span>
            <span class="text-sm text-(--ink2)">{{ t('wall.emptyHint') }}</span>
          </NuxtLink>
        </li>
      </ul>

      <PromoSlot
        unit="horizontal"
        class="mx-auto mt-16 max-w-3xl"
      />

      <section class="graph-paper-navy mt-16 grid items-center gap-6 rounded-[8px] border border-(--line) bg-(--navy) p-8 text-white sm:p-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p class="text-[11px] font-bold uppercase tracking-[.09em] text-blueprint-200">
            {{ t('wall.eyebrow') }}
          </p>
          <h2 class="mt-3 text-3xl font-bold tracking-tight">
            {{ t('wall.nominateTitle') }}
          </h2>
          <p class="mt-3 max-w-xl text-white/75">
            {{ t('wall.nominateDesc') }}
          </p>
        </div>
        <UButton
          :to="localePath(NOMINATE_PATH)"
          color="secondary"
          size="lg"
          icon="i-lucide-heart-handshake"
        >
          {{ t('wall.nominate') }}
        </UButton>
      </section>
    </div>
  </div>
</template>
