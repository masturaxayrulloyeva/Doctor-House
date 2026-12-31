import { herbs } from '@/modules/natural/data/herbs'
import { quizQuestions } from '@/modules/natural/data/quiz'
import {
  blendFitsTemperament,
  blendKind,
  matchesSourceFilter,
  temperamentFromScores,
  thermalNet,
} from '@/services/natural'
import type { QualityAxis, QuizAnswer, SourceFilterKey } from '@/types/natural'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

const FAVORITES_STORAGE_KEY = 'pulsera_favorite_herbs_v1'

function loadSavedFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string')
  } catch {
    return []
  }
}

function persistFavorites(ids: string[]) {
  try {
    window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // Storage may be unavailable in restricted browser contexts.
  }
}

export const useNaturalStore = defineStore('natural', () => {
  const questionIndex = ref(0)
  const answers = ref<QuizAnswer[]>([])
  const finished = ref(false)
  const selectedIds = ref<string[]>([])
  const favoriteHerbIds = ref<string[]>(loadSavedFavorites())
  const sourceFilter = ref<SourceFilterKey>('all')

  const questionCount = computed(() => quizQuestions.length)
  const currentQuestion = computed(() => quizQuestions[questionIndex.value] ?? null)

  const progressPercent = computed(() => {
    if (finished.value) return 100
    return Math.round((answers.value.length / questionCount.value) * 100)
  })

  const thermalScore = computed(() =>
    answers.value.reduce((sum, item) => (item.axis === 'thermal' ? sum + item.value : sum), 0),
  )

  const moistureScore = computed(() =>
    answers.value.reduce((sum, item) => (item.axis === 'moisture' ? sum + item.value : sum), 0),
  )

  const temperament = computed(() =>
    finished.value ? temperamentFromScores(thermalScore.value, moistureScore.value) : null,
  )

  const selectedPlants = computed(() => herbs.filter((plant) => selectedIds.value.includes(plant.id)))
  const net = computed(() => thermalNet(selectedPlants.value))
  const kind = computed(() => blendKind(net.value))

  const fitsTemperament = computed(() => {
    if (!temperament.value) return null
    return blendFitsTemperament(temperament.value.hot, net.value)
  })

  const filteredHerbs = computed(() => {
    if (sourceFilter.value === 'all') return herbs
    return herbs.filter((herb) => herb.sources.some((src) => matchesSourceFilter(src, sourceFilter.value)))
  })

  const currentAnswerForStep = computed(() => {
    const question = currentQuestion.value
    if (!question) return null
    return answers.value.find((item) => item.questionId === question.id) ?? null
  })

  function answer(axis: QualityAxis, value: number, optionId = '') {
    if (finished.value) return
    const question = currentQuestion.value
    if (!question) return

    const resolvedOptionId =
      optionId || question.options.find((opt) => opt.axis === axis && opt.value === value)?.id || ''

    const existingIdx = answers.value.findIndex((item) => item.questionId === question.id)
    const entry: QuizAnswer = {
      questionId: question.id,
      optionId: resolvedOptionId,
      axis,
      value,
    }

    if (existingIdx >= 0) {
      const next = [...answers.value]
      next[existingIdx] = entry
      answers.value = next
    } else {
      answers.value = [...answers.value, entry]
    }

    if (questionIndex.value >= questionCount.value - 1) {
      finished.value = true
      return
    }
    questionIndex.value += 1
  }

  function previousQuestion() {
    if (finished.value) {
      finished.value = false
      questionIndex.value = questionCount.value - 1
      return
    }
    if (questionIndex.value > 0) {
      questionIndex.value -= 1
    }
  }

  function resetQuiz() {
    questionIndex.value = 0
    answers.value = []
    finished.value = false
  }

  function togglePlant(id: string) {
    if (selectedIds.value.includes(id)) {
      selectedIds.value = selectedIds.value.filter((item) => item !== id)
      return
    }
    selectedIds.value = [...selectedIds.value, id]
  }

  function isSelected(id: string) {
    return selectedIds.value.includes(id)
  }

  function toggleFavoriteHerb(id: string) {
    if (favoriteHerbIds.value.includes(id)) {
      favoriteHerbIds.value = favoriteHerbIds.value.filter((item) => item !== id)
    } else {
      favoriteHerbIds.value = [...favoriteHerbIds.value, id]
    }
    persistFavorites(favoriteHerbIds.value)
  }

  function isFavoriteHerb(id: string) {
    return favoriteHerbIds.value.includes(id)
  }

  function setSourceFilter(next: SourceFilterKey) {
    sourceFilter.value = next
  }

  return {
    questionIndex,
    questionCount,
    answers,
    progressPercent,
    currentAnswerForStep,
    finished,
    currentQuestion,
    temperament,
    selectedPlants,
    kind,
    fitsTemperament,
    sourceFilter,
    filteredHerbs,
    favoriteHerbIds,
    answer,
    previousQuestion,
    resetQuiz,
    togglePlant,
    isSelected,
    toggleFavoriteHerb,
    isFavoriteHerb,
    setSourceFilter,
  }
})
