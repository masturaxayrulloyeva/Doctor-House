export type QualityAxis = 'thermal' | 'moisture'

export interface QuizOption {
  label: string
  axis: QualityAxis
  value: number
}

export interface QuizQuestion {
  prompt: string
  options: QuizOption[]
}

export interface TemperamentResult {
  hot: boolean
  dry: boolean
  name: string
  humor: string
  advice: string
}

export type BlendKind = 'isituvchi' | 'sovutuvchi' | 'muvozanatli'

export interface Plant {
  id: string
  name: string
  thermalLabel: string
  thermalDegree: number
  moistureLabel: string
  moistureDegree: number
  note: string
  warning: string
  sourceUrl: string
  warm: boolean
}

export interface SourceNote {
  title: string
  detail: string
  url: string
}
