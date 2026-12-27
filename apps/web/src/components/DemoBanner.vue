<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<template>
  <div class="rounded-2xl border border-amber/40 bg-amber/10 p-4 text-sm leading-relaxed text-ink/80">
    <p v-if="title" class="mb-1 font-bold text-forest">{{ title }}</p>
    <slot />
  </div>
</template>
