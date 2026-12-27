import { plants, quizQuestions } from '@/modules/natural/data'
import { blendFitsTemperament, blendKind, temperamentFromScores, thermalNet } from '@/services/natural'
import type { QualityAxis } from '@/types/natural'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

export const useNaturalStore = defineStore('natural', () => {
  const questionIndex = ref(0)
  const thermalScore = ref(0)
  const moistureScore = ref(0)
  const finished = ref(false)
  const selectedIds = ref<string[]>([])

  const questionCount = quizQuestions.length
  const currentQuestion = computed(() => quizQuestions[questionIndex.value] ?? null)
  const temperament = computed(() =>
    finished.value ? temperamentFromScores(thermalScore.value, moistureScore.value) : null,
  )
  const selectedPlants = computed(() => plants.filter((plant) => selectedIds.value.includes(plant.id)))
  const net = computed(() => thermalNet(selectedPlants.value))
  const kind = computed(() => blendKind(net.value))
  const fitsTemperament = computed(() => {
    if (!temperament.value) return null
    return blendFitsTemperament(temperament.value.hot, net.value)
  })

  function answer(axis: QualityAxis, value: number) {
    if (finished.value) return
    if (axis === 'thermal') thermalScore.value += value
    else moistureScore.value += value

    if (questionIndex.value >= questionCount - 1) {
      finished.value = true
      return
    }
    questionIndex.value += 1
  }

  function resetQuiz() {
    questionIndex.value = 0
    thermalScore.value = 0
    moistureScore.value = 0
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

  return {
    questionIndex,
    questionCount,
    finished,
    currentQuestion,
    temperament,
    selectedPlants,
    kind,
    fitsTemperament,
    answer,
    resetQuiz,
    togglePlant,
    isSelected,
  }
})
