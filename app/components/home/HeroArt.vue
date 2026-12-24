<script setup lang="ts">
// The hero's picture: the work itself, drawn as product UI — one dashboard
// window (numbers, a bar chart, a trend line) with the recipe that feeds it
// and the query behind it as two smaller panels. HTML and SVG, no image
// request, no characters. The bars and line draw once on load; on scroll the
// two side panels ease away. Object names and the query are Salesforce's own
// words and stay in English; the labels translate.
const { t } = useI18n()
const kpis = [
  { label: 'Pipeline', value: '$4.2M', delta: '+12%', up: true },
  { label: 'Win rate', value: '31%', delta: '+4 pts', up: true },
  { label: 'Avg cycle', value: '38d', delta: '-5d', up: true }
]
const bars = [38, 52, 46, 68, 60, 82, 74, 92]
</script>

<template>
  <div
    class="art relative mx-auto w-full max-w-[36rem]"
    role="img"
    :aria-label="t('home.art.alt')"
  >
    <!-- The dashboard window -->
    <div class="window overflow-hidden rounded-2xl bg-(--card) text-(--ink)">
      <div class="flex items-center gap-3 border-b border-(--line) bg-(--paper) px-4 py-2.5">
        <span class="flex gap-1.5">
          <span class="size-2.5 rounded-full bg-(--line)" />
          <span class="size-2.5 rounded-full bg-(--line)" />
          <span class="size-2.5 rounded-full bg-(--line)" />
        </span>
        <span class="flex items-center gap-1.5 text-xs font-semibold text-(--ink2)">
          <UIcon
            name="i-lucide-layout-dashboard"
            class="size-3.5 text-(--signal)"
          />{{ t('home.story.dashboard') }}
        </span>
        <span class="ms-auto flex items-center gap-1 rounded-full bg-(--ice) px-2 py-0.5 text-[10px] font-bold text-(--signal)">
          <UIcon
            name="i-lucide-refresh-cw"
            class="size-3"
          />Salesforce
        </span>
      </div>

      <div class="space-y-3 p-4">
        <div class="grid grid-cols-3 gap-3">
          <div
            v-for="k in kpis"
            :key="k.label"
            class="rounded-xl border border-(--line) p-3"
          >
            <p class="truncate text-[10px] font-bold uppercase tracking-[.06em] text-(--label)">
              {{ k.label }}
            </p>
            <p class="mt-1 text-xl font-extrabold tabular-nums leading-none sm:text-2xl">
              {{ k.value }}
            </p>
            <p class="mt-1.5 text-[11px] font-bold text-(--leaf)">
              {{ k.delta }}
            </p>
          </div>
        </div>

        <div class="grid grid-cols-5 gap-3">
          <div class="col-span-3 rounded-xl border border-(--line) p-3">
            <div class="flex h-28 items-end gap-1.5">
              <span
                v-for="(b, i) in bars"
                :key="i"
                class="bar flex-1 rounded-t-md"
                :class="i === bars.length - 1 ? 'bg-(--signal)' : 'bg-(--frost)'"
                :style="{ height: `${b}%`, animationDelay: `${i * 60 + 300}ms` }"
              />
            </div>
          </div>
          <div class="col-span-2 flex flex-col justify-between rounded-xl border border-(--line) p-3">
            <svg
              viewBox="0 0 120 60"
              class="w-full"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 50 L22 40 L42 44 L62 26 L82 30 L118 8"
                stroke="var(--violet)"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
                pathLength="1"
                class="line"
              />
            </svg>
            <div class="mt-2 space-y-1.5">
              <span class="block h-1.5 w-full rounded-full bg-(--paper2)" />
              <span class="block h-1.5 w-2/3 rounded-full bg-(--paper2)" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- The recipe that feeds it -->
    <div
      class="panel panel-a"
      style="--dx: -30px; --dy: 30px"
    >
      <p class="panel-h">
        <UIcon
          name="i-lucide-workflow"
          class="size-3.5 text-(--violet)"
        />{{ t('home.story.prep') }}
      </p>
      <svg
        viewBox="0 0 150 64"
        class="mt-2 w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 14 H52 C64 14 64 32 76 32 M24 50 H52 C64 50 64 32 76 32 M92 32 H122"
          stroke="var(--line)"
          stroke-width="2.5"
        />
        <rect
          x="6"
          y="4"
          width="20"
          height="20"
          rx="6"
          fill="var(--signal)"
        />
        <rect
          x="6"
          y="40"
          width="20"
          height="20"
          rx="6"
          fill="var(--sky)"
        />
        <circle
          cx="84"
          cy="32"
          r="10"
          fill="var(--violet)"
        />
        <rect
          x="122"
          y="22"
          width="20"
          height="20"
          rx="6"
          fill="var(--teal)"
        />
      </svg>
    </div>

    <!-- The query behind it -->
    <div
      class="panel panel-b"
      style="--dx: 30px; --dy: 30px"
    >
      <p class="panel-h">
        <UIcon
          name="i-lucide-code-xml"
          class="size-3.5 text-(--signal)"
        />{{ t('home.story.saql') }}
      </p>
      <pre class="mt-2 overflow-hidden rounded-lg bg-[#06142a] p-2.5 font-mono text-[10px] leading-[1.6] text-white/85"><span class="text-[#7cbeff]">q</span> = <span class="text-[#b0d7ff]">load</span> "opportunities";
<span class="text-[#7cbeff]">q</span> = <span class="text-[#b0d7ff]">group</span> q <span class="text-[#b0d7ff]">by</span> 'Stage';
<span class="text-[#7cbeff]">q</span> = <span class="text-[#b0d7ff]">foreach</span> q <span class="text-[#b0d7ff]">generate</span>
    sum('Amount');</pre>
    </div>
  </div>
</template>

<style scoped>
.art { padding-bottom: 4.5rem; }
.window { box-shadow: 0 30px 60px -30px rgb(0 20 60 / .6), 0 0 0 1px rgb(255 255 255 / .2); }
.panel {
  position: absolute;
  bottom: 0;
  width: 44%;
  border-radius: 14px;
  background: var(--card);
  color: var(--ink);
  padding: .75rem;
  box-shadow: 0 20px 40px -20px rgb(0 20 60 / .6);
}
.panel-a { left: -3%; }
.panel-b { right: -3%; width: 50%; }
.panel-h { display: flex; align-items: center; gap: .4rem; font-size: 11px; font-weight: 700; }

.bar { transform-origin: bottom; animation: grow .7s cubic-bezier(.2, .8, .2, 1) both; }
.line { stroke-dasharray: 1; animation: draw 1.2s .5s ease-out both; }
@keyframes grow { from { transform: scaleY(0); } }
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .panel {
      animation: drift linear both;
      animation-timeline: scroll(root);
      animation-range: 0 70vh;
    }
  }
}
@keyframes drift {
  to { transform: translate(var(--dx), var(--dy)); opacity: .2; }
}
@media (prefers-reduced-motion: reduce) {
  .bar, .line { animation: none; }
}
</style>
