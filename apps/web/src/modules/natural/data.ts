import type { Plant, QuizQuestion, SourceNote } from '@/types/natural'

export const quizQuestions: QuizQuestion[] = [
  {
    prompt: 'Qaysi ob-havoda o‘zingizni yaxshi his qilasiz?',
    options: [
      { label: 'Salqin, sovuq', axis: 'thermal', value: 1 },
      { label: 'Iliq, issiq', axis: 'thermal', value: -1 },
    ],
  },
  {
    prompt: 'Qo‘l-oyoqlaringiz odatda qanday?',
    options: [
      { label: 'Doim issiq', axis: 'thermal', value: 1 },
      { label: 'Tez muzlaydi', axis: 'thermal', value: -1 },
    ],
  },
  {
    prompt: 'Qaysi ichimlikni afzal ko‘rasiz?',
    options: [
      { label: 'Sovuq suv, ayron', axis: 'thermal', value: 1 },
      { label: 'Issiq choy', axis: 'thermal', value: -1 },
    ],
  },
  {
    prompt: 'Terining holati qanday?',
    options: [
      { label: 'Quruq, tez qotadi', axis: 'moisture', value: 1 },
      { label: 'Yumshoq, nam', axis: 'moisture', value: -1 },
    ],
  },
  {
    prompt: 'Og‘iz va tomog‘ingiz tez qurib qoladimi?',
    options: [
      { label: 'Ha, tez quriydi', axis: 'moisture', value: 1 },
      { label: 'Yo‘q, odatda nam', axis: 'moisture', value: -1 },
    ],
  },
  {
    prompt: 'Tana tuzilishingiz?',
    options: [
      { label: 'Ozg‘in, quruq', axis: 'moisture', value: 1 },
      { label: 'To‘laroq, yumshoq', axis: 'moisture', value: -1 },
    ],
  },
]

export const plants: Plant[] = [
  {
    id: 'zanjabil',
    name: 'Zanjabil',
    thermalLabel: 'Issiq',
    thermalDegree: 3,
    moistureLabel: 'Quruq',
    moistureDegree: 1,
    note: 'Yangisi: issiq 3-darajada, quruq 1-darajada.',
    warning:
      'Quruq kukunidan 6 g dan ortig‘ini och qoringa ichmang. O‘t toshi va qon ketish kasalligida ehtiyot bo‘ling. Homiladorlikda ko‘p ishlatmang.',
    sourceUrl: 'https://traditional.sbmu.ac.ir/uploads/251/2025/May/01/Ginger.pdf',
    warm: true,
  },
  {
    id: 'yalpiz',
    name: 'Yalpiz',
    thermalLabel: 'Issiq',
    thermalDegree: 2,
    moistureLabel: 'Quruq',
    moistureDegree: 2,
    note: '2-darajada issiq va quruq, ozgina qo‘shimcha namlik bilan.',
    warning: 'O‘t toshi borlarda o‘t haydovchi ta’siri sabab og‘riq chaqirishi mumkin.',
    sourceUrl: 'https://traditional.sbmu.ac.ir/uploads/251/2025/May/01/Peppermint.pdf',
    warm: true,
  },
  {
    id: 'kashnich',
    name: 'Kashnich urug‘i',
    thermalLabel: 'Sovuq',
    thermalDegree: 2,
    moistureLabel: 'Quruq',
    moistureDegree: 2,
    note: 'Sovuq: 1-daraja oxiridan 2-darajagacha. Quruq: 2-darajada.',
    warning: 'Sovutuvchi ta’siri kuchli, ko‘p miqdorda ichmang.',
    sourceUrl: 'https://brieflands.com/articles/jjnpp-18330',
    warm: false,
  },
]

export const sourceNotes: SourceNote[] = [
  {
    title: 'Mizoj nazariyasi',
    detail: 'To‘rt sifat, to‘rt xilt va to‘qqiz mizoj turi.',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5279969',
  },
  {
    title: 'Zanjabil',
    detail: 'Daraja va ehtiyot choralari.',
    url: 'https://traditional.sbmu.ac.ir/uploads/251/2025/May/01/Ginger.pdf',
  },
  {
    title: 'Yalpiz',
    detail: 'Daraja va ehtiyot choralari.',
    url: 'https://traditional.sbmu.ac.ir/uploads/251/2025/May/01/Peppermint.pdf',
  },
  {
    title: 'Kashnich',
    detail: '«Tib qonunlari» ikkinchi kitobidagi oddiy dorilar.',
    url: 'https://brieflands.com/articles/jjnpp-18330',
  },
  {
    title: 'Sirkangabin',
    detail: 'Sirka, asal va suvdan tayyorlanishi.',
    url: 'https://opus.bibliothek.uni-augsburg.de/opus4/files/130101/130101.pdf',
  },
  {
    title: 'Asar haqida',
    detail: '«Tib qonunlari», 1025-yil.',
    url: 'https://en.wikipedia.org/wiki/The_Canon_of_Medicine',
  },
]
