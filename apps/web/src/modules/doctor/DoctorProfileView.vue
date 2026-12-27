<script setup lang="ts">
import { doctors } from '@/modules/doctor/data'
import { doctorInitial, findDoctor } from '@/services/doctors'
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()

const doctorId = computed(() => {
  const raw = route.params.id
  return Array.isArray(raw) ? raw[0] : raw
})

const doctor = computed(() => (doctorId.value ? findDoctor(doctors, doctorId.value) : undefined))
</script>

<template>
  <section class="mx-auto max-w-3xl px-5 py-12 md:py-16">
    <RouterLink to="/doctor" class="text-sm font-bold text-moss underline">Shifokorlarga qaytish</RouterLink>

    <article v-if="doctor" class="mt-6 rounded-3xl border border-sage bg-white p-7">
      <div class="flex items-start gap-4">
        <div
          class="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-forest font-display text-2xl font-bold text-mint"
          aria-hidden="true"
        >
          {{ doctorInitial(doctor.fullName) }}
        </div>
        <div>
          <p class="text-xs font-bold uppercase tracking-wide text-ink/50">Namuna profil</p>
          <h1 class="mt-1 font-display text-3xl font-bold text-forest">{{ doctor.fullName }}</h1>
          <p class="mt-2 text-ink/70">{{ doctor.specialty }}</p>
        </div>
      </div>

      <dl class="mt-8 grid gap-4 text-sm sm:grid-cols-2">
        <div class="rounded-2xl bg-paper p-4">
          <dt class="text-ink/50">Tajriba</dt>
          <dd class="mt-1 font-bold text-forest">{{ doctor.yearsOfExperience }} yil</dd>
        </div>
        <div class="rounded-2xl bg-paper p-4">
          <dt class="text-ink/50">Hudud</dt>
          <dd class="mt-1 font-bold text-forest">{{ doctor.region }}</dd>
        </div>
        <div class="rounded-2xl bg-paper p-4 sm:col-span-2">
          <dt class="text-ink/50">Ish joyi</dt>
          <dd class="mt-1 font-bold text-forest">{{ doctor.clinic }}</dd>
        </div>
      </dl>

      <p class="mt-6 text-sm leading-relaxed text-ink/70">
        Biografiya, ta’lim, narx, bemorlar fikri va qabul vaqtlari bu namuna yozuvda yo‘q. Qabulga yozilish keyingi
        bosqichda ulanadi. Bu sahifa haqiqiy shifokor yoki tekshiruvni tasdiqlamaydi.
      </p>
    </article>

    <article v-else class="mt-6 rounded-3xl border border-sage bg-white p-7">
      <h1 class="font-display text-3xl font-bold text-forest">Shifokor topilmadi</h1>
      <p class="mt-3 text-ink/70">Bu identifikator namuna ro‘yxatda yo‘q.</p>
    </article>
  </section>
</template>
