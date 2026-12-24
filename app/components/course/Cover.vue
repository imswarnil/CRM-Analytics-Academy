<script setup lang="ts">
// A course's cover picture: a small drawing of the thing that course builds,
// in white on the course's colour (`--tone`, set by the parent). One drawing
// per course slug; an unknown slug gets the plain dashboard.
defineProps<{
  kind: string
}>()
</script>

<template>
  <span
    class="cover block overflow-hidden rounded-2xl"
    aria-hidden="true"
  >
    <svg
      viewBox="0 0 144 96"
      class="size-full"
      fill="none"
      stroke="#fff"
      stroke-width="2.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      <!-- Foundations: objects (tables) joined by relationships -->
      <g v-if="kind === 'foundations'">
        <rect
          x="14"
          y="16"
          width="44"
          height="30"
          rx="5"
          fill="#fff"
          fill-opacity=".2"
        />
        <path d="M14 26h44M28 26v20" />
        <rect
          x="86"
          y="50"
          width="44"
          height="30"
          rx="5"
          fill="#fff"
          fill-opacity=".2"
        />
        <path d="M86 60h44M100 60v20" />
        <path
          d="M58 34h14v30h14"
          stroke-dasharray="1 6"
        />
        <circle
          cx="72"
          cy="49"
          r="4"
          fill="#fff"
        />
      </g>

      <!-- Data prep: a recipe — two inputs, a join, an output -->
      <g v-else-if="kind === 'data-prep'">
        <path d="M34 28h18c12 0 10 20 22 20M34 68h18c12 0 10-20 22-20M90 48h18" />
        <rect
          x="14"
          y="18"
          width="20"
          height="20"
          rx="6"
          fill="#fff"
          fill-opacity=".25"
        />
        <rect
          x="14"
          y="58"
          width="20"
          height="20"
          rx="6"
          fill="#fff"
          fill-opacity=".25"
        />
        <circle
          cx="82"
          cy="48"
          r="10"
          fill="#fff"
          fill-opacity=".9"
          stroke="none"
        />
        <rect
          x="108"
          y="36"
          width="24"
          height="24"
          rx="7"
          fill="#fff"
          fill-opacity=".25"
        />
      </g>

      <!-- Visualization: bars and a donut -->
      <g v-else-if="kind === 'visualization'">
        <path d="M14 80h64" />
        <rect
          x="20"
          y="50"
          width="12"
          height="30"
          rx="3"
          fill="#fff"
          fill-opacity=".35"
          stroke="none"
        />
        <rect
          x="38"
          y="34"
          width="12"
          height="46"
          rx="3"
          fill="#fff"
          fill-opacity=".6"
          stroke="none"
        />
        <rect
          x="56"
          y="20"
          width="12"
          height="60"
          rx="3"
          fill="#fff"
          stroke="none"
        />
        <circle
          cx="108"
          cy="48"
          r="20"
          stroke-opacity=".35"
          stroke-width="9"
        />
        <path
          d="M108 28a20 20 0 0 1 17.3 30"
          stroke-width="9"
          stroke-linecap="butt"
        />
      </g>

      <!-- SAQL: a query in an editor -->
      <g v-else-if="kind === 'saql'">
        <rect
          x="14"
          y="14"
          width="116"
          height="68"
          rx="8"
          fill="#fff"
          fill-opacity=".15"
        />
        <path
          d="M14 28h116"
          stroke-opacity=".6"
        />
        <path d="M26 42h10M44 42h42M26 54h10M44 54h58M26 66h10M44 66h28" />
        <path
          d="M108 62l8 6-8 6"
          stroke-width="3"
        />
      </g>

      <!-- Bindings: one widget's selection drives another -->
      <g v-else-if="kind === 'bindings'">
        <rect
          x="12"
          y="20"
          width="48"
          height="56"
          rx="7"
          fill="#fff"
          fill-opacity=".2"
        />
        <path
          d="M22 34h28M22 62h28"
          stroke-opacity=".5"
        />
        <path
          d="M22 48h28"
          stroke-width="7"
        />
        <path d="M60 48h24M78 42l6 6-6 6" />
        <rect
          x="88"
          y="20"
          width="44"
          height="56"
          rx="7"
          fill="#fff"
          fill-opacity=".2"
        />
        <path d="M96 64l10-14 8 8 10-18" />
      </g>

      <!-- Sharing: a dashboard handed to people, with a lock -->
      <g v-else-if="kind === 'sharing'">
        <rect
          x="46"
          y="14"
          width="52"
          height="34"
          rx="6"
          fill="#fff"
          fill-opacity=".2"
        />
        <path d="M56 38v-8M66 38V26M76 38v-5M86 38V24" />
        <path d="M72 48v10M72 58H30v8M72 58h42v8M72 58v8" />
        <circle
          cx="30"
          cy="74"
          r="7"
          fill="#fff"
          stroke="none"
        />
        <circle
          cx="72"
          cy="74"
          r="7"
          fill="#fff"
          stroke="none"
        />
        <circle
          cx="114"
          cy="74"
          r="7"
          fill="#fff"
          fill-opacity=".35"
        />
      </g>

      <!-- Einstein Discovery: points, the line through them, a prediction -->
      <g v-else-if="kind === 'einstein-discovery'">
        <path
          d="M16 80h112M16 80V16"
          stroke-opacity=".5"
        />
        <g
          fill="#fff"
          stroke="none"
        >
          <circle
            cx="30"
            cy="66"
            r="3.5"
          />
          <circle
            cx="44"
            cy="58"
            r="3.5"
          />
          <circle
            cx="52"
            cy="66"
            r="3.5"
          />
          <circle
            cx="66"
            cy="46"
            r="3.5"
          />
          <circle
            cx="78"
            cy="52"
            r="3.5"
          />
          <circle
            cx="90"
            cy="36"
            r="3.5"
          />
        </g>
        <path d="M24 72L94 34" />
        <path
          d="M94 34l22-12"
          stroke-dasharray="2 6"
        />
        <path
          d="M120 12l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z"
          fill="#fff"
          stroke="none"
        />
      </g>

      <!-- Anything else: a plain dashboard -->
      <g v-else>
        <rect
          x="14"
          y="14"
          width="116"
          height="68"
          rx="8"
          fill="#fff"
          fill-opacity=".15"
        />
        <path d="M28 68V50M46 68V36M64 68V44M84 66l12-16 10 8 12-20" />
      </g>
    </svg>
  </span>
</template>

<style scoped>
.cover { background: linear-gradient(135deg, var(--tone), color-mix(in srgb, var(--tone) 55%, var(--navy))); }
</style>
