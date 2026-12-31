export type QualityAxis = 'thermal' | 'moisture'

export type SourceLanguage = 'en' | 'ru' | 'uz'

export type SourceType =
  | 'clinical_review'
  | 'monograph'
  | 'clinical_guidance'
  | 'official_guidance'
  | 'traditional_text'

export type SourceVerificationStatus =
  | 'peer_reviewed'
  | 'official_authority'
  | 'reference_portal'
  | 'historical_traditional'

export type SourceFilterKey =
  | 'all'
  | 'international'
  | 'regional'
  | 'local_official'
  | 'traditional'

export interface EvidenceSource {
  id: string
  title: string
  organization: string
  language: SourceLanguage
  type: SourceType
  url: string
  verificationStatus: SourceVerificationStatus
  summary: string
}

export interface QuizOption {
  id: string
  label: string
  hint: string
  axis: QualityAxis
  value: number
}

export interface QuizQuestion {
  id: string
  category: string
  prompt: string
  options: QuizOption[]
}

export interface QuizAnswer {
  questionId: string
  optionId: string
  axis: QualityAxis
  value: number
}

export type TemperamentCode = 'hot-dry' | 'hot-moist' | 'cold-dry' | 'cold-moist'

export interface TemperamentResult {
  code: TemperamentCode
  hot: boolean
  dry: boolean
  name: string
  humor: string
  summary: string
  lifestyleTips: string[]
  recommendedHerbIds: string[]
  recommendedSpecialty: string
}

export type BlendKind = 'isituvchi' | 'sovutuvchi' | 'muvozanatli'

export interface HerbProfile {
  id: string
  name: string
  latinName: string
  category: string
  shortSummary: string
  thermalLabel: string
  thermalDegree: number
  moistureLabel: string
  moistureDegree: number
  warm: boolean
  fitsTemperaments: TemperamentCode[]
  traditionalNote: string
  clinicalSummary: string
  preparationNote: string
  contraindications: string[]
  drugInteractions: string[]
  redFlags: string[]
  doctorSpecialtyHandoff: string
  sources: EvidenceSource[]
}

export type Plant = HerbProfile

export interface SourceNote {
  title: string
  detail: string
  url: string
  organization: string
  language: SourceLanguage
  type: SourceType
  verificationStatus: SourceVerificationStatus
}

export interface CareScenario {
  id: string
  title: string
  subtitle: string
  selfCareSafe: string[]
  seeDoctorNow: string[]
  recommendedSpecialty: string
  relatedHerbIds: string[]
}
