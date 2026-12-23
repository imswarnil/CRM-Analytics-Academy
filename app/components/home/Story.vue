<script setup lang="ts">
// The hero's right-hand visual: a silent, looping "story" of how the whole GTM
// stack gets built — model, prep, query, dashboard, AI, share — one scene at a
// time, like a muted screen recording. A thin footer of step dots marks where
// in the six-step loop it is (ambient, not a control); the scene content is
// centred so sparse steps sit balanced, not floating at the top. Honours
// prefers-reduced-motion by holding on the first scene.
const { t } = useI18n()

const scenes = ['model', 'prep', 'saql', 'dashboard', 'ai', 'share'] as const
const active = ref(0)
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    active.value = (active.value + 1) % scenes.length
  }, 2600)
})
onBeforeUnmount(() => {
  if (timer) clearInterval(timer)
})

const icons: Record<string, string> = {
  model: 'i-lucide-boxes',
  prep: 'i-lucide-blend',
  saql: 'i-lucide-terminal',
  dashboard: 'i-lucide-layout-dashboard',
  ai: 'i-lucide-sparkles',
  share: 'i-lucide-share-2'
}
const current = computed(() => scenes[active.value] ?? 'model')
const currentIcon = computed(() => icons[current.value] ?? 'i-lucide-boxes')
</script>

<template>
  <div class="w-full max-w-md lg:max-w-none">
    <div class="story-card overflow-hidden rounded-[12px] border border-(--line) bg-(--card) shadow-2xl shadow-blue-950/40">
      <!-- window chrome + the live step name -->
      <div class="flex items-center gap-3 border-b border-(--line) bg-(--paper) px-4 py-2.5">
        <span class="flex gap-1.5">
          <span class="size-2.5 rounded-full bg-[#ec6a5e]" />
          <span class="size-2.5 rounded-full bg-[#f4bf4f]" />
          <span class="size-2.5 rounded-full bg-[#61c454]" />
        </span>
        <span class="flex items-center gap-1.5 text-[12px] font-semibold text-(--ink2)">
          <UIcon
            :name="currentIcon"
            class="size-3.5 text-(--signal)"
          />
          {{ t(`home.story.${current}`) }}
        </span>
      </div>

      <!-- the stage: scenes stacked, crossfading -->
      <div class="stage relative bg-(--card)">
        <!-- MODEL -->
        <div
          class="scene"
          :class="{ on: active === 0 }"
        >
          <p class="cap">
            {{ t('home.story.cap.model') }}
          </p>
          <div class="mt-3 flex items-center gap-2">
            <span class="node node-lead">Lead</span>
            <span class="link" />
            <span class="node">Account</span>
          </div>
          <div class="mt-2 flex items-center gap-2 ps-14">
            <span class="link-v" />
          </div>
          <div class="mt-1 flex items-center gap-2 ps-10">
            <span class="node">Opportunity</span>
            <span class="link" />
            <span class="node node-dim">Product</span>
          </div>
        </div>

        <!-- PREP / RECIPE -->
        <div
          class="scene"
          :class="{ on: active === 1 }"
        >
          <p class="cap">
            {{ t('home.story.cap.prep') }}
          </p>
          <div class="mt-4 flex items-center gap-2">
            <span class="chip">Opportunities</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 shrink-0 text-(--ink2)"
            />
            <span class="chip chip-op"><UIcon
              name="i-lucide-filter"
              class="size-3"
            />Filter</span>
            <UIcon
              name="i-lucide-arrow-right"
              class="size-4 shrink-0 text-(--ink2)"
            />
            <span class="chip chip-op"><UIcon
              name="i-lucide-combine"
              class="size-3"
            />Join</span>
          </div>
          <div class="mt-3 flex items-center gap-2 ps-6">
            <span class="link-down" />
          </div>
          <div class="mt-1 flex items-center gap-2">
            <span class="chip chip-out"><UIcon
              name="i-lucide-database"
              class="size-3"
            />Pipeline dataset</span>
          </div>
        </div>

        <!-- SAQL -->
        <div
          class="scene"
          :class="{ on: active === 2 }"
        >
          <p class="cap">
            {{ t('home.story.cap.saql') }}
          </p>
          <pre class="code mt-3"><span class="k">q</span> = <span class="fn">load</span> <span class="s">"Pipeline"</span>;
