<script setup lang="ts">
// Who added a resource: the learner (their picture, or a drawn avatar), or
// "Admin" for the Academy's own picks.
defineProps<{
  community?: boolean
  image?: string | null
  name: string
}>()
</script>

<template>
  <img
    v-if="community"
    :src="avatarFor(image, name)"
    alt=""
    width="20"
    height="20"
    loading="lazy"
    referrerpolicy="no-referrer"
    class="size-5 flex-none rounded-full bg-(--paper2) object-cover"
  >
  <span
    v-else
    class="flex size-5 flex-none items-center justify-center rounded-full bg-(--signal) text-white"
  >
    <UIcon
      name="i-lucide-shield-check"
      class="size-3"
    />
  </span>
  <span class="truncate font-semibold text-(--ink)">{{ community ? name : 'Admin' }}</span>
</template>
