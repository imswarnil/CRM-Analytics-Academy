<script setup lang="ts">
/**
 * A definition, first.
 *
 * First-principles teaching names the thing and defines it precisely before any
 * example. This renders that moment: a coloured icon, the term, the precise
 * one-line definition, an optional plain-words analogy, and where the definition
 * comes from — so a learner trusts it and a video can read it straight off.
 *
 * ::term-card
 * ---
 * term: Dataset
 * icon: i-lucide-table-2
 * tone: sky
 * definition: A set of source data, specially formatted and optimised for fast, interactive exploration.
 * plain: A spreadsheet on steroids — shaped so you can slice millions of rows in a single click.
 * source: Salesforce Trailhead
 * ---
 * ::
 */
const props = withDefaults(defineProps<{
  term: string
  definition: string
  icon?: string
  /** A palette tone: signal, sky, violet, teal, pink, sun, leaf. */
  tone?: string
  /** A plain-words analogy, shown under the definition. */
  plain?: string
  /** Where the definition comes from, shown in the footer. */
  source?: string
}>(), { icon: 'i-lucide-book-marked', tone: 'signal' })
</script>

<template>
  <figure
    class="not-prose my-6"
    :style="{ '--c': `var(--${props.tone})` }"
  >
    <div class="tc-elev relative overflow-hidden rounded-2xl border border-(--line) bg-(--card)">
      <span
        class="absolute inset-y-0 start-0 w-1.5"
        :style="{ background: 'var(--c)' }"
        aria-hidden="true"
      />
      <div class="flex gap-4 p-5 ps-6">
        <span
          class="flex size-12 flex-none items-center justify-center rounded-xl"
          :style="{ background: 'color-mix(in oklab, var(--c) 15%, var(--card))', color: 'var(--c)' }"
        >
          <UIcon
            :name="props.icon"
            class="size-6"
          />
        </span>
        <div class="min-w-0">
          <p
            class="text-[11px] font-bold uppercase tracking-wider"
            :style="{ color: 'var(--c)' }"
          >
            Definition
          </p>
          <h4 class="mt-0.5 text-lg font-extrabold leading-tight text-(--ink)">
            {{ props.term }}
          </h4>
          <p class="mt-2 text-[0.975rem] leading-relaxed text-(--ink)">
            {{ props.definition }}
          </p>
          <p
            v-if="props.plain"
            class="mt-2.5 text-sm leading-relaxed text-(--ink2)"
          >
            <span class="font-semibold text-(--ink)">In plain words — </span>{{ props.plain }}
          </p>
        </div>
      </div>
      <div
        v-if="props.source"
        class="flex items-center gap-1.5 border-t border-(--line) bg-(--ice) px-6 py-2 text-[11px] font-semibold uppercase tracking-wide text-(--ink2)"
      >
        <UIcon
          name="i-lucide-badge-check"
          class="size-3.5"
          :style="{ color: 'var(--c)' }"
        />
        Source · {{ props.source }}
      </div>
    </div>
  </figure>
</template>

<style scoped>
/* Authored here, not as a Tailwind arbitrary class, so the depth ships in dev
 * and production alike regardless of which utilities the scan generates. */
.tc-elev {
  box-shadow: 0 10px 30px -20px rgba(3, 45, 96, 0.45);
}
</style>
