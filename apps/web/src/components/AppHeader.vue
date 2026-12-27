<script setup lang="ts">
import { RouterLink, useRoute } from 'vue-router'
import { Menu, X } from '@lucide/vue'
import { ref, watch } from 'vue'

const route = useRoute()
const open = ref(false)

const links = [
  { to: '/', label: 'Bosh sahifa', match: 'exact' },
  { to: '/natural', label: 'Natural', match: 'prefix' },
  { to: '/doctor', label: 'Doctor', match: 'prefix' },
] as const

watch(
  () => route.path,
  () => {
    open.value = false
  },
)

function isCurrent(path: string, match: 'exact' | 'prefix') {
  if (match === 'exact') return route.path === path
  return route.path === path || route.path.startsWith(`${path}/`)
}
</script>

<template>
  <header class="sticky top-0 z-30 border-b border-sage bg-paper/90 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
      <RouterLink to="/" class="font-display text-2xl font-bold text-forest">Pulsera</RouterLink>

      <nav class="hidden items-center gap-7 text-sm font-medium md:flex" aria-label="Asosiy">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="transition"
          :class="isCurrent(link.to, link.match) ? 'font-bold text-forest' : 'text-forest/80 hover:text-forest'"
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <RouterLink
        to="/natural"
        class="hidden rounded-full bg-forest px-4 py-2 text-sm font-medium text-white transition hover:bg-moss md:inline-flex"
      >
        Demonik ko‘rish
      </RouterLink>

      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-sage text-forest md:hidden"
        :aria-expanded="open"
        aria-controls="mobile-nav"
        :aria-label="open ? 'Menyuni yopish' : 'Menyuni ochish'"
        @click="open = !open"
      >
        <X v-if="open" :size="20" aria-hidden="true" />
        <Menu v-else :size="20" aria-hidden="true" />
      </button>
    </div>

    <nav
      v-if="open"
      id="mobile-nav"
      class="border-t border-sage bg-paper px-5 py-4 md:hidden"
      aria-label="Mobil"
    >
      <div class="mx-auto flex max-w-6xl flex-col gap-1">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="rounded-xl px-3 py-3 text-sm font-medium"
          :class="isCurrent(link.to, link.match) ? 'bg-sage font-bold text-forest' : 'text-forest/80'"
        >
          {{ link.label }}
        </RouterLink>
      </div>
    </nav>
  </header>
</template>
