<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="mx-auto max-w-lg px-5 py-24 text-center">
    <p class="font-display text-5xl font-bold text-forest">404</p>
    <h1 class="mt-4 font-display text-3xl font-bold text-forest">Sahifa topilmadi</h1>
    <p class="mt-3 text-ink/70">Bu manzil Pulserada yo‘q. Bosh sahifaga qayting.</p>
    <RouterLink
      to="/"
      class="mt-8 inline-flex rounded-full bg-forest px-6 py-3 text-sm font-bold text-white transition hover:bg-moss"
    >
      Bosh sahifa
    </RouterLink>
  </section>
</template>
