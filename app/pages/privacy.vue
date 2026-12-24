<script setup lang="ts">
const { t, tm, rt } = useI18n()
const title = computed(() => t('privacy.seo.title'))
const description = computed(() => t('privacy.seo.description'))

useSeoMeta({ title, ogTitle: title, description, ogDescription: description })
defineOgImage('Docs', { title: title.value, description: description.value })

usePageSchema(() => ({ name: title.value, description: description.value, type: 'WebPage' }))

// Literal values kept out of the copy.
const params = {}

const sections = computed(() =>
  (tm('privacy.sections') as { title: string, body: string }[]).map(s => ({
    title: rt(s.title),
    body: rt(s.body, params)
  }))
)
</script>

<template>
  <div>
    <section class="relative overflow-hidden border-b border-(--line)">
      <UContainer class="relative py-16 sm:py-20">
        <p class="eyebrow mb-5">
          {{ t('privacy.hero.eyebrow') }}
        </p>
        <h1 class="bp-h1">
          {{ title }}
        </h1>
        <p class="mt-4 max-w-2xl bp-lead">
          {{ t('privacy.hero.lead') }}
        </p>
      </UContainer>
    </section>

    <section class="py-16 sm:py-20">
      <UContainer>
        <div class="mx-auto max-w-3xl space-y-10">
          <div
            v-for="(s, i) in sections"
            :key="i"
          >
            <h2 class="text-xl font-bold text-(--ink)">
              {{ s.title }}
            </h2>
            <p class="mt-2 text-(--ink2)">
              {{ s.body }}
            </p>
          </div>
        </div>
      </UContainer>
    </section>
    <div class="mx-auto max-w-(--ui-container) px-4 sm:px-6 lg:px-8" />
  </div>
</template>
