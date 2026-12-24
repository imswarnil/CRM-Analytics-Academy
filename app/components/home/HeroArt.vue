<script setup lang="ts">
// The hero's picture: one person at a laptop with the whole job floating
// around them — Salesforce data syncing in, a recipe, a SAQL query, a
// dashboard. Drawn in HTML and SVG (no image request), it bobs gently, and as
// the page scrolls the cards drift apart and fade so the next section's
// backdrop (HomeBackdrop) can pick the shapes up. Object names and the query
// are Salesforce's own words and stay in English; the labels translate.
const { t } = useI18n()
const objects = ['Account', 'Opportunity', 'Lead']
const bars = [42, 64, 52, 88, 70]
</script>

<template>
  <div
    class="art relative mx-auto aspect-[10/9] w-full max-w-[34rem]"
    role="img"
    :aria-label="t('home.art.alt')"
  >
    <!-- soft colour blobs -->
    <span class="blob blob-a" />
    <span class="blob blob-b" />

    <!-- connectors from the laptop out to each card -->
    <svg
      class="absolute inset-0 size-full"
      viewBox="0 0 500 450"
      fill="none"
      aria-hidden="true"
    >
      <g
        stroke="rgb(255 255 255 / .55)"
        stroke-width="2"
        stroke-linecap="round"
        stroke-dasharray="2 9"
        class="wires"
      >
        <path d="M250 300 C 200 240, 150 170, 110 120" />
        <path d="M250 300 C 290 230, 340 150, 390 105" />
        <path d="M225 320 C 160 320, 120 320, 90 330" />
        <path d="M280 315 C 340 300, 380 290, 410 280" />
      </g>
    </svg>

    <!-- 1. Salesforce data, syncing in -->
    <div
      class="chip card-a"
      style="--dx: -40px; --dy: -60px"
    >
      <p class="chip-h">
        <span
          class="dot"
          style="--tone: var(--sky)"
        ><UIcon name="i-lucide-cloud" /></span>{{ t('home.story.model') }}
        <UIcon
          name="i-lucide-refresh-cw"
          class="spin ms-auto size-3.5 text-(--sky)"
        />
      </p>
      <ul class="mt-2 space-y-1.5">
        <li
          v-for="(o, i) in objects"
          :key="o"
          class="flex items-center gap-2 rounded-md bg-(--paper) px-2 py-1 text-[11px] font-semibold text-(--ink)"
        >
          <span
            class="size-2 rounded-full"
            :style="{ background: ['var(--signal)', 'var(--violet)', 'var(--teal)'][i] }"
          />{{ o }}
          <UIcon
            name="i-lucide-check"
            class="ms-auto size-3 text-(--leaf)"
          />
        </li>
      </ul>
    </div>

    <!-- 2. The recipe -->
    <div
      class="chip card-b"
      style="--dx: 50px; --dy: -70px"
    >
      <p class="chip-h">
        <span
          class="dot"
          style="--tone: var(--violet)"
        ><UIcon name="i-lucide-workflow" /></span>{{ t('home.story.prep') }}
      </p>
      <svg
        viewBox="0 0 150 70"
        class="mt-2 w-full"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M22 16 H52 C64 16 64 35 76 35 M22 54 H52 C64 54 64 35 76 35 M92 35 H122"
          stroke="var(--line)"
          stroke-width="2.5"
        />
        <rect
          x="6"
          y="6"
          width="20"
          height="20"
          rx="6"
          fill="var(--signal)"
        />
        <rect
          x="6"
          y="44"
          width="20"
          height="20"
          rx="6"
          fill="var(--teal)"
        />
        <circle
          cx="84"
          cy="35"
          r="11"
          fill="var(--violet)"
        />
        <path
          d="M80 35 h8 M84 31 v8"
          stroke="#fff"
          stroke-width="2"
          stroke-linecap="round"
        />
        <rect
          x="122"
          y="24"
          width="22"
          height="22"
          rx="7"
          fill="var(--sun)"
        />
      </svg>
    </div>

    <!-- 3. The query -->
    <div
      class="chip card-c"
      style="--dx: -60px; --dy: 30px"
    >
      <p class="chip-h">
        <span
          class="dot"
          style="--tone: var(--pink)"
        ><UIcon name="i-lucide-code-xml" /></span>{{ t('home.story.saql') }}
      </p>
      <pre class="mt-2 overflow-hidden rounded-md bg-[#06142a] p-2 font-mono text-[9.5px] leading-[1.55] text-white/85"><span class="text-[#7cbeff]">q</span> = <span class="text-[#ff8fb1]">load</span> <span class="text-[#fcd34d]">"opportunities"</span>;
