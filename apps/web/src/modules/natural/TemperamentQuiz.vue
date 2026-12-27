<script setup lang="ts">
import { useNaturalStore } from '@/stores/natural'
import { storeToRefs } from 'pinia'

const store = useNaturalStore()
const { questionIndex, questionCount, finished, currentQuestion, temperament } = storeToRefs(store)
</script>

<template>
  <div>
    <h3 class="font-display text-2xl font-bold text-forest">1. Mizojingizni aniqlang</h3>
    <p class="mt-1 text-sm text-ink/60">6 ta savol. Natija ikki o‘q bo‘yicha: issiq–sovuq va quruq–nam.</p>

    <div v-if="!finished && currentQuestion" class="mt-5">
      <p class="text-xs text-ink/50">Savol {{ questionIndex + 1 }} / {{ questionCount }}</p>
      <p class="mt-1 font-bold">{{ currentQuestion.prompt }}</p>
      <div class="mt-3 grid gap-2">
        <button
          v-for="option in currentQuestion.options"
          :key="option.label"
          type="button"
          class="rounded-xl border border-sage px-4 py-3 text-left transition hover:border-moss"
          @click="store.answer(option.axis, option.value)"
        >
          {{ option.label }}
        </button>
      </div>
    </div>

    <div v-else-if="temperament" class="mt-5 rounded-2xl bg-sage p-5">
      <p class="font-display text-xl font-bold text-forest">Mizojingiz: {{ temperament.name }}</p>
      <p class="mt-1 text-sm text-ink/70">An’anaviy nazariyada bu {{ temperament.humor }} xilti bilan bog‘lanadi.</p>
      <p class="mt-2 text-sm text-ink/70">{{ temperament.advice }}</p>
      <p class="mt-3 text-xs text-ink/50">Bu soddalashtirilgan demo test. Aniq mizojni tabib belgilaydi.</p>
      <button type="button" class="mt-3 text-sm font-bold text-moss underline" @click="store.resetQuiz()">
        Testni qayta topshirish
      </button>
    </div>
  </div>
</template>
