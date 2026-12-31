<script setup lang="ts">
import { herbs } from '@/modules/natural/data/herbs'
import { useNaturalStore } from '@/stores/natural'
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, Sparkles, Stethoscope } from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const store = useNaturalStore()
const {
  questionIndex,
  questionCount,
  progressPercent,
  currentQuestion,
  currentAnswerForStep,
  finished,
  temperament,
} = storeToRefs(store)

const matchedHerbs = computed(() => {
  if (!temperament.value) return []
  return herbs.filter((herb) => temperament.value?.recommendedHerbIds.includes(herb.id))
})
</script>

<template>
  <div id="mizoj-testi" class="scroll-mt-24">
    <div class="flex flex-wrap items-start justify-between gap-2">
      <div>
        <p class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-primary">
          <Sparkles :size="14" aria-hidden="true" />
          Ma’rifiy kuzatuv · Tashxis emas
        </p>
        <h2 class="mt-1 font-display text-2xl font-bold tracking-tight text-heading">1. Mizojingizni aniqlang</h2>
        <p class="mt-1 text-sm text-muted">
          6 ta qisqa savol orqali issiq–sovuq va quruq–nam moyilligingizni ko‘rib chiqing.
        </p>
      </div>
      <span
        class="rounded-full bg-sage-soft px-3 py-1 text-xs font-bold text-heading"
        aria-live="polite"
      >
        {{ progressPercent }}%
      </span>
    </div>

    <!-- Progress bar -->
    <div
      class="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-sage-soft"
      role="progressbar"
      :aria-valuenow="progressPercent"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="Mizoj testi jarayoni"
    >
      <div
        class="h-full rounded-full bg-primary transition-all duration-300"
        :style="{ width: `${progressPercent}%` }"
      />
    </div>

    <!-- Question step -->
    <div v-if="!finished && currentQuestion" class="mt-5">
      <div class="flex items-center justify-between gap-2 text-xs text-muted">
        <span class="font-semibold text-heading">{{ currentQuestion.category }}</span>
        <span>Savol {{ questionIndex + 1 }} / {{ questionCount }}</span>
      </div>

      <p class="mt-2.5 text-base font-bold leading-snug text-heading sm:text-lg">
        {{ currentQuestion.prompt }}
      </p>

      <div class="mt-4 grid gap-3">
        <button
          v-for="option in currentQuestion.options"
          :key="option.id"
          type="button"
          class="min-h-[56px] rounded-2xl border p-4 text-left transition"
          :class="
            currentAnswerForStep?.optionId === option.id
              ? 'border-primary bg-sage-soft/80 ring-1 ring-primary'
              : 'border-sage bg-paper hover:border-primary hover:bg-surface'
          "
          @click="store.answer(option.axis, option.value, option.id)"
        >
          <span class="block text-sm font-bold text-heading sm:text-base">{{ option.label }}</span>
          <span class="mt-1 block text-xs leading-relaxed text-muted">{{ option.hint }}</span>
        </button>
      </div>

      <div class="mt-4 flex flex-wrap items-center justify-between gap-2">
        <button
          v-if="questionIndex > 0"
          type="button"
          class="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-sage px-3.5 py-1.5 text-xs font-semibold text-heading transition hover:border-primary"
          @click="store.previousQuestion()"
        >
          <ArrowLeft :size="14" aria-hidden="true" />
          <span>Oldingi savol</span>
        </button>
        <p class="text-xs text-muted">
          Javoblaringiz faqat shu brauzerda hisoblanadi va tibbiy tashxis hisoblanmaydi.
        </p>
      </div>
    </div>

    <!-- Results screen -->
    <div v-else-if="temperament" class="mt-5 space-y-4">
      <div class="rounded-2xl border border-primary/40 bg-sage-soft/75 p-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1 text-xs font-bold text-white">
            <CheckCircle2 :size="14" aria-hidden="true" />
            Ma’rifiy natija tayyor
          </span>
          <button
            type="button"
            class="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-heading underline hover:text-primary"
            @click="store.resetQuiz()"
          >
            <RotateCcw :size="13" aria-hidden="true" />
            <span>Testni qayta topshirish</span>
          </button>
        </div>

        <h3 class="mt-3 font-display text-2xl font-bold tracking-tight text-heading">{{ temperament.name }}</h3>
        <p class="mt-1 text-xs font-medium text-muted">
          An’anaviy Ibn Sino nazariyasida bu <strong class="text-heading">{{ temperament.humor }}</strong> xilti bilan
          bog‘lanadi (tarixiy-ma’rifiy tasnif).
        </p>
        <p class="mt-3 text-sm leading-relaxed text-ink/90">{{ temperament.summary }}</p>

        <div class="mt-4 rounded-xl border border-sage/60 bg-surface p-4">
          <p class="text-xs font-bold uppercase tracking-wide text-primary">Kundalik muvozanat eslatmalari</p>
          <ul class="mt-2 space-y-2 text-sm text-ink/90">
            <li v-for="tip in temperament.lifestyleTips" :key="tip" class="flex items-start gap-2">
              <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              <span>{{ tip }}</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Matched source-backed herbs jump links -->
      <div class="rounded-2xl border border-sage bg-paper p-4">
        <p class="text-xs font-bold uppercase tracking-wide text-heading">
          Natijangizga mos manbali o‘simlik kartochkalari
        </p>
        <p class="mt-1 text-xs text-muted">
          Ichishdan oldin har bir kartochkadagi qarshi ko‘rsatma va dorilar bilan ta’sirini tekshiring:
        </p>
        <div class="mt-3 flex flex-wrap gap-2">
          <a
            v-for="herb in matchedHerbs"
            :key="herb.id"
            :href="`#herb-${herb.id}`"
            class="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-primary/45 bg-surface px-4 py-1.5 text-xs font-bold text-heading transition hover:bg-forest hover:text-white"
          >
            <span>{{ herb.name }}</span>
            <ArrowRight :size="13" aria-hidden="true" />
          </a>
        </div>
      </div>

      <!-- Direct Pulsera Doctor handoff from quiz results -->
      <div class="rounded-2xl border border-primary/30 bg-forest p-4 text-white">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div class="flex items-start gap-2.5">
            <Stethoscope :size="19" class="mt-0.5 shrink-0 text-mint" aria-hidden="true" />
            <div>
              <p class="text-sm font-bold">Aniq holatni bilish uchun shifokor bilan maslahatlashing</p>
              <p class="mt-0.5 text-xs leading-relaxed text-white/80">
                Ushbu test tashxis qo‘ymaydi. Profilaktik ko‘rik uchun
                <strong class="text-white">{{ temperament.recommendedSpecialty }}</strong> bo‘yicha shifokorlarni
                ko‘rishingiz mumkin.
              </p>
            </div>
          </div>
          <RouterLink
            :to="{
              name: 'doctor',
              query: {
                specialty: temperament.recommendedSpecialty,
                from: 'quiz',
                mizoj: temperament.name,
              },
            }"
            class="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#ECF3EE] px-4 py-2 text-xs font-bold text-[#174B3A] transition hover:bg-white"
          >
            <span>Pulsera Doctor’ga o‘tish</span>
            <ArrowRight :size="14" aria-hidden="true" />
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>