<span class="text-[#7cbeff]">q</span> = <span class="text-[#ff8fb1]">group</span> q <span class="text-[#ff8fb1]">by</span> 'Stage';
<span class="text-[#7cbeff]">q</span> = <span class="text-[#ff8fb1]">foreach</span> q <span class="text-[#ff8fb1]">generate</span>
    sum('Amount');</pre>
    </div>

    <!-- 4. The dashboard -->
    <div
      class="chip card-d"
      style="--dx: 60px; --dy: 20px"
    >
      <p class="chip-h">
        <span
          class="dot"
          style="--tone: var(--teal)"
        ><UIcon name="i-lucide-layout-dashboard" /></span>{{ t('home.story.dashboard') }}
      </p>
      <div class="mt-2 flex items-end gap-3">
        <div class="flex h-14 flex-1 items-end gap-1">
          <span
            v-for="(b, i) in bars"
            :key="i"
            class="bar flex-1 rounded-t-[4px]"
            :style="{ height: `${b}%`, background: ['var(--signal)', 'var(--sky)', 'var(--violet)', 'var(--teal)', 'var(--sun)'][i], animationDelay: `${i * 90 + 500}ms` }"
          />
        </div>
        <svg
          viewBox="0 0 36 36"
          class="size-12 -rotate-90"
          aria-hidden="true"
        >
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            stroke="var(--paper2)"
            stroke-width="6"
          />
          <circle
            cx="18"
            cy="18"
            r="14"
            fill="none"
            stroke="var(--pink)"
            stroke-width="6"
            stroke-linecap="round"
            stroke-dasharray="60 88"
            class="donut"
          />
        </svg>
      </div>
    </div>

    <!-- the person, at the laptop -->
    <svg
      class="person absolute bottom-0 left-1/2 w-[52%] -translate-x-1/2"
      viewBox="0 0 260 230"
      fill="none"
      aria-hidden="true"
    >
      <!-- chair back -->
      <rect
        x="72"
        y="96"
        width="116"
        height="110"
        rx="26"
        fill="#03386b"
      />
      <!-- body -->
      <path
        d="M78 214 C78 150 100 122 130 122 C160 122 182 150 182 214 Z"
        fill="#fcc003"
      />
      <!-- neck + head -->
      <rect
        x="121"
        y="100"
        width="18"
        height="28"
        rx="8"
        fill="#e9b48f"
      />
      <circle
        cx="130"
        cy="80"
        r="30"
        fill="#f2c4a2"
      />
      <!-- hair -->
      <path
        d="M100 78 C98 50 118 42 134 44 C152 46 164 58 160 82 C154 68 140 62 124 64 C112 66 104 70 100 78 Z"
        fill="#06142a"
      />
      <!-- face -->
      <circle
        cx="120"
        cy="84"
        r="2.6"
        fill="#06142a"
      />
      <circle
        cx="141"
        cy="84"
        r="2.6"
        fill="#06142a"
      />
      <path
        d="M123 94 C128 99 134 99 139 94"
        stroke="#06142a"
        stroke-width="2.4"
        stroke-linecap="round"
      />
      <!-- headphones -->
      <path
        d="M99 84 C96 44 164 44 161 84"
        stroke="#ff538a"
        stroke-width="5"
        stroke-linecap="round"
      />
      <rect
        x="92"
        y="76"
        width="12"
        height="22"
        rx="6"
        fill="#ff538a"
      />
      <rect
        x="156"
        y="76"
        width="12"
        height="22"
        rx="6"
        fill="#ff538a"
      />
      <!-- arms to the keyboard -->
      <path
        d="M88 160 C70 180 84 204 112 200"
        stroke="#e0a900"
        stroke-width="16"
        stroke-linecap="round"
      />
      <path
        d="M172 160 C190 180 176 204 148 200"
        stroke="#e0a900"
        stroke-width="16"
        stroke-linecap="round"
      />
      <!-- laptop -->
      <rect
        x="76"
        y="150"
        width="108"
        height="66"
        rx="10"
        fill="#fff"
      />
      <rect
        x="76"
        y="150"
        width="108"
        height="66"
        rx="10"
        stroke="#d5e1f0"
        stroke-width="2"
      />
      <path
        d="M118 190 a8 8 0 0 1 9 -10 a11 11 0 0 1 20 3 a7.5 7.5 0 0 1 -1 15 h-23 a7 7 0 0 1 -5 -8 Z"
        fill="#00a1e0"
      />
      <!-- desk -->
      <rect
        x="10"
        y="214"
        width="240"
        height="12"
        rx="6"
        fill="#fff"
      />
      <!-- mug -->
      <rect
        x="204"
        y="190"
        width="22"
        height="26"
        rx="6"
        fill="#06a59a"
      />
      <path
        d="M226 196 c10 0 10 14 0 14"
        stroke="#06a59a"
        stroke-width="4"
      />
    </svg>
  </div>
