<script setup lang="ts">
/**
 * A pipeline, drawn — coloured nodes joined by arrows.
 *
 * The one diagram every data course needs: raw data → prep → dataset → dashboard,
 * or any ordered flow. A row on wide screens, a column on phones, with the arrow
 * turning to match. Each node carries an icon, a title and a short note, so it
 * reads as a diagram and doubles as a slide.
 *
 * ::flow-rail
 * ---
 * caption: Every lesson in this course builds one piece of this pipeline.
 * steps:
 *   - icon: i-lucide-database
 *     tone: sun
 *     title: Raw data
 *     note: Salesforce objects, CSVs
 *   - icon: i-lucide-chef-hat
 *     tone: violet
 *     title: Recipe
 *     note: Clean, join, enrich
 *   - icon: i-lucide-table-2
 *     tone: sky
 *     title: Dataset
 *     note: Formatted for speed
 *   - icon: i-lucide-layout-dashboard
 *     tone: signal
 *     title: Dashboard
 *     note: People actually use it
 * ---
 * ::
 */
const props = defineProps<{
  steps: {
    title: string
    note?: string
    icon?: string
    tone?: string
  }[]
  caption?: string
}>()
</script>

<template>
  <figure class="not-prose my-8">
    <ol class="flex flex-col items-stretch gap-2 sm:flex-row sm:gap-0">
      <template
        v-for="(s, i) in props.steps"
        :key="i"
      >
        <li
          class="fr-node relative flex flex-1 flex-col items-center overflow-hidden rounded-2xl border border-(--line) bg-(--card) px-3 py-4 text-center"
          :style="{ '--c': `var(--${s.tone ?? 'signal'})` }"
        >
          <span
            class="flex size-12 items-center justify-center rounded-xl"
            :style="{ background: 'color-mix(in oklab, var(--c) 15%, var(--card))', color: 'var(--c)' }"
          >
            <UIcon
              :name="s.icon ?? 'i-lucide-circle-dot'"
              class="size-6"
            />
          </span>
          <p class="mt-2.5 text-sm font-bold leading-tight text-(--ink)">
            {{ s.title }}
          </p>
          <p
            v-if="s.note"
            class="mt-1 text-xs leading-snug text-(--ink2)"
          >
            {{ s.note }}
          </p>
        </li>
        <li
          v-if="i < props.steps.length - 1"
          class="fr-sep flex items-center justify-center text-(--ink2)"
          aria-hidden="true"
        >
          <UIcon
            name="i-lucide-arrow-right"
            class="fr-arrow size-5"
          />
        </li>
      </template>
    </ol>
    <figcaption
      v-if="props.caption"
      class="mt-3 text-center text-xs text-(--ink2)"
    >
      {{ props.caption }}
    </figcaption>
  </figure>
</template>

<style scoped>
/* The separator points down when the rail stacks (mobile) and right when it is
 * a row (≥640px). Driven here rather than with Tailwind responsive utilities so
 * it never depends on which classes the build happens to generate. */
.fr-node {
  box-shadow: 0 10px 30px -22px rgba(3, 45, 96, 0.5);
}
.fr-sep {
  padding: 0.25rem 0;
}
.fr-arrow {
  rotate: 90deg;
}
@media (min-width: 640px) {
  .fr-sep {
    padding: 0 0.25rem;
  }
  .fr-arrow {
    rotate: 0deg;
  }
}
</style>
