<script setup lang="ts">
/**
 * A grid of concept tiles — each a coloured icon, a title and a line.
 *
 * For "the pieces of X" moments: the building blocks of CRM Analytics, the jobs
 * a tool does, the parts of the business. Each tile carries its own palette
 * tone, so a set of ideas reads as a set at a glance instead of a wall of text.
 *
 * ::concept-grid
 * ---
 * columns: 2
 * items:
 *   - icon: i-lucide-table-2
 *     tone: sky
 *     title: Datasets
 *     description: The data, specially formatted for fast exploration.
 *   - icon: i-lucide-scan-search
 *     tone: violet
 *     title: Lenses
 *     description: One exploration of a dataset, as a chart.
 * ---
 * ::
 */
const props = withDefaults(defineProps<{
  items: {
    title: string
    description?: string
    icon?: string
    tone?: string
  }[]
  /** 2, 3 or 4 columns on wide screens. Default 2. */
  columns?: number
}>(), { columns: 2 })

const COLS: Record<number, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'sm:grid-cols-2 lg:grid-cols-4'
}
const cols = computed(() => COLS[props.columns] ?? COLS[2])
</script>

<template>
  <figure class="not-prose my-8">
    <div
      class="grid gap-3"
      :class="cols"
    >
      <div
        v-for="(it, i) in props.items"
        :key="i"
        class="cg-tile relative overflow-hidden rounded-2xl border border-(--line) bg-(--card) p-5"
        :style="{ '--c': `var(--${it.tone ?? 'signal'})` }"
      >
        <span
          class="absolute inset-x-0 top-0 h-1"
          :style="{ background: 'var(--c)' }"
          aria-hidden="true"
        />
        <span
          class="flex size-11 items-center justify-center rounded-xl"
          :style="{ background: 'color-mix(in oklab, var(--c) 15%, var(--card))', color: 'var(--c)' }"
        >
          <UIcon
            :name="it.icon ?? 'i-lucide-circle-dot'"
            class="size-6"
          />
        </span>
        <h4 class="mt-3 text-base font-bold leading-tight text-(--ink)">
          {{ it.title }}
        </h4>
        <p
          v-if="it.description"
          class="mt-1.5 text-sm leading-relaxed text-(--ink2)"
        >
          {{ it.description }}
        </p>
      </div>
    </div>
  </figure>
</template>

<style scoped>
/* Depth and hover authored here so they survive regardless of the Tailwind
 * scan (arbitrary shadow values are not always generated for new files). */
.cg-tile {
  box-shadow: 0 10px 30px -22px rgba(3, 45, 96, 0.5);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
.cg-tile:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 36px -22px rgba(3, 45, 96, 0.55);
}
</style>
