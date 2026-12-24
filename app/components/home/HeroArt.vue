<script setup lang="ts">
// The hero's picture: what you end up building. One large CRM Analytics
// dashboard in an app window (a rail, three numbers with sparklines, a trend
// chart, a donut, a ranked list), tilted a little for depth, with the two
// things that lead to it pinned on its corners: the data model it reads
// (objects joined into a dataset) and the lesson that teaches it. HTML and
// SVG, no image request, no characters. Object names are Salesforce's own
// words and stay in English.
const { t } = useI18n()
const KPIS = [
  { label: 'Pipeline', value: '$4.2M', delta: '+12%', tone: 'var(--signal)', line: 'M0 18 L12 14 L24 16 L36 9 L48 11 L60 3' },
  { label: 'Win rate', value: '31%', delta: '+4 pts', tone: 'var(--violet)', line: 'M0 16 L12 17 L24 11 L36 12 L48 6 L60 5' },
  { label: 'Avg deal', value: '$48K', delta: '+7%', tone: 'var(--teal)', line: 'M0 14 L12 15 L24 10 L36 11 L48 8 L60 4' }
]
const RANK = [
  { w: 92, tone: 'var(--signal)' },
  { w: 74, tone: 'var(--sky)' },
  { w: 58, tone: 'var(--violet)' },
  { w: 41, tone: 'var(--teal)' }
]
const RAIL = ['i-lucide-house', 'i-lucide-layout-dashboard', 'i-lucide-database', 'i-lucide-workflow', 'i-lucide-code-xml']
</script>

<template>
  <div
    class="art relative mx-auto w-full max-w-[40rem]"
    role="img"
    :aria-label="t('home.art.alt')"
  >
    <span
      class="glow"
      aria-hidden="true"
    />

    <!-- The dashboard, in its app window -->
    <div class="window relative flex overflow-hidden rounded-2xl bg-(--card) text-(--ink)">
      <!-- App rail -->
      <div class="flex w-11 shrink-0 flex-col items-center gap-3 bg-(--navy) py-3 text-white/55">
        <span class="mb-1 flex size-7 items-center justify-center rounded-lg bg-white/15 text-white">
          <UIcon
            name="i-lucide-chart-no-axes-column"
            class="size-4"
          />
        </span>
        <span
          v-for="(r, i) in RAIL"
          :key="r"
          class="flex size-7 items-center justify-center rounded-lg"
          :class="i === 1 ? 'bg-(--signal) text-white' : ''"
        >
          <UIcon
            :name="r"
            class="size-4"
          />
        </span>
      </div>

      <div class="min-w-0 flex-1">
        <!-- Title bar and filters -->
        <div class="flex items-center gap-2 border-b border-(--line) px-4 py-2.5">
          <span class="text-sm font-extrabold">Sales Overview</span>
          <span class="ms-auto rounded-full bg-(--paper2) px-2.5 py-1 text-[10px] font-bold text-(--ink2)">This quarter</span>
          <span class="rounded-full bg-(--ice) px-2.5 py-1 text-[10px] font-bold text-(--signal)">All regions</span>
        </div>

        <div class="space-y-3 bg-(--paper) p-3">
          <!-- Three numbers -->
          <div class="grid grid-cols-3 gap-3">
            <div
              v-for="k in KPIS"
              :key="k.label"
              class="rounded-xl bg-(--card) p-3 ring-1 ring-(--line)"
              :style="{ '--tone': k.tone }"
            >
              <p class="truncate text-[10px] font-bold uppercase tracking-[.06em] text-(--label)">
                {{ k.label }}
              </p>
              <p class="mt-1 text-xl font-extrabold tabular-nums leading-none sm:text-2xl">
                {{ k.value }}
              </p>
              <div class="mt-2 flex items-end justify-between gap-2">
                <span class="rounded-full bg-(--leaf)/15 px-1.5 py-0.5 text-[10px] font-bold text-(--leaf)">{{ k.delta }}</span>
                <svg
                  viewBox="0 0 60 20"
                  class="h-5 w-14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    :d="k.line"
                    stroke="var(--tone)"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-5 gap-3">
            <!-- Trend -->
            <div class="col-span-3 rounded-xl bg-(--card) p-3 ring-1 ring-(--line)">
              <div class="flex items-center gap-3">
                <span class="h-2 w-20 rounded-full bg-(--line)" />
                <span class="ms-auto flex items-center gap-1 text-[10px] font-bold text-(--ink2)"><span class="size-2 rounded-full bg-(--signal)" />Won</span>
                <span class="flex items-center gap-1 text-[10px] font-bold text-(--ink2)"><span class="size-2 rounded-full bg-(--violet)" />Open</span>
              </div>
              <svg
                viewBox="0 0 240 110"
                class="mt-2 w-full"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="hero-area"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0"
                      stop-color="var(--signal)"
                      stop-opacity=".28"
                    />
                    <stop
                      offset="1"
                      stop-color="var(--signal)"
                      stop-opacity="0"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M0 27.5H240M0 55H240M0 82.5H240"
                  stroke="var(--line)"
                  stroke-dasharray="3 5"
                />
                <path
                  d="M0 88 C30 80 40 62 70 64 S110 40 140 44 S190 18 240 12 V110 H0 Z"
                  fill="url(#hero-area)"
                />
                <path
                  d="M0 88 C30 80 40 62 70 64 S110 40 140 44 S190 18 240 12"
                  stroke="var(--signal)"
                  stroke-width="3"
                  stroke-linecap="round"
                  pathLength="1"
                  class="line"
                />
                <path
                  d="M0 96 C40 92 60 84 90 86 S150 70 180 72 S220 58 240 54"
                  stroke="var(--violet)"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-dasharray="1 0"
                  opacity=".8"
                />
                <circle
                  cx="140"
                  cy="44"
                  r="5"
                  fill="var(--card)"
                  stroke="var(--signal)"
                  stroke-width="3"
                />
              </svg>
            </div>

            <!-- Share by stage, and the ranked list under it -->
            <div class="col-span-2 flex flex-col gap-3">
              <div class="flex items-center gap-3 rounded-xl bg-(--card) p-3 ring-1 ring-(--line)">
                <svg
                  viewBox="0 0 44 44"
                  class="size-14 shrink-0 -rotate-90"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle
                    cx="22"
                    cy="22"
                    r="16"
                    stroke="var(--paper2)"
                    stroke-width="7"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="16"
                    stroke="var(--signal)"
                    stroke-width="7"
                    stroke-dasharray="46 100.5"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="16"
                    stroke="var(--violet)"
                    stroke-width="7"
                    stroke-dasharray="28 100.5"
                    stroke-dashoffset="-46"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="16"
                    stroke="var(--teal)"
                    stroke-width="7"
                    stroke-dasharray="16 100.5"
                    stroke-dashoffset="-74"
                  />
                </svg>
                <span class="min-w-0 flex-1 space-y-1.5">
                  <span class="block h-1.5 w-full rounded-full bg-(--signal)/70" />
                  <span class="block h-1.5 w-3/4 rounded-full bg-(--violet)/70" />
                  <span class="block h-1.5 w-1/2 rounded-full bg-(--teal)/70" />
                </span>
              </div>
              <div class="flex-1 space-y-2 rounded-xl bg-(--card) p-3 ring-1 ring-(--line)">
                <span
                  v-for="(r, i) in RANK"
                  :key="i"
                  class="rank block h-2.5 rounded-full"
                  :style="{ width: `${r.w}%`, background: r.tone, animationDelay: `${i * 90 + 400}ms` }"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Pinned: the data model it reads -->
    <div class="pin pin-a">
      <span class="flex items-center gap-1.5">
        <span class="chip bg-(--signal)"><UIcon
          name="i-lucide-building-2"
          class="size-3.5"
        /></span>
        <span class="text-[11px] font-bold">Account</span>
      </span>
      <span class="flex items-center gap-1.5">
        <span class="chip bg-(--teal)"><UIcon
          name="i-lucide-circle-dollar-sign"
          class="size-3.5"
        /></span>
        <span class="text-[11px] font-bold">Opportunity</span>
      </span>
      <UIcon
        name="i-lucide-arrow-right"
        class="size-4 text-(--ink2)"
      />
      <span class="chip size-8! bg-(--navy)"><UIcon
        name="i-lucide-database"
        class="size-4"
      /></span>
    </div>

    <!-- Pinned: the lesson that teaches it -->
    <div class="pin pin-b">
      <span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--signal) text-white">
        <UIcon
          name="i-lucide-play"
          class="size-5"
        />
      </span>
      <span class="w-28 space-y-1.5">
        <span class="block h-2 w-full rounded-full bg-(--line)" />
        <span class="block h-1.5 overflow-hidden rounded-full bg-(--paper2)"><span class="scrub block h-full rounded-full bg-(--signal)" /></span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.art { padding-block: 1.75rem; perspective: 1600px; }
