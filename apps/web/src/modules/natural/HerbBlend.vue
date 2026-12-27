<script setup lang="ts">
import DegreeMeter from '@/components/DegreeMeter.vue'
import { plants } from '@/modules/natural/data'
import { useNaturalStore } from '@/stores/natural'
import { storeToRefs } from 'pinia'

const store = useNaturalStore()
const { selectedPlants, kind, fitsTemperament } = storeToRefs(store)
</script>

<template>
  <div>
    <h3 class="font-display text-2xl font-bold text-forest">2. Damlama tuzing</h3>
    <p class="mt-1 text-sm text-ink/60">Uyingizdagi o‘simliklarni tanlang. Har birining darajasi manbadan olingan.</p>

    <div class="mt-4 flex flex-wrap gap-2">
      <button
        v-for="plant in plants"
        :key="plant.id"
        type="button"
        class="rounded-full border px-4 py-2 text-sm transition"
        :class="
          store.isSelected(plant.id)
            ? 'border-moss bg-moss text-white'
            : 'border-sage bg-white text-ink hover:border-moss'
        "
        :aria-pressed="store.isSelected(plant.id)"
        @click="store.togglePlant(plant.id)"
      >
        {{ plant.name }}
      </button>
    </div>

    <div
      v-if="selectedPlants.length === 0"
      class="mt-5 rounded-2xl border border-dashed border-moss/50 p-5 text-sm text-ink/60"
    >
      Hali o‘simlik tanlanmadi.
    </div>

    <div v-else class="mt-5 rounded-2xl bg-sage p-5 text-sm">
      <p class="font-display text-lg font-bold text-forest">Damlama xususiyati: {{ kind }}</p>
      <ul class="mt-3 space-y-3">
        <li v-for="plant in selectedPlants" :key="plant.id" class="rounded-xl bg-white p-3">
          <p class="font-bold">{{ plant.name }}</p>
          <p class="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink/70">
            <span>{{ plant.thermalLabel }}</span>
            <DegreeMeter :degree="plant.thermalDegree" />
            <span>{{ plant.moistureLabel }}</span>
            <DegreeMeter :degree="plant.moistureDegree" />
          </p>
          <p class="mt-1 text-xs text-ink/70">{{ plant.note }}</p>
          <p class="mt-1 text-xs text-amber">Ehtiyot: {{ plant.warning }}</p>
          <a class="text-xs text-moss underline" :href="plant.sourceUrl" target="_blank" rel="noopener noreferrer">
            Manba
          </a>
        </li>
      </ul>
      <p v-if="fitsTemperament === null" class="mt-3 text-ink/60">
        Mosligini bilish uchun avval mizoj testini topshiring.
      </p>
      <p v-else-if="fitsTemperament" class="mt-3 font-bold text-moss">Mizojingiz bilan mos tushadi.</p>
      <p v-else class="mt-3 font-bold text-amber">
        Bu damlama mizojingizdagi sifatni kuchaytirishi mumkin. Boshqa tarkibni sinab ko‘ring.
      </p>
      <p class="mt-3 text-xs text-ink/50">
        Tayyorlash: demo uchun umumiy tartib, quruq o‘simlikni issiq suvda damlang. Aniq miqdorni tabib belgilaydi.
      </p>
    </div>
  </div>
</template>
