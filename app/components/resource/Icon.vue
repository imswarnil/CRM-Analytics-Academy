<script setup lang="ts">
import { resourceType } from '#shared/utils/resources'

// A resource's site icon in a small tile; the kind's icon when the site has
// none or it fails to load.
const props = defineProps<{
  url: string
  type: string
  small?: boolean
}>()
const failed = ref(false)
const src = computed(() => faviconFor(props.url))
</script>

<template>
  <span
    class="flex flex-none items-center justify-center overflow-hidden rounded-lg border border-(--line) bg-(--paper)"
    :class="small ? 'size-8' : 'size-9'"
  >
    <img
      v-if="src && !failed"
      :src="src"
      alt=""
      width="20"
      height="20"
      loading="lazy"
      referrerpolicy="no-referrer"
      class="size-5"
      @error="failed = true"
    >
    <UIcon
      v-else
      :name="resourceType(type).icon"
      class="size-4 text-(--ink2)"
    />
  </span>
</template>
