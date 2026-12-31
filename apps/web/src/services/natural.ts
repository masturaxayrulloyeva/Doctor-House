import { wrapMockResult, type ApiResult } from '@/services/apiConfig'
import { herbs } from '@/modules/natural/data/herbs'
import type {
  BlendKind,
  EvidenceSource,
  HerbProfile,
  SourceFilterKey,
  SourceLanguage,
  SourceType,
  SourceVerificationStatus,
  TemperamentCode,
  TemperamentResult,
} from '@/types/natural'

export function temperamentFromScores(thermal: number, moisture: number): TemperamentResult {
  const hot = thermal > 0
  const dry = moisture > 0

  const code: TemperamentCode =
    hot && dry ? 'hot-dry' : hot ? 'hot-moist' : dry ? 'cold-dry' : 'cold-moist'

  if (code === 'hot-dry') {
    return {
      code,
      hot,
      dry,
      name: 'Issiq va quruq moyillik',
      humor: 'safro (sariq o‘t)',
      summary:
        'An’anaviy kuzatuvga ko‘ra tanangiz issiqlik va quruqlikka tezroq javob beradi. Maqsad — organizmni zo‘riqtirmasdan namlik va salqinlik muvozanatini saqlash.',
      lifestyleTips: [
        'Kun davomida toza suvni kichik qultumlarda muntazam iching.',
        'Juda achchiq, qovurilgan taomlar va kechki kofeinni kamaytiring.',
        'Kechqurun tinchlanish tartibi va yetarli uyquga e’tibor bering.',
      ],
      recommendedHerbIds: ['namatak', 'moychechak'],
      recommendedSpecialty: 'Oshqozon-ichak',
    }
  }

  if (code === 'hot-moist') {
    return {
      code,
      hot,
      dry,
      name: 'Issiq va nam moyillik',
      humor: 'qon (dam)',
      summary:
        'An’anaviy kuzatuvga ko‘ra haroratga sezgirlik yuqoriroq, namlik esa yetarli. Yengil ovqatlanish, muntazam yurish va me’yoriy salqinlik foydali bo‘ladi.',
      lifestyleTips: [
        'Har kuni kamida 25–30 daqiqa sokin piyoda yurishni odat qiling.',
        'Kechki og‘ir taomlarni yengilroq sabzavotli taomlarga almashtiring.',
        'Qon bosimi va umumiy profilaktik tekshiruvlarni vaqtida o‘tkazib turing.',
      ],
      recommendedHerbIds: ['namatak', 'moychechak'],
      recommendedSpecialty: 'Yurak-qon tomir',
    }
  }

  if (code === 'cold-dry') {
    return {
      code,
      hot,
      dry,
      name: 'Sovuq va quruq moyillik',
      humor: 'savdo (qora o‘t)',
      summary:
        'An’anaviy kuzatuvga ko‘ra tanangiz salqinlik va quruqlikni tezroq sezadi. Iliq ovqatlar, tinch uyqu va yumshoq iliq damlamalar odatda qulayroq tuyuladi.',
      lifestyleTips: [
        'Iliq va yengil hazm bo‘ladigan taomlarni muntazam vaqtda iste’mol qiling.',
        'Quruq havoda xonani namlantirib turing va kechki uyqu rejimini buzmaslikka intiling.',
        'Uzoq davom etuvchi charchoq yoki uyqusizlikda shifokor ko‘rigidan o‘ting.',
      ],
      recommendedHerbIds: ['moychechak', 'yalpiz'],
      recommendedSpecialty: 'Nevrologiya',
    }
  }

  return {
    code,
    hot,
    dry,
    name: 'Sovuq va nam moyillik',
    humor: 'balg‘am',
    summary:
      'An’anaviy kuzatuvga ko‘ra tanangiz salqinlikka moyil va energiya ritmi sokinroq. Iliqlik, faol harakat va yengil iliq ichimliklar muvozanatni qo‘llab-quvvatlaydi.',
    lifestyleTips: [
      'Ertalabki yengil badantarbiya va toza havoda yurishni kundalik odatga aylantiring.',
      'Juda sovuq ichimliklar va ortiqcha shirinliklarni me’yorlang.',
      'Doimiy lanjlik yoki vazn o‘zgarishida umumiy terapevt yoki endokrinologga ko‘rining.',
    ],
    recommendedHerbIds: ['yalpiz', 'moychechak', 'namatak'],
    recommendedSpecialty: 'Umumiy terapiya',
  }
}

export function thermalNet(list: readonly HerbProfile[]): number {
  return list.reduce((sum, plant) => sum + (plant.warm ? plant.thermalDegree : -plant.thermalDegree), 0)
}

export function blendKind(net: number): BlendKind {
  if (net > 0) return 'isituvchi'
  if (net < 0) return 'sovutuvchi'
  return 'muvozanatli'
}

export function blendFitsTemperament(hot: boolean, net: number): boolean {
  return (hot && net <= 0) || (!hot && net >= 0)
}

export function matchesSourceFilter(source: Pick<EvidenceSource, 'language' | 'type' | 'verificationStatus'>, filter: SourceFilterKey): boolean {
  if (filter === 'all') return true
  if (filter === 'international') {
    return (
      source.language === 'en' &&
      source.verificationStatus !== 'historical_traditional'
    )
  }
  if (filter === 'regional') {
    return source.language === 'ru' || source.verificationStatus === 'reference_portal'
  }
  if (filter === 'local_official') {
    return source.language === 'uz' && source.type === 'official_guidance'
  }
  return source.type === 'traditional_text' || source.verificationStatus === 'historical_traditional'
}

export function sourceLanguageLabel(language: SourceLanguage): string {
  if (language === 'en') return 'Inglizcha'
  if (language === 'ru') return 'Ruscha'
  return 'O‘zbekcha'
}

export function sourceTypeLabel(type: SourceType): string {
  switch (type) {
    case 'clinical_review':
      return 'Klinik sharh'
    case 'monograph':
      return 'Monografiya'
    case 'clinical_guidance':
      return 'Klinik yo‘riqnoma'
    case 'official_guidance':
      return 'Rasmiy yo‘riqnoma'
    case 'traditional_text':
      return 'Tarixiy-an’anaviy matn'
  }
}

export function sourceVerificationLabel(status: SourceVerificationStatus): string {
  switch (status) {
    case 'peer_reviewed':
      return 'Taqrizlangan ilmiy maqola'
    case 'official_authority':
      return 'Rasmiy tibbiy tashkilot'
    case 'reference_portal':
      return 'Klinik ma’lumotnoma'
    case 'historical_traditional':
      return 'Tarixiy / an’anaviy meros'
  }
}

export async function fetchHerbsCatalog(): Promise<ApiResult<HerbProfile[]>> {
  return wrapMockResult(herbs)
}
