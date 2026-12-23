<script setup lang="ts">
/**
 * The home hero's picture: a crafted CRM Analytics dashboard, drawn — the kind
 * of board the course teaches you to build. A clean app window holds a KPI row,
 * a monthly bar chart, a stage donut and a conversion funnel, with three
 * concept chips (Recipe, SAQL, Einstein) floating at the edges.
 *
 * Pure HTML + inline SVG from the design tokens: it prerenders, costs the
 * Worker nothing and always renders (no image timing to catch blank). Charts
 * grow in on load; everything holds still for prefers-reduced-motion.
 */
const { t } = useI18n()

const BARS = [38, 52, 44, 61, 57, 72, 66, 83]
const KPIS = [
  { label: 'Win rate', value: '42%', delta: '+6', up: true, spark: [8, 10, 9, 12, 11, 14, 16] },
  { label: 'Pipeline', value: '$2.4M', delta: '+18', up: true, spark: [9, 11, 10, 13, 15, 14, 17] },
  { label: 'NRR', value: '118%', delta: '-2', up: false, spark: [15, 14, 15, 13, 14, 12, 13] }
]
const FUNNEL = [100, 74, 52, 31]
// Donut: four stages summing to 100, drawn as stacked arcs on one ring.
const DONUT = [42, 28, 18, 12]
const donutArcs = computed(() => {
  const C = 2 * Math.PI * 15.9155
  let offset = 0
  return DONUT.map((v, i) => {
    const len = (v / 100) * C
    const arc = { len, gap: C - len, offset: -offset, i }
    offset += len
    return arc
  })
})
const sparkPath = (pts: number[]) => {
  const w = 44
  const h = 16
  const max = Math.max(...pts)
  const min = Math.min(...pts)
  const span = max - min || 1
  return pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${((i / (pts.length - 1)) * w).toFixed(1)} ${(h - ((p - min) / span) * h).toFixed(1)}`)
    .join(' ')
}
</script>

<template>
  <div class="dash-scene relative w-full">
    <div
      class="dash relative overflow-hidden rounded-[12px] bg-(--card) text-(--ink) ring-1 ring-black/5"
      role="img"
      :aria-label="t('home.scenes.alt')"
    >
      <!-- window chrome -->
      <div class="flex items-center gap-2 border-b border-(--line) bg-(--paper) px-3.5 py-2.5">
        <span
          class="flex gap-1.5"
          aria-hidden="true"
        >
          <i class="size-2.5 rounded-full bg-[#FF5F57]" />
          <i class="size-2.5 rounded-full bg-[#FEBC2E]" />
          <i class="size-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span class="ml-1 flex h-6 min-w-0 flex-1 items-center gap-1.5 rounded-[5px] bg-(--card) px-2.5 text-[11px] text-(--ink2) ring-1 ring-black/5">
          <UIcon
            name="i-lucide-lock"
            class="size-3 text-(--x)"
          />
          <span class="truncate"><span class="text-(--signal)">crmanalytics</span>.app / pipeline</span>
        </span>
      </div>

      <div class="flex">
        <!-- left rail -->
        <nav
          class="hidden shrink-0 flex-col items-center gap-4 border-r border-(--line) bg-(--paper) px-3 py-4 sm:flex"
          aria-hidden="true"
        >
          <span class="flex size-7 items-center justify-center rounded-[6px] bg-(--signal) text-white">
            <UIcon
              name="i-lucide-bar-chart-3"
              class="size-4"
            />
          </span>
          <UIcon
            v-for="ic in ['i-lucide-layout-dashboard', 'i-lucide-database', 'i-lucide-git-branch', 'i-lucide-sparkles']"
            :key="ic"
            :name="ic"
            class="size-[18px] text-(--x)"
          />
        </nav>

        <!-- main -->
        <div class="min-w-0 flex-1 p-3.5 sm:p-5">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-[10px] font-bold uppercase tracking-[.1em] text-(--label)">
                Revenue operations
              </p>
              <h3 class="text-[15px] font-bold leading-tight text-(--ink) sm:text-base">
                Pipeline health
              </h3>
            </div>
            <span
              class="flex items-center gap-1 rounded-full border border-(--line) bg-(--paper) px-2.5 py-1 text-[10px] font-semibold text-(--ink2)"
              aria-hidden="true"
            >
              <span class="size-1.5 rounded-full bg-(--signal)" />This quarter
            </span>
          </div>

          <!-- KPI row -->
          <ul class="mt-3.5 grid grid-cols-3 gap-2 sm:gap-2.5">
            <li
              v-for="(k, i) in KPIS"
              :key="k.label"
              class="kpi rounded-[8px] border border-(--line) bg-(--paper) p-2.5"
              :style="{ '--i': i }"
            >
              <p class="truncate text-[10px] font-medium text-(--ink2)">
                {{ k.label }}
              </p>
              <p class="mt-0.5 flex items-baseline gap-1">
                <span class="text-[17px] font-bold tracking-tight text-(--ink) sm:text-xl">{{ k.value }}</span>
                <span
                  class="text-[10px] font-bold"
                  :class="k.up ? 'text-success' : 'text-error'"
                >{{ k.delta }}</span>
              </p>
              <svg
                viewBox="0 0 44 16"
                class="mt-1 h-4 w-full overflow-visible"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  class="spark"
                  :d="sparkPath(k.spark)"
                  fill="none"
                  :stroke="k.up ? 'var(--signal)' : 'var(--x)'"
                  stroke-width="1.6"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  pathLength="1"
                />
              </svg>
            </li>
          </ul>

          <!-- charts -->
          <div class="mt-2.5 grid grid-cols-[1.6fr_1fr] gap-2 sm:gap-2.5">
            <!-- bar chart -->
            <div class="rounded-[8px] border border-(--line) bg-(--paper) p-2.5 sm:p-3">
              <p class="mb-1.5 text-[10px] font-semibold text-(--ink2)">
                Closed won by month
              </p>
              <svg
                viewBox="0 0 200 76"
                class="h-16 w-full sm:h-20"
                aria-hidden="true"
              >
                <line
                  x1="0"
                  y1="72"
                  x2="200"
                  y2="72"
                  stroke="var(--line)"
                />
                <rect
                  v-for="(b, k) in BARS"
                  :key="k"
                  class="bar"
                  :x="k * 25 + 6"
                  :y="72 - (b / 100) * 64"
                  width="15"
                  :height="(b / 100) * 64"
                  rx="2.5"
                  :fill="k === BARS.length - 1 ? 'var(--signal)' : 'var(--frost)'"
                  :style="{ '--d': `${k * 0.06}s` }"
                />
              </svg>
            </div>
            <!-- donut -->
            <div class="flex items-center gap-2.5 rounded-[8px] border border-(--line) bg-(--paper) p-2.5 sm:p-3">
              <svg
                viewBox="0 0 40 40"
                class="size-14 shrink-0 -rotate-90 sm:size-16"
                aria-hidden="true"
              >
                <circle
                  cx="20"
                  cy="20"
                  r="15.9155"
                  fill="none"
                  stroke="var(--ice)"
                  stroke-width="6"
                />
                <circle
                  v-for="a in donutArcs"
                  :key="a.i"
                  class="arc"
                  cx="20"
                  cy="20"
                  r="15.9155"
                  fill="none"
                  :stroke="['var(--navy)', 'var(--signal)', 'var(--tide)', 'var(--frost)'][a.i]"
                  stroke-width="6"
                  :stroke-dasharray="`${a.len} ${a.gap}`"
                  :stroke-dashoffset="a.offset"
                  :style="{ '--d': `${0.3 + a.i * 0.12}s` }"
                />
              </svg>
              <ul class="min-w-0 space-y-1">
                <li
                  v-for="(label, k) in ['New', 'Qualified', 'Proposal', 'Won']"
                  :key="label"
                  class="flex items-center gap-1.5 text-[10px] text-(--ink2)"
                >
                  <span
                    class="size-2 shrink-0 rounded-[2px]"
                    :style="{ background: ['var(--navy)', 'var(--signal)', 'var(--tide)', 'var(--frost)'][k] }"
                  />
                  <span class="truncate">{{ label }}</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- funnel -->
          <div class="mt-2.5 rounded-[8px] border border-(--line) bg-(--paper) p-2.5 sm:p-3">
            <div class="mb-1.5 flex items-center justify-between">
              <p class="text-[10px] font-semibold text-(--ink2)">
                Lead to close
              </p>
              <p class="text-[10px] font-bold text-(--signal)">
                31% conv.
              </p>
            </div>
            <div class="space-y-1">
              <div
                v-for="(w, k) in FUNNEL"
                :key="k"
                class="funnel h-2.5 rounded-[3px]"
                :style="{ 'width': `${w}%`, 'background': k === FUNNEL.length - 1 ? 'var(--signal)' : 'var(--frost)', '--d': `${0.2 + k * 0.08}s` }"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- floating concept chips -->
    <span class="chip chip-a absolute -left-3.5 top-[16%] hidden items-center gap-1.5 rounded-full bg-(--card) px-2.5 py-1.5 text-[11px] font-semibold text-(--ink) shadow-lg ring-1 ring-black/5 lg:flex">
      <UIcon
        name="i-lucide-blend"
        class="size-3.5 text-(--signal)"
      />Recipe
    </span>
    <span class="chip chip-b absolute -right-3.5 top-[44%] hidden items-center gap-1.5 rounded-full bg-(--card) px-2.5 py-1.5 text-[11px] font-semibold text-(--ink) shadow-lg ring-1 ring-black/5 lg:flex">
      <UIcon
        name="i-lucide-terminal"
        class="size-3.5 text-(--signal)"
      />SAQL
    </span>
    <span class="chip chip-c absolute -left-3.5 top-[64%] hidden items-center gap-1.5 rounded-full bg-(--navy) px-2.5 py-1.5 text-[11px] font-semibold text-white shadow-lg ring-1 ring-white/10 lg:flex">
      <UIcon
        name="i-lucide-sparkles"
        class="size-3.5 text-blueprint-200"
      />Einstein
    </span>
  </div>
</template>

<style scoped>
.dash {
  box-shadow: 0 30px 60px -28px rgb(0 10 30 / .7), 0 2px 8px -2px rgb(0 10 30 / .3);
  animation: settle 1s cubic-bezier(.2, .8, .2, 1) both;
}
@media (min-width: 1024px) {
  .dash {
    transform: perspective(1800px) rotateY(-6deg) rotateX(1.5deg);
    transform-origin: right center;
  }
}

.bar { transform-box: fill-box; transform-origin: center bottom; animation: gy .7s cubic-bezier(.2, .8, .2, 1) both; animation-delay: var(--d) }
.funnel { transform-origin: left; animation: gx .7s cubic-bezier(.2, .8, .2, 1) both; animation-delay: var(--d) }
.arc { transform-box: fill-box; transform-origin: center; animation: fade .6s ease both; animation-delay: var(--d) }
.spark { stroke-dasharray: 1; animation: draw 1.1s ease-out both .5s }
.kpi { animation: up .6s cubic-bezier(.2, .8, .2, 1) both; animation-delay: calc(.15s + var(--i) * .08s) }
.chip { animation: up .6s cubic-bezier(.2, .8, .2, 1) both }
.chip-a { animation-delay: .7s; animation-name: up, float-a; animation-duration: .6s, 6s; animation-timing-function: cubic-bezier(.2,.8,.2,1), ease-in-out; animation-iteration-count: 1, infinite; animation-fill-mode: both, none }
.chip-b { animation-delay: .85s; animation-name: up, float-b; animation-duration: .6s, 7s; animation-timing-function: cubic-bezier(.2,.8,.2,1), ease-in-out; animation-iteration-count: 1, infinite; animation-fill-mode: both, none }
.chip-c { animation-delay: 1s; animation-name: up, float-a; animation-duration: .6s, 6.5s; animation-timing-function: cubic-bezier(.2,.8,.2,1), ease-in-out; animation-iteration-count: 1, infinite; animation-fill-mode: both, none }

@keyframes settle { from { opacity: 0; transform: perspective(1800px) rotateY(-12deg) rotateX(3deg) translateY(14px) } }
@keyframes gy { from { transform: scaleY(0) } }
@keyframes gx { from { transform: scaleX(0) } }
@keyframes fade { from { opacity: 0 } }
@keyframes draw { from { stroke-dashoffset: 1 } }
@keyframes up { from { opacity: 0; transform: translateY(10px) } }
@keyframes float-a { 50% { transform: translateY(-7px) } }
@keyframes float-b { 50% { transform: translateY(7px) } }

@media (prefers-reduced-motion: reduce) {
  .dash, .bar, .funnel, .arc, .spark, .kpi, .chip { animation: none }
  .spark { stroke-dasharray: none }
}
</style>
