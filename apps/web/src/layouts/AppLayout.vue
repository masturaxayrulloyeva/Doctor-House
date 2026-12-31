<script setup lang="ts">
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="flex min-h-screen flex-col overflow-x-clip bg-paper font-sans text-ink">
    <AppHeader />
    <main class="min-w-0 flex-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