.glow {
  position: absolute;
  inset: 8% 4%;
  border-radius: 40%;
  background: radial-gradient(closest-side, rgb(255 255 255 / .35), transparent);
  filter: blur(30px);
}
.window {
  transform: rotateY(-7deg) rotateX(3deg);
  transform-origin: 60% 50%;
  box-shadow: 0 50px 80px -40px rgb(0 15 50 / .75), 0 0 0 1px rgb(255 255 255 / .25);
}
.pin {
  position: absolute;
  display: flex;
  align-items: center;
  gap: .6rem;
  border-radius: 999px;
  background: var(--card);
  color: var(--ink);
  padding: .5rem .75rem;
  box-shadow: 0 18px 36px -16px rgb(0 15 50 / .7);
  animation: bob 6s ease-in-out infinite;
}
.pin-a { top: 0; inset-inline-start: -1rem; }
.pin-b { bottom: 0; inset-inline-end: 1rem; animation-delay: -3s; }
.chip {
  display: flex;
  width: 1.5rem;
  height: 1.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  color: #fff;
}
.line { stroke-dasharray: 1; animation: draw 1.4s .3s ease-out both; }
.rank { transform-origin: left; animation: grow .7s cubic-bezier(.2, .8, .2, 1) both; }
[dir='rtl'] .rank { transform-origin: right; }
.scrub { width: 15%; animation: scrub 7s linear infinite; }
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes grow { from { transform: scaleX(0); } }
@keyframes scrub { to { width: 100%; } }
@keyframes bob { 50% { transform: translateY(-6px); } }
@media (max-width: 63.99rem) { .window { transform: none; } }
@media (prefers-reduced-motion: reduce) {
  .pin, .line, .rank, .scrub { animation: none; }
}
</style>
