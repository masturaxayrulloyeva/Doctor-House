<script setup lang="ts">
import { doctorInitial } from '@/services/doctors'
import type { Doctor } from '@/types/doctor'
import { RouterLink } from 'vue-router'

defineProps<{
  doctor: Doctor
}>()
</script>

<template>
  <article class="flex gap-4 rounded-2xl border border-sage p-5">
    <div
      class="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-forest font-display text-xl font-bold text-mint"
      aria-hidden="true"
    >
      {{ doctorInitial(doctor.fullName) }}
    </div>
    <div>
      <h2 class="font-bold text-forest">
        {{ doctor.fullName }}
        <span class="ml-1 text-xs font-medium text-ink/50">Namuna</span>
      </h2>
      <p class="text-sm text-ink/70">{{ doctor.specialty }}, {{ doctor.yearsOfExperience }} yillik tajriba</p>
      <p class="text-sm text-ink/60">{{ doctor.clinic }}, {{ doctor.region }}</p>
      <RouterLink
        :to="{ name: 'doctor-profile', params: { id: doctor.id } }"
        class="mt-3 inline-flex rounded-full bg-forest px-4 py-1.5 text-sm text-white transition hover:bg-moss"
      >
        Batafsil
      </RouterLink>
    </div>
  </article>
</template>
