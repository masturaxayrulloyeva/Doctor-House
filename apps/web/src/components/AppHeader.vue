<script setup lang="ts">
import { useTheme } from '@/composables/useTheme'
import { HeartPulse, Menu, Moon, Sun, X } from '@lucide/vue'
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const open = ref(false)
const { isDark, toggleLabel, toggleTheme } = useTheme()

const links = [
  { to: '/', label: 'Bosh sahifa', match: 'exact' as const },
  { to: '/natural', label: 'Pulsera Natural', match: 'prefix' as const },
  { to: '/doctor', label: 'Pulsera Doctor', match: 'prefix' as const },
]

watch(
  () => route.fullPath,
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
  <header class="sticky top-0 z-30 border-b border-sage/70 bg-paper/95 backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3.5 sm:px-5">
      <RouterLink
        to="/"
        class="inline-flex min-w-0 items-center gap-2 font-display text-lg font-bold tracking-tight text-heading sm:text-xl"
      >
        <span class="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-forest text-white" aria-hidden="true">
          <HeartPulse :size="17" />
        </span>
        <span class="truncate">Pulsera</span>
      </RouterLink>

      <nav class="hidden items-center gap-5 text-sm font-medium md:flex" aria-label="Asosiy navigatsiya">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="rounded-lg px-2 py-1.5 transition"
          :class="isCurrent(link.to, link.match) ? 'font-bold text-heading' : 'text-ink/75 hover:text-heading'"
        >
          {{ link.label }}
        </RouterLink>
        <RouterLink
          to="/#qachon-shifokor"
          class="rounded-lg px-2 py-1.5 text-ink/75 transition hover:text-heading"
        >
          Qachon shifokor?
        </RouterLink>
      </nav>

      <div class="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <RouterLink
          to="/natural#mizoj-testi"
          class="hidden min-h-[38px] items-center rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary md:inline-flex"
        >
          Mizoj testi
        </RouterLink>

        <button
          type="button"
          class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sage bg-surface text-heading transition hover:border-primary hover:text-primary sm:h-10 sm:w-10"
          :aria-label="toggleLabel"
          :title="toggleLabel"
          :aria-pressed="isDark"
          @click="toggleTheme"
        >
          <Sun v-if="isDark" :size="18" aria-hidden="true" />
          <Moon v-else :size="18" aria-hidden="true" />
        </button>

        <button
          type="button"
          class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sage bg-surface text-heading transition hover:border-primary md:hidden sm:h-10 sm:w-10"
          :aria-expanded="open"
          aria-controls="mobile-nav"
          :aria-label="open ? 'Menyuni yopish' : 'Menyuni ochish'"
          @click="open = !open"
        >
          <X v-if="open" :size="19" aria-hidden="true" />
          <Menu v-else :size="19" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav
      v-if="open"
      id="mobile-nav"
      class="border-t border-sage/70 bg-surface px-4 py-4 shadow-soft md:hidden"
      aria-label="Mobil navigatsiya"
    >
      <div class="mx-auto flex max-w-6xl flex-col gap-1.5">
        <RouterLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium transition"
          :class="isCurrent(link.to, link.match) ? 'bg-sage-soft font-bold text-heading' : 'text-ink/85 hover:bg-paper'"
        >
          {{ link.label }}
        </RouterLink>
        <RouterLink
          to="/#qachon-shifokor"
          class="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink/85 hover:bg-paper"
        >
          Qachon o‘zim, qachon shifokor?
        </RouterLink>
        <RouterLink
          to="/natural#mizoj-testi"
          class="mt-2 flex min-h-[44px] items-center justify-center rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary"
        >
          Mizoj testini boshlash
        </RouterLink>
      </div>
    </nav>
  </header>
</template>
