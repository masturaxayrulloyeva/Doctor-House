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
      class="mr-[3px] inline-block h-[9px] w-[9px] rounded-full"
      :class="mark <= degree ? 'bg-moss' : 'bg-sage'"
    />
  </span>
</template>
