<script setup lang="ts">
// A scrolling logo marquee of GENERIC placeholder marks (logoipsum-style). The
// names and shapes are invented stand-ins for a real, licensed logo wall — so
// nothing here claims or implies a specific real customer. Swap for real logos
// (with permission) when there are any.
const logos = [
  { name: 'Northwind', d: 'M12 2 2 12l10 10 10-10z' },
  { name: 'Quanta', d: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5a5 5 0 1 1 0 10 5 5 0 0 1 0-10z' },
  { name: 'Vertex', d: 'M12 3 22 21H2z' },
  { name: 'Cobalt', d: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z' },
  { name: 'Monoflow', d: 'M3 12a9 9 0 0 1 18 0 9 9 0 0 1-9 9V3a9 9 0 0 0-9 9z' },
  { name: 'Lumen', d: 'M12 2l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6L3 9l6-1z' },
  { name: 'Nimbus', d: 'M6 17a5 5 0 0 1 .6-10 6 6 0 0 1 11 2.2A4 4 0 0 1 17 17z' }
]
</script>

<template>
  <div
    class="logos-mask"
    aria-hidden="true"
  >
    <div class="logos-track">
      <span
        v-for="(l, i) in [...logos, ...logos]"
        :key="i"
        class="inline-flex shrink-0 items-center gap-2 text-white/45"
      >
        <svg
          viewBox="0 0 24 24"
          class="size-6"
          fill="currentColor"
        ><path :d="l.d" /></svg>
        <span class="text-[17px] font-bold tracking-tight">{{ l.name }}</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.logos-mask {
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.logos-track {
  display: flex;
  width: max-content;
  gap: 3.5rem;
  animation: logos-scroll 34s linear infinite;
}
.logos-track:hover {
  animation-play-state: paused;
}
@keyframes logos-scroll {
  to {
    transform: translateX(-50%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .logos-track {
    animation: none;
    flex-wrap: wrap;
    justify-content: center;
  }
}
</style>