</template>

<style scoped>
.blob { position: absolute; border-radius: 9999px; filter: blur(48px); opacity: .55; }
.blob-a { inset: 8% 40% 42% 4%; background: var(--sky); }
.blob-b { inset: 38% 2% 6% 48%; background: var(--violet); }

.chip {
  position: absolute;
  width: 39%;
  border-radius: 16px;
  background: var(--card);
  padding: .7rem;
  box-shadow: 0 18px 40px -18px rgb(0 20 60 / .55);
  animation: bob 6s ease-in-out infinite;
}
.chip-h { display: flex; align-items: center; gap: .4rem; font-size: 11px; font-weight: 700; color: var(--ink); }
.dot {
  display: inline-flex; width: 1.35rem; height: 1.35rem; flex: none; align-items: center; justify-content: center;
  border-radius: 7px; font-size: 12px; color: #fff; background: var(--tone);
}
.card-a { left: 0; top: 4%; }
.card-b { right: 0; top: 0; animation-delay: -1.5s; }
.card-c { left: -2%; top: 52%; width: 42%; animation-delay: -3s; }
.card-d { right: -2%; top: 44%; animation-delay: -4.5s; }

.wires { animation: flow 1.2s linear infinite; }
.spin { animation: spin 3s linear infinite; }
.bar { transform-origin: bottom; animation: grow .7s cubic-bezier(.2, .8, .2, 1) both; }
.donut { animation: sweep 1.2s .6s cubic-bezier(.2, .8, .2, 1) both; }
.person { filter: drop-shadow(0 16px 24px rgb(0 20 60 / .35)); }

@keyframes bob { 50% { translate: 0 -8px; } }
@keyframes flow { to { stroke-dashoffset: -22; } }
@keyframes spin { to { rotate: 360deg; } }
@keyframes grow { from { transform: scaleY(0); } }
@keyframes sweep { from { stroke-dasharray: 0 88; } }

/* On scroll the cards drift out and fade: the backdrop below takes over. */
@supports (animation-timeline: scroll()) {
  @media (prefers-reduced-motion: no-preference) {
    .chip {
      animation: bob 6s ease-in-out infinite, drift linear both;
      animation-timeline: auto, scroll(root);
      animation-range: normal, 0 70vh;
    }
  }
}
@keyframes drift {
  to { transform: translate(var(--dx), var(--dy)) scale(.9); opacity: .15; }
}
@media (prefers-reduced-motion: reduce) {
  .chip, .wires, .spin, .bar, .donut { animation: none; }
}
@media (max-width: 480px) {
  .chip { padding: .5rem; border-radius: 12px; }
  .chip-h { font-size: 9.5px; }
}
</style>