<span class="k">q</span> = <span class="fn">group</span> q <span class="k">by</span> <span class="s">'Stage'</span>;
<span class="k">q</span> = <span class="fn">foreach</span> q
  <span class="fn">generate</span> <span class="s">'Stage'</span>, <span class="fn">sum</span>(Amount) <span class="k">as</span> <span class="s">'Won'</span>;</pre>
        </div>

        <!-- DASHBOARD -->
        <div
          class="scene"
          :class="{ on: active === 3 }"
        >
          <p class="cap">
            {{ t('home.story.cap.dashboard') }}
          </p>
          <div class="mt-3 grid grid-cols-3 gap-2">
            <div class="kpi">
              <span class="kpi-l">Win rate</span><span class="kpi-v">42%</span>
            </div>
            <div class="kpi">
              <span class="kpi-l">Pipeline</span><span class="kpi-v">$2.4M</span>
            </div>
            <div class="kpi">
              <span class="kpi-l">NRR</span><span class="kpi-v">118%</span>
            </div>
          </div>
          <div class="mt-2 flex items-end gap-1.5 rounded-[6px] border border-(--line) bg-(--paper) p-3">
            <span
              v-for="(h, i) in [40, 55, 48, 70, 62, 90]"
              :key="i"
              class="flex-1 rounded-sm"
              :class="i === 5 ? 'bg-(--signal)' : 'bg-(--frost)'"
              :style="{ height: h + '%' }"
            />
          </div>
        </div>

        <!-- AI -->
        <div
          class="scene"
          :class="{ on: active === 4 }"
        >
          <p class="cap">
            {{ t('home.story.cap.ai') }}
          </p>
          <div class="mt-4 flex items-baseline gap-2">
            <span class="text-4xl font-bold tracking-tight text-(--ink)">0.84</span>
            <span class="text-xs font-semibold text-(--ink2)">win likelihood</span>
          </div>
          <div class="mt-3 space-y-2">
            <div
              v-for="(w, i) in [82, 64, 45]"
              :key="i"
              class="flex items-center gap-2"
            >
              <span
                class="h-2 rounded-full bg-(--signal)"
                :style="{ width: w + '%' }"
              />
              <span class="h-2 flex-1 rounded-full bg-(--ice)" />
            </div>
          </div>
          <p class="mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-(--signal)">
            <UIcon
              name="i-lucide-sparkles"
              class="size-3.5"
            />Top factor: fast first response
          </p>
        </div>

        <!-- SHARE -->
        <div
          class="scene"
          :class="{ on: active === 5 }"
        >
          <p class="cap">
            {{ t('home.story.cap.share') }}
          </p>
          <div class="mt-4 flex items-center gap-2">
            <span
              v-for="(g, i) in ['#38bdf8', '#818cf8', '#22d3ee', '#60a5fa']"
              :key="i"
              class="-ml-1.5 size-8 rounded-full ring-2 ring-(--card) first:ml-0"
              :style="{ background: g }"
            />
            <span class="ms-1 text-xs font-semibold text-(--ink2)">Sales · RevOps · Leadership</span>
          </div>
          <div class="mt-3 space-y-1.5">
            <span class="row"><UIcon
              name="i-lucide-check"
              class="size-3 text-success"
            />Reps see their own pipeline</span>
            <span class="row"><UIcon
              name="i-lucide-check"
              class="size-3 text-success"
            />Leaders see the whole region</span>
            <span class="row row-lock"><UIcon
              name="i-lucide-lock"
              class="size-3"
            />Costs stay to finance</span>
          </div>
        </div>
      </div>

      <!-- footer: where we are in the six-step loop -->
      <div class="flex items-center justify-between border-t border-(--line) bg-(--paper) px-4 py-2.5">
        <span class="flex items-center gap-1.5">
          <span
            v-for="(s, i) in scenes"
            :key="s"
            class="dot"
            :class="{ 'dot-on': active === i }"
          />
        </span>
        <span class="flex items-center gap-1.5 text-[11px] font-bold tabular-nums tracking-[.08em] text-(--ink2)">
          <span class="live-dot size-1.5 rounded-full bg-(--signal)" />
          {{ String(active + 1).padStart(2, '0') }} / {{ String(scenes.length).padStart(2, '0') }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.stage {
  height: 18rem;
}
@media (min-width: 640px) {
  .stage {
    height: 20rem;
  }
}
.scene {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 1.1rem 1.5rem;
  opacity: 0;
  transform: translateY(8px) scale(0.99);
  transition: opacity 0.6s ease, transform 0.6s ease;
  pointer-events: none;
}
.dot {
  width: 6px;
  height: 6px;
  border-radius: 9999px;
  background: var(--line);
  transition: width 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), background-color 0.5s ease;
}
.dot-on {
  width: 20px;
  background: var(--signal);
}
.live-dot { animation: story-pulse 2s ease-in-out infinite; }
@keyframes story-pulse { 50% { opacity: 0.35; } }
@media (prefers-reduced-motion: reduce) {
  .scene { transition: none; }
  .dot { transition: none; }
  .live-dot { animation: none; }
}
.scene.on {
  opacity: 1;
  transform: none;
}
.cap {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.09em;
  text-transform: uppercase;
  color: var(--ink2);
}
.node {
  display: inline-flex;
  align-items: center;
  border: 1px solid var(--line);
  background: var(--paper);
  color: var(--ink);
  font-size: 12px;
  font-weight: 600;
  padding: 0.35rem 0.6rem;
  border-radius: 6px;
}
.node-lead {
  border-color: var(--frost);
  background: var(--ice);
  color: var(--signal);
}
.node-dim {
  color: var(--ink2);
}
.link {
  width: 1.75rem;
  height: 2px;
  background: var(--line);
}
.link-v {
  width: 2px;
  height: 0.9rem;
  background: var(--line);
}
.link-down {
  width: 2px;
  height: 1.1rem;
  background: var(--line);
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  border: 1px solid var(--line);
  background: var(--paper);
  color: var(--ink);
  font-size: 11.5px;
  font-weight: 600;
  padding: 0.3rem 0.5rem;
  border-radius: 6px;
  white-space: nowrap;
}
.chip-op {
  border-color: var(--frost);
  background: var(--ice);
  color: var(--signal);
}
.chip-out {
  border-color: var(--signal);
  color: var(--signal);
}
.code {
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: 12px;
  line-height: 1.55;
  color: var(--ink);
  background: var(--paper);
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 0.7rem 0.8rem;
  white-space: pre-wrap;
}
.code .k { color: #9333ea; font-weight: 600; }
.code .fn { color: var(--signal); font-weight: 600; }
.code .s { color: #0f9d58; }
.kpi {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  border: 1px solid var(--line);
  background: var(--paper);
  border-radius: 6px;
  padding: 0.5rem 0.6rem;
}
.kpi-l { font-size: 10px; font-weight: 600; color: var(--ink2); }
.kpi-v { font-size: 17px; font-weight: 700; color: var(--ink); letter-spacing: -0.02em; }
.row {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 12px;
  font-weight: 600;
  color: var(--ink);
}
.row-lock { color: var(--ink2); }
</style>
