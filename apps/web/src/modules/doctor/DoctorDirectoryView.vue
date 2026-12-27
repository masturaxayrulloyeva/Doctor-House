<script setup lang="ts">
import DemoBanner from '@/components/DemoBanner.vue'
import { doctors, regions, specialties } from '@/modules/doctor/data'
import DoctorCard from '@/modules/doctor/DoctorCard.vue'
import { filterDoctors } from '@/services/doctors'
import { computed, ref } from 'vue'

const region = ref('')
const specialty = ref('')

const results = computed(() => filterDoctors(doctors, region.value, specialty.value))
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-12 md:py-16">
    <h1 class="font-display text-3xl font-bold text-forest md:text-5xl">Shifokorlar</h1>
    <p class="mt-3 max-w-2xl text-ink/70">Viloyat va yo‘nalish bo‘yicha namuna ro‘yxat. Bu haqiqiy qabul jadvali emas.</p>

    <div class="mt-8 rounded-3xl border border-sage bg-white p-7">
      <div class="grid gap-4 sm:grid-cols-2">
        <label class="text-sm font-bold text-forest">
          Viloyat
          <select v-model="region" class="mt-1 w-full rounded-xl border border-sage bg-paper px-4 py-3 font-normal">
            <option value="">Barchasi</option>
            <option v-for="item in regions" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>
        <label class="text-sm font-bold text-forest">
          Yo‘nalish
          <select v-model="specialty" class="mt-1 w-full rounded-xl border border-sage bg-paper px-4 py-3 font-normal">
            <option value="">Barchasi</option>
            <option v-for="item in specialties" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>
      </div>

      <p class="mt-5 text-sm text-ink/60">{{ results.length }} ta shifokor topildi</p>

      <div v-if="results.length > 0" class="mt-3 grid gap-4 md:grid-cols-2">
        <DoctorCard v-for="doctor in results" :key="doctor.id" :doctor="doctor" />
      </div>
      <p v-else class="mt-3 text-sm text-ink/60">
        Bu filtr bo‘yicha shifokor topilmadi. Boshqa viloyat yoki yo‘nalishni tanlang.
      </p>

      <DemoBanner class="mt-6" title="Tekshiruv hali bu ro‘yxatga tatbiq etilmagan">
        Kelajakdagi belgi uchun bosqichlar: diplom va litsenziya hujjatlari, ish joyidan tasdiq, tajriba yillari, so‘ng
        bemorlar sharhi. Hozirgi kartochkalar namuna uchun uydirma. Ularga «Tekshirilgan» belgisi berilmaydi.
      </DemoBanner>
    </div>
  </section>
</template>
