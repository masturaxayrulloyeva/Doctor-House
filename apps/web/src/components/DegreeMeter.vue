<script setup lang="ts">
defineProps<{
  degree: number
}>()
</script>

<template>
  <span class="inline-flex items-center" aria-hidden="true">
    <span
      v-for="mark in 4"
      :key="mark"
      class="mr-[3px] inline-block h-[8px] w-[8px] rounded-full"
      :class="mark <= degree ? 'bg-primary' : 'bg-sage/60'"
    />
  </span>
</template>
