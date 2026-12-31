<script setup lang="ts">
import { careScenarios } from '@/modules/natural/data/guidance'
import { AlertOctagon, ArrowRight, CheckCircle2, PhoneCall, Stethoscope } from '@lucide/vue'
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

const activeScenarioId = ref(careScenarios[0]?.id ?? '')

const activeScenario = computed(
  () => careScenarios.find((item) => item.id === activeScenarioId.value) ?? careScenarios[0],
)
</script>

<template>
  <section id="qachon-shifokor" class="scroll-mt-20">
    <div class="rounded-3xl border border-sage/85 bg-surface p-5 shadow-card sm:p-8">
      <div class="max-w-2xl">
        <p class="inline-flex items-center gap-2 rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold text-heading">
          <Stethoscope :size="14" class="text-primary" aria-hidden="true" />
          Tibbiy ehtiyotkorlik chegarasi
        </p>
        <h2 class="mt-3 font-display text-2xl font-bold leading-snug tracking-tight text-heading sm:text-3xl">
          Qachon o‘zim parvarish qilaman, qachon shifokorga boraman?
        </h2>
        <p class="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          Tabiiy parvarish faqat yengil holatlarda qo‘llab-quvvatlovchi yordamdir. Quyidagi vaziyatlardan birini
          tanlab, xavfsiz chegara va qizil chiziq belgilarini solishtiring.
        </p>
      </div>

      <div
        class="mt-6 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Kundalik sog‘liq vaziyatlari"
      >
        <button
          v-for="scenario in careScenarios"
          :key="scenario.id"
          type="button"
          role="tab"
          :aria-selected="activeScenario?.id === scenario.id"
          class="min-h-[44px] rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition sm:text-sm"
          :class="
            activeScenario?.id === scenario.id
              ? 'border-primary bg-forest text-white'
              : 'border-sage bg-paper text-heading hover:border-primary'
          "
          @click="activeScenarioId = scenario.id"
        >
          {{ scenario.title }}
        </button>
      </div>

      <div v-if="activeScenario" class="mt-6 grid gap-4 md:grid-cols-2" role="tabpanel">
        <div class="rounded-2xl border border-sage bg-paper p-5">
          <div class="flex items-center gap-2 text-heading">
            <CheckCircle2 :size="18" class="shrink-0 text-primary" aria-hidden="true" />
            <h3 class="text-base font-bold">Uyda xavfsiz parvarish chegarasi</h3>
          </div>
          <p class="mt-1 text-xs text-muted">{{ activeScenario.subtitle }}</p>
          <ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-ink/90">
            <li v-for="point in activeScenario.selfCareSafe" :key="point" class="flex items-start gap-2.5">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>{{ point }}</span>
            </li>
          </ul>
        </div>

        <div class="rounded-2xl border border-danger/45 bg-danger/10 p-5">
          <div class="flex items-center gap-2 text-danger">
            <AlertOctagon :size="18" class="shrink-0" aria-hidden="true" />
            <h3 class="text-base font-bold">Qizil chiziq — darhol shifokorga</h3>
          </div>
          <p class="mt-1 text-xs text-ink/80">Quyidagi alomatlar bo‘lsa, uyda damlama bilan vaqt yo‘qotmang:</p>
          <ul class="mt-4 space-y-2.5 text-sm leading-relaxed text-ink">
            <li v-for="flag in activeScenario.seeDoctorNow" :key="flag" class="flex items-start gap-2.5">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" aria-hidden="true" />
              <span>{{ flag }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div
        v-if="activeScenario"
        class="mt-6 flex flex-col gap-3 rounded-2xl border border-sage/75 bg-sage-soft/70 p-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <div class="flex items-start gap-2.5 text-xs leading-relaxed text-ink/90 sm:text-sm">
          <PhoneCall :size="18" class="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
          <p>
            Favqulodda holatda <strong class="text-heading">103</strong> ga qo‘ng‘iroq qiling. Rejali ko‘rik uchun
            <strong class="text-heading">{{ activeScenario.recommendedSpecialty }}</strong> mutaxassisini ko‘rishingiz
            mumkin.
          </p>
        </div>
        <RouterLink
          :to="{
            name: 'doctor',
            query: { specialty: activeScenario.recommendedSpecialty, from: 'guide' },
          }"
          class="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary"
        >
          <span>Shifokor ko‘rish</span>
          <ArrowRight :size="16" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>
  </section>
</template>
