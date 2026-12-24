<script setup lang="ts">
// The hero's picture: the data model becoming a dashboard. Three Salesforce
// objects with their fields and the Ids that relate them, flowing into one
// dataset, flowing into a dashboard. HTML and SVG, no image request, no
// characters. Object and field names are Salesforce's own words and stay in
// English. The connecting lines flow; the bars grow once on load.
const { t } = useI18n()
interface Field {
  n: string
  key?: boolean
  link?: boolean
}
const OBJECTS: { name: string, icon: string, tone: string, fields: Field[] }[] = [
  { name: 'Account', icon: 'i-lucide-building-2', tone: 'var(--signal)', fields: [{ n: 'Id', key: true }, { n: 'Industry' }] },
  { name: 'Contact', icon: 'i-lucide-user-round', tone: 'var(--violet)', fields: [{ n: 'Id', key: true }, { n: 'AccountId', link: true }] },
  { name: 'Opportunity', icon: 'i-lucide-circle-dollar-sign', tone: 'var(--teal)', fields: [{ n: 'AccountId', link: true }, { n: 'Amount' }] }
]
const bars = [42, 58, 50, 74, 66, 92]
</script>

<template>
  <div
    class="art relative mx-auto grid w-full max-w-[38rem] grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1.15fr)] items-center gap-x-5"
    role="img"
    :aria-label="t('home.art.alt')"
  >
    <!-- The lines: every object into the dataset, the dataset into the dashboard -->
    <svg
      class="pointer-events-none absolute inset-0 size-full"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
    >
      <path
        v-for="y in [17, 50, 83]"
        :key="y"
        :d="`M34 ${y} C42 ${y} 38 50 45 50`"
        class="flow"
      />
      <path
        d="M56 50 H62"
        class="flow"
      />
    </svg>

    <!-- The data model -->
    <ul class="relative space-y-3">
      <li
        v-for="(o, i) in OBJECTS"
        :key="o.name"
        class="obj rounded-2xl bg-(--card) p-3 text-(--ink)"
        :style="{ '--tone': o.tone, 'animationDelay': `${i * 90}ms` }"
      >
        <p class="flex items-center gap-2 text-sm font-extrabold">
          <span class="tone-solid flex size-7 shrink-0 items-center justify-center rounded-lg">
            <UIcon
              :name="o.icon"
              class="size-4"
            />
          </span>{{ o.name }}
        </p>
        <ul class="mt-2 space-y-1">
          <li
            v-for="f in o.fields"
            :key="f.n"
            class="flex items-center gap-1.5 rounded-md bg-(--paper) px-2 py-1 font-mono text-[11px] text-(--ink2)"
          >
            <UIcon
              :name="f.key ? 'i-lucide-key-round' : f.link ? 'i-lucide-link-2' : 'i-lucide-minus'"
              class="size-3 shrink-0"
              :class="f.key || f.link ? 'text-(--tone)' : 'text-(--line)'"
            />{{ f.n }}
          </li>
        </ul>
      </li>
    </ul>

    <!-- The dataset -->
    <div class="relative flex flex-col items-center gap-2">
      <span class="hub flex size-16 items-center justify-center rounded-full bg-white text-(--signal)">
        <UIcon
          name="i-lucide-database"
          class="size-8"
        />
      </span>
      <span class="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-white">Dataset</span>
    </div>

    <!-- The dashboard -->
    <div class="dash relative overflow-hidden rounded-2xl bg-(--card) text-(--ink)">
      <div class="flex items-center gap-2 border-b border-(--line) bg-(--paper) px-3 py-2">
        <UIcon
          name="i-lucide-layout-dashboard"
          class="size-4 text-(--signal)"
        />
        <span class="h-2 w-20 rounded-full bg-(--line)" />
      </div>
      <div class="space-y-3 p-3">
        <div class="grid grid-cols-2 gap-2">
          <div class="rounded-xl border border-(--line) p-2.5">
            <p class="text-[10px] font-bold uppercase tracking-[.06em] text-(--label)">
              Pipeline
            </p>
            <p class="mt-0.5 text-xl font-extrabold tabular-nums leading-none">
              $4.2M
            </p>
          </div>
          <div class="rounded-xl border border-(--line) p-2.5">
            <p class="text-[10px] font-bold uppercase tracking-[.06em] text-(--label)">
              Win rate
            </p>
            <p class="mt-0.5 text-xl font-extrabold tabular-nums leading-none">
              31%
            </p>
          </div>
        </div>
        <div class="flex h-24 items-end gap-1.5 rounded-xl border border-(--line) p-2.5">
          <span
            v-for="(b, i) in bars"
            :key="i"
            class="bar flex-1 rounded-t-md"
            :class="i === bars.length - 1 ? 'bg-(--signal)' : 'bg-(--frost)'"
            :style="{ height: `${b}%`, animationDelay: `${i * 70 + 500}ms` }"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.obj, .dash { box-shadow: 0 20px 40px -22px rgb(0 20 60 / .6); }
.obj { animation: slide .6s cubic-bezier(.2, .8, .2, 1) both; }
.hub { box-shadow: 0 0 0 8px rgb(255 255 255 / .18), 0 20px 40px -18px rgb(0 20 60 / .6); }
.flow {
  stroke: rgb(255 255 255 / .75);
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 2 7;
  vector-effect: non-scaling-stroke;
  animation: flow 1.2s linear infinite;
}
.bar { transform-origin: bottom; animation: grow .7s cubic-bezier(.2, .8, .2, 1) both; }
@keyframes flow { to { stroke-dashoffset: -9; } }
@keyframes grow { from { transform: scaleY(0); } }
@keyframes slide { from { opacity: 0; transform: translateX(-14px); } }
@media (prefers-reduced-motion: reduce) {
  .obj, .bar, .flow { animation: none; }
}
</style>
