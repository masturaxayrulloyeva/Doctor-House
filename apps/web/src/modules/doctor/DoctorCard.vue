<script setup lang="ts">
import { doctorInitial, doctorVerificationLabel } from '@/services/doctors'
import { useDoctorStore } from '@/stores/doctor'
import type { Doctor } from '@/types/doctor'
import { ArrowRight, Building2, Heart, MapPin, ShieldAlert } from '@lucide/vue'
import { RouterLink } from 'vue-router'

defineProps<{
  doctor: Doctor
}>()

const doctorStore = useDoctorStore()
</script>

<template>
  <article
    class="flex flex-col justify-between rounded-2xl border border-sage/85 bg-surface p-5 shadow-card transition hover:border-primary"
  >
    <div>
      <div class="flex items-start justify-between gap-3">
        <div class="flex min-w-0 items-start gap-3.5">
          <div
            class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-forest font-display text-lg font-bold text-white sm:h-14 sm:w-14 sm:text-xl"
            aria-hidden="true"
          >
            {{ doctorInitial(doctor.fullName) }}
          </div>
          <div class="min-w-0">
            <h2 class="truncate text-base font-bold text-heading sm:text-lg">{{ doctor.fullName }}</h2>
            <p class="text-sm font-medium text-primary">
              {{ doctor.specialty }} · {{ doctor.yearsOfExperience }} yil tajriba
            </p>
          </div>
        </div>

        <button
          type="button"
          class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sage bg-paper transition hover:border-primary"
          :aria-pressed="doctorStore.isFavoriteDoctor(doctor.id)"
          :aria-label="
            doctorStore.isFavoriteDoctor(doctor.id)
              ? `${doctor.fullName}ni saqlanganlardan olish`
              : `${doctor.fullName}ni saqlash`
          "
          @click="doctorStore.toggleFavoriteDoctor(doctor.id)"
        >
          <Heart
            :size="17"
            :class="doctorStore.isFavoriteDoctor(doctor.id) ? 'fill-primary text-primary' : 'text-muted'"
            aria-hidden="true"
          />
        </button>
      </div>

      <div class="mt-3 inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-2.5 py-1 text-[11px] font-semibold text-amber">
        <ShieldAlert :size="13" class="shrink-0" aria-hidden="true" />
        <span>{{ doctorVerificationLabel(doctor.verificationStatus) }}</span>
      </div>

      <div class="mt-3 space-y-1.5 text-xs text-ink/85 sm:text-sm">
        <p class="flex items-center gap-2">
          <Building2 :size="15" class="shrink-0 text-muted" aria-hidden="true" />
          <span>{{ doctor.clinic }}</span>
        </p>
        <p class="flex items-center gap-2">
          <MapPin :size="15" class="shrink-0 text-muted" aria-hidden="true" />
          <span>{{ doctor.region }}, {{ doctor.city }}</span>
        </p>
      </div>

      <div class="mt-3 flex flex-wrap gap-1.5">
        <span
          v-for="topic in doctor.consultationFocus.slice(0, 2)"
          :key="topic"
          class="rounded-full bg-paper px-2.5 py-1 text-[11px] font-medium text-ink/85"
        >
          {{ topic }}
        </span>
      </div>
    </div>

    <div class="mt-4 border-t border-sage/70 pt-4">
      <RouterLink
        :to="{ name: 'doctor-profile', params: { id: doctor.id } }"
        class="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-full bg-forest px-4 py-2 text-sm font-semibold text-white transition hover:bg-primary sm:w-auto"
      >
        <span>Profil va qabul so‘rovi</span>
        <ArrowRight :size="15" aria-hidden="true" />
      </RouterLink>
    </div>
  </article>
</template>
