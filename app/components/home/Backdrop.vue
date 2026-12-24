<script setup lang="ts">
// The shapes from the hero picture, grown large and turned into the page's
// background: wrap sections in this and, as the wrapper scrolls into view, a
// bar chart, a donut, a recipe graph, a line and a cloud fly in crisp, then
// settle, fade and blur behind the content. Pure CSS (a view timeline on the
// wrapper); without scroll-driven animations they simply sit there, faint.
</script>

<template>
  <div class="stage relative">
    <div
      class="layer pointer-events-none sticky top-0 -mb-[100vh] h-screen overflow-hidden"
      aria-hidden="true"
    >
      <svg
        class="shape s1"
        viewBox="0 0 120 100"
      ><g fill="var(--signal)"><rect
        x="4"
        y="50"
        width="20"
        height="50"
        rx="6"
      /><rect
        x="34"
        y="22"
        width="20"
        height="78"
        rx="6"
        fill="var(--sky)"
      /><rect
        x="64"
        y="38"
        width="20"
        height="62"
        rx="6"
        fill="var(--violet)"
      /><rect
        x="94"
        y="4"
        width="20"
        height="96"
        rx="6"
        fill="var(--teal)"
      /></g></svg>
      <svg
        class="shape s2"
        viewBox="0 0 100 100"
        fill="none"
      ><circle
        cx="50"
        cy="50"
        r="36"
        stroke="var(--sun)"
        stroke-width="20"
      /><circle
        cx="50"
        cy="50"
        r="36"
        stroke="var(--pink)"
        stroke-width="20"
        stroke-dasharray="90 226"
        stroke-linecap="round"
      /></svg>
      <svg
        class="shape s3"
        viewBox="0 0 150 80"
        fill="none"
      ><path
        d="M20 16 H52 C66 16 66 40 80 40 M20 64 H52 C66 64 66 40 80 40 M96 40 H126"
        stroke="var(--violet)"
        stroke-width="4"
      /><rect
        x="4"
        y="4"
        width="24"
        height="24"
        rx="8"
        fill="var(--signal)"
      /><rect
        x="4"
        y="52"
        width="24"
        height="24"
        rx="8"
        fill="var(--teal)"
      /><circle
        cx="88"
        cy="40"
        r="13"
        fill="var(--violet)"
      /><rect
        x="124"
        y="28"
        width="24"
        height="24"
        rx="8"
        fill="var(--sun)"
      /></svg>
      <svg
        class="shape s4"
        viewBox="0 0 160 80"
        fill="none"
      ><path
        d="M6 66 L40 40 L70 52 L108 16 L154 30"
        stroke="var(--pink)"
        stroke-width="7"
        stroke-linecap="round"
        stroke-linejoin="round"
      /></svg>
      <svg
        class="shape s5"
        viewBox="0 0 120 80"
      ><path
        d="M30 70 a22 22 0 0 1 4 -44 a30 30 0 0 1 56 8 a19 19 0 0 1 -2 36 Z"
        fill="var(--sky)"
      /></svg>
    </div>
    <div class="relative">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.stage { view-timeline-name: --stage; view-timeline-axis: block; }
.shape { position: absolute; opacity: .1; filter: blur(1px); }
.s1 { left: 3%; top: 12%; width: 12rem; rotate: -8deg; }
.s2 { right: 5%; top: 8%; width: 11rem; }
.s3 { left: 8%; bottom: 10%; width: 15rem; rotate: 6deg; }
.s4 { right: 8%; bottom: 16%; width: 16rem; rotate: -5deg; }
.s5 { left: 44%; top: 40%; width: 13rem; }

@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .shape {
      animation: settle linear both;
      animation-timeline: --stage;
      animation-range: entry 10% cover 35%;
    }
    .s2 { animation-range: entry 20% cover 40%; }
    .s3 { animation-range: entry 30% cover 45%; }
    .s4 { animation-range: entry 40% cover 50%; }
    .s5 { animation-range: entry 25% cover 42%; }
  }
}
@keyframes settle {
  from { opacity: .7; filter: blur(0); transform: translateY(-45vh) scale(.45) rotate(14deg); }
  60% { opacity: .6; filter: blur(0); }
  to { opacity: .1; filter: blur(1px); transform: none; }
}
.dark .shape { opacity: .14; }
</style>
