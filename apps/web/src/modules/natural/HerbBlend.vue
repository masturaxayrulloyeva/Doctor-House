<script setup lang="ts">
import DegreeMeter from '@/components/DegreeMeter.vue'
import { herbs } from '@/modules/natural/data/herbs'
import { useNaturalStore } from '@/stores/natural'
import { AlertTriangle, Leaf } from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'

const store = useNaturalStore()
const { selectedPlants, kind, fitsTemperament } = storeToRefs(store)

const combinedInteractions = computed(() =>
  selectedPlants.value.flatMap((plant) =>
    plant.drugInteractions.slice(0, 1).map((note) => ({ plantName: plant.name, note })),
  ),
)
</script>

<template>
  <div>
    <p class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
      <Leaf :size="14" aria-hidden="true" />
      Uy dorixonasi · Xavfsiz solishtirish
    </p>
    <h2 class="mt-1 font-display text-2xl font-bold tracking-tight text-heading">2. Tarkibni tekshiring</h2>
    <p class="mt-1 text-sm text-muted">
      Uyingizda bor o‘simliklarni tanlab, ularning an’anaviy sifati va dori bilan o‘zaro ta’sir ogohlantirishlarini
      ko‘ring.
    </p>

    <div class="mt-4 flex flex-wrap gap-2">
      <button
        v-for="plant in herbs"
        :key="plant.id"
        type="button"
        class="min-h-[42px] rounded-full border px-4 py-2 text-sm font-semibold transition"
        :class="
          store.isSelected(plant.id)
            ? 'border-primary bg-forest text-white'
            : 'border-sage bg-paper text-heading hover:border-primary'
        "
        :aria-pressed="store.isSelected(plant.id)"
        @click="store.togglePlant(plant.id)"
      >
        {{ plant.name }}
      </button>
    </div>

    <div
      v-if="selectedPlants.length === 0"
      class="mt-5 rounded-2xl border border-dashed border-sage bg-paper p-5 text-sm leading-relaxed text-muted"
    >
      Hali o‘simlik tanlanmadi. Yuqoridagi tugmalardan birini yoki bir nechtasini bosing — xususiyati va ehtiyot
      choralari shu yerda ko‘rinadi.
    </div>

    <div v-else class="mt-5 space-y-4 rounded-2xl border border-sage bg-sage-soft/65 p-4 text-sm sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <p class="font-display text-lg font-bold tracking-tight text-heading">Umumiy yo‘nalish: {{ kind }}</p>
        <span class="rounded-full bg-surface px-3 py-1 text-xs font-semibold text-heading">
          {{ selectedPlants.length }} ta o‘simlik
        </span>
      </div>

      <ul class="space-y-3">
        <li v-for="plant in selectedPlants" :key="plant.id" class="rounded-xl border border-sage/75 bg-surface p-3.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <p class="font-bold text-heading">
              {{ plant.name }}
              <span class="text-xs font-normal italic text-muted">({{ plant.latinName }})</span>
            </p>
            <a :href="`#herb-${plant.id}`" class="text-xs font-semibold text-primary underline">
              To‘liq kartochka
            </a>
          </div>
          <p class="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-ink/85">
            <span>{{ plant.thermalLabel }}</span>
            <DegreeMeter :degree="plant.thermalDegree" />
            <span>{{ plant.moistureLabel }}</span>
            <DegreeMeter :degree="plant.moistureDegree" />
          </p>
          <p class="mt-2 text-xs leading-relaxed text-amber">
            <strong>Asosiy qarshi ko‘rsatma:</strong> {{ plant.contraindications[0] }}
          </p>
        </li>
      </ul>

      <div v-if="combinedInteractions.length > 0" class="rounded-xl border border-amber/45 bg-amber/10 p-3.5 text-xs">
        <p class="flex items-center gap-1.5 font-bold text-heading">
          <AlertTriangle :size="14" class="shrink-0 text-amber" aria-hidden="true" />
          Dorilar bilan o‘zaro ta’sir eslatmasi
        </p>
        <ul class="mt-2 space-y-1.5 text-ink/90">
          <li v-for="item in combinedInteractions" :key="item.plantName">
            <strong>{{ item.plantName }}:</strong> {{ item.note }}
          </li>
        </ul>
      </div>

      <div class="rounded-xl border border-sage/60 bg-surface p-3.5 text-xs leading-relaxed">
        <p v-if="fitsTemperament === null" class="text-muted">
          Mizoj natijangiz bilan solishtirish uchun chap tarafdagi 6 savolli ma’rifiy testni yakunlang.
        </p>
        <p v-else-if="fitsTemperament" class="font-bold text-primary">
          An’anaviy muvozanat bo‘yicha ushbu tanlov mizoj natijangizga mos keladi (tibbiy retsept emas).
        </p>
        <p v-else class="font-bold text-amber">
          Eslatma: bu tanlov mizojingizdagi harorat sifatini kuchaytirishi mumkin. Muvozanatliroq o‘simlikni ko‘rib
          chiqing yoki shifokor bilan maslahatlashing.
        </p>
        <p class="mt-2 text-muted">
          Bir vaqtning o‘zida ko‘p o‘simlikni aralashtirish allergiya va dori ta’siri xavfini oshiradi. Birinchi
          safar yakka holda sinab ko‘rish xavfsizroq.
        </p>
      </div>
    </div>
  </div>
</template>
