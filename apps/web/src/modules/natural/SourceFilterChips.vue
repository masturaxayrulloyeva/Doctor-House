<script setup lang="ts">
import { herbs } from '@/modules/natural/data/herbs'
import { matchesSourceFilter } from '@/services/natural'
import { useNaturalStore } from '@/stores/natural'
import type { SourceFilterKey } from '@/types/natural'
import { Filter } from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

const store = useNaturalStore()
const { sourceFilter } = storeToRefs(store)

interface FilterOption {
  key: SourceFilterKey
  label: string
  description: string
}

const filterOptions: FilterOption[] = [
  { key: 'all', label: 'Barcha manbalar', description: 'Xalqaro, mintaqaviy va mahalliy manbalar' },
  {
    key: 'international',
    label: 'Xalqaro klinik (NIH / JSST / PubMed)',
    description: 'Ingliz tilidagi klinik sharh va monografiyalar',
  },
  { key: 'regional', label: 'Mintaqaviy ma’lumotnoma', description: 'Vidal va farmakopeya ma’lumotnomalari' },
  { key: 'local_official', label: 'O‘zbekiston / SSV', description: 'O‘zbekiston Sog‘liqni saqlash vazirligi' },
  { key: 'traditional', label: 'Tarixiy-an’anaviy meros', description: 'Ibn Sino maktabi va tarixiy manbalar' },
]

const counts = computed<Record<SourceFilterKey, number>>(() => {
  const allSources = herbs.flatMap((herb) => herb.sources)
  return {
    all: allSources.length,
    international: allSources.filter((src) => matchesSourceFilter(src, 'international')).length,
    regional: allSources.filter((src) => matchesSourceFilter(src, 'regional')).length,
    local_official: allSources.filter((src) => matchesSourceFilter(src, 'local_official')).length,
    traditional: allSources.filter((src) => matchesSourceFilter(src, 'traditional')).length,
  }
})
</script>

<template>
  <div class="rounded-2xl border border-sage/85 bg-surface p-4 shadow-card sm:p-5">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2 text-sm font-bold text-heading">
        <Filter :size="16" class="shrink-0 text-primary" aria-hidden="true" />
        <span>Manba turiga ko‘ra saralash</span>
      </div>
      <button
        v-if="sourceFilter !== 'all'"
        type="button"
        class="text-xs font-semibold text-primary underline"
        @click="store.setSourceFilter('all')"
      >
        Filtrni tozalash
      </button>
    </div>

    <div class="mt-3 flex flex-wrap gap-2" role="group" aria-label="Manba filtrlari">
      <button
        v-for="option in filterOptions"
        :key="option.key"
        type="button"
        class="inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-left text-xs font-semibold transition sm:text-sm"
        :class="
          sourceFilter === option.key
            ? 'border-primary bg-forest text-white'
            : 'border-sage bg-paper text-heading hover:border-primary'
        "
        :aria-pressed="sourceFilter === option.key"
        :title="option.description"
        @click="store.setSourceFilter(option.key)"
      >
        <span>{{ option.label }}</span>
        <span
          class="rounded-full px-1.5 py-0.5 text-[11px] font-bold"
          :class="sourceFilter === option.key ? 'bg-white/20 text-white' : 'bg-sage-soft text-heading'"
        >
          {{ counts[option.key] }}
        </span>
      </button>
    </div>
  </div>
</template>
