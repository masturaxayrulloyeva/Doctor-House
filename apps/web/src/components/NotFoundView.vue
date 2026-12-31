<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="mx-auto max-w-lg px-5 py-24 text-center">
    <p class="font-display text-5xl font-bold text-heading">404</p>
    <h1 class="mt-4 font-display text-3xl font-bold text-heading">Sahifa topilmadi</h1>
    <p class="mt-3 text-muted">Bu manzil Pulserada yo‘q. Bosh sahifaga qayting.</p>
    <RouterLink
      to="/"
      class="mt-8 inline-flex rounded-full bg-forest px-6 py-3 text-sm font-bold text-white transition hover:bg-primary"
    >
      Bosh sahifa
    </RouterLink>
  </section>
</template>
