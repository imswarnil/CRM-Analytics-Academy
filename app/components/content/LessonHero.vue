<script setup lang="ts">
/**
 * A lesson's opener: what you will learn, as one short checklist. Used in
 * markdown:
 *
 *   ::lesson-hero{figure="data-model"}
 *   ---
 *   points:
 *     - "What an object, a record and a field are"
 *   ---
 *   ::
 *
 * It used to carry an animated figure on the right; that was removed
 * (2026-12-07) to keep lessons plain. `figure` is still accepted so the
 * markdown in every locale keeps working, and is ignored.
 */
const props = withDefaults(defineProps<{
  figure?: string
  points?: string[]
  label?: string
}>(), { figure: '', points: () => [], label: '' })
const { t } = useI18n()
</script>

<template>
  <section
    v-if="props.points.length"
    class="not-prose my-6 rounded-[6px] border border-(--line) bg-(--card) px-5 py-4"
  >
    <p class="eyebrow">
      {{ props.label || t('lesson.outcomes') }}
    </p>
    <ul class="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
      <li
        v-for="(p, i) in props.points"
        :key="i"
        class="flex gap-2.5 text-[0.9375rem] leading-snug text-(--ink)"
      >
        <UIcon
          name="i-lucide-check"
          class="mt-0.5 size-4 flex-none text-(--signal)"
        />
        <span>{{ p }}</span>
      </li>
    </ul>
  </section>
</template>
