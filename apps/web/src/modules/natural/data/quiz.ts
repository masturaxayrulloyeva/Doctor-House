import type { QuizQuestion } from '@/types/natural'

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'weather',
    category: 'Haroratga sezgirlik',
    prompt: 'Qaysi ob-havoda o‘zingizni ancha yengil va tetik his qilasiz?',
    options: [
      {
        id: 'weather-cool',
        label: 'Salqin va mo‘tadil havoda',
        hint: 'Issiq kunlarda tez charchayman yoki lohas bo‘laman',
        axis: 'thermal',
        value: 1,
      },
      {
        id: 'weather-warm',
        label: 'Iliq va quyoshli havoda',
        hint: 'Salqin havoda tez sovqotaman',
        axis: 'thermal',
        value: -1,
      },
    ],
  },
  {
    id: 'extremities',
    category: 'Qon aylanishi hissi',
    prompt: 'Odatda qo‘l va oyoqlaringizning harorati qanday bo‘ladi?',
    options: [
      {
        id: 'ext-warm',
        label: 'Ko‘pincha iliq yoki issiq',
        hint: 'Hatto salqin xonada ham kamdan-kam muzlaydi',
        axis: 'thermal',
        value: 1,
      },
      {
        id: 'ext-cold',
        label: 'Tez sovib ketadi',
        hint: 'Kechqurun yoki salqinda issiq paypoq va choy xohlayman',
        axis: 'thermal',
        value: -1,
      },
    ],
  },
  {
    id: 'drinks',
    category: 'Ichimlik odati',
    prompt: 'Kun davomida qanday ichimlik tanangizga ko‘proq yoqadi?',
    options: [
      {
        id: 'drinks-cool',
        label: 'Salqin suv, ayron yoki mo‘tadil ichimliklar',
        hint: 'Juda issiq choy meni tez terlatadi yoki bezovta qiladi',
        axis: 'thermal',
        value: 1,
      },
      {
        id: 'drinks-warm',
        label: 'Issiq choy va iliq damlamalar',
        hint: 'Sovuq ichimlikdan keyin noqulaylik sezaman',
        axis: 'thermal',
        value: -1,
      },
    ],
  },
  {
    id: 'skin',
    category: 'Teri holati',
    prompt: 'Terining va lablarning odatdagi holati qanday?',
    options: [
      {
        id: 'skin-dry',
        label: 'Quruqlikka moyil, tez tortishadi',
        hint: 'Ayniqsa shamol yoki qishda namlantiruvchi kerak bo‘ladi',
        axis: 'moisture',
        value: 1,
      },
      {
        id: 'skin-moist',
        label: 'Yumshoq, tabiiy namligini yaxshi saqlaydi',
        hint: 'Kamdan-kam quriydi yoki yoriladi',
        axis: 'moisture',
        value: -1,
      },
    ],
  },
  {
    id: 'thirst',
    category: 'Namlik balansi',
    prompt: 'Og‘iz va tomog‘ingiz qanchalik tez quriydi?',
    options: [
      {
        id: 'thirst-dry',
        label: 'Tez-tez quriydi, ko‘proq suv ichgim keladi',
        hint: 'Ertalab uyg‘onganda ham og‘iz qurishi seziladi',
        axis: 'moisture',
        value: 1,
      },
      {
        id: 'thirst-moist',
        label: 'Odatda quruqlik bezovta qilmaydi',
        hint: 'Chanqoq o‘rtacha, suvni me’yorda ichaman',
        axis: 'moisture',
        value: -1,
      },
    ],
  },
  {
    id: 'sleep',
    category: 'Uyqu va charchoq ritmi',
    prompt: 'Uyquingiz va kunlik energiyangiz ko‘proq qaysi ta’rifga yaqin?',
    options: [
      {
        id: 'sleep-light',
        label: 'Uyqum yengil, fikrlar tez-tez uyg‘otib yuboradi',
        hint: 'Tez harakatlanaman, lekin kechga borib asabiy charchoq seziladi',
        axis: 'moisture',
        value: 1,
      },
      {
        id: 'sleep-deep',
        label: 'Uyqum chuqur va uzoq, ertalab uyg‘onish og‘irroq',
        hint: 'Tinch ritmda ishlayman, kun o‘rtasida lanjlik sezilishi mumkin',
        axis: 'moisture',
        value: -1,
      },
    ],
  },
]
