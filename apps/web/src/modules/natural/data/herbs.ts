import type { HerbProfile } from '@/types/natural'

export const herbs: HerbProfile[] = [
  {
    id: 'moychechak',
    name: 'Moychechak',
    latinName: 'Matricaria recutita L.',
    category: 'Tinchlantiruvchi va hazmni yengillashtiruvchi',
    shortSummary:
      'Yengil asabiy zo‘riqish, kechki tinchlanish va ovqatdan keyingi noqulaylikda ko‘p o‘rganilgan an’anaviy o‘simlik.',
    thermalLabel: 'Issiq (yumshoq)',
    thermalDegree: 1,
    moistureLabel: 'Quruq (yengil)',
    moistureDegree: 1,
    warm: true,
    fitsTemperaments: ['cold-moist', 'cold-dry', 'hot-moist'],
    traditionalNote:
      'Abu Ali ibn Sino va mumtoz tabobat manbalarida moychechak 1-darajada issiq va quruq — yumshoq muvozanatlovchi o‘simlik sifatida ta’riflanadi. An’anaviy amaliyotda charchoqdan so‘ng tinchlanish, oshqozon spazmini yumshatish va tomoq-og‘iz chayish uchun ishlatilgan.',
    clinicalSummary:
      'NIH (NCCIH), JSST (WHO) monografiyasi va PubMed sharhlariga ko‘ra, moychechak gullari tarkibidagi apigenin, alfa-bisabolol va xamazulen moddalari yallig‘lanishga qarshi hamda yengil tinchlantiruvchi xususiyatga ega. Dastlabki klinik tadqiqotlar yengil xavotir va funksional hazm bezovtaligida foyda bo‘lishi mumkinligini ko‘rsatadi, biroq katta klinik dalillar hali cheklangan.',
    preparationNote:
      'Ma’rifiy eslatma: 1 choy qoshiq quruq gul ustiga qaynagan emas, biroz tinigan issiq suv (~85–90 °C) quyib 5–10 daqiqa yopiq idishda damlanadi. Birinchi marta sinayotganda kichik qultumdan boshlang.',
    contraindications: [
      'Murakkabguldoshlar (Asteraceae — shuvoq, ambroziya, xrizantema, tirnoqgul) oilasidagi o‘simliklarga allergiyasi bor kishilar.',
      'Homiladorlik va emizish davrida shifokor maslahatisiz muntazam yoki konsentrlangan holda ichish tavsiya etilmaydi.',
      'Kichik yoshdagi bolalar va chaqaloqlarga pediatr ruxsatisiz berilmasin.',
    ],
    drugInteractions: [
      'Varfarin va boshqa qon suyultiruvchi (antikoagulyant) dorilar bilan birga ichilganda qon ketish xavfini oshirishi mumkinligi haqida klinik holatlar qayd etilgan.',
      'Tinchlantiruvchi (sedativ) va uyqu dorilari ta’sirini kuchaytirishi ehtimoli bor.',
      'Jigarda parchalanadigan (CYP450 tizimi orqali) ayrim retseptli dorilar bilan ehtiyotkorlik talab etiladi.',
    ],
    redFlags: [
      'Damlamadan so‘ng lab, til yoki tomoqda qichishish, shishish, toshma yoki nafas qisishi (zudlik bilan 103 ga qo‘ng‘iroq qiling).',
      '3 kundan ortiq davom etayotgan kuchli qorin og‘rig‘i, isitma yoki qon aralash najas.',
      'Uyqusizlik va kuchli bezovtalik 2 haftadan ortiq davom etib, kundalik hayotga xalaqit bersa.',
    ],
    doctorSpecialtyHandoff: 'Oshqozon-ichak',
    sources: [
      {
        id: 'chamomile-nccih',
        title: 'Moychechak: ilmiy dalillar va xavfsizlik varaqasi',
        organization: 'AQSh Milliy Sog‘liqni saqlash institutlari (NIH / NCCIH)',
        language: 'en',
        type: 'clinical_guidance',
        url: 'https://www.nccih.nih.gov/health/chamomile',
        verificationStatus: 'official_authority',
        summary:
          'Moychechakning xavotir, uyqu va hazm bo‘yicha cheklangan klinik dalillari, allergiya va varfarin bilan o‘zaro ta’siri.',
      },
      {
        id: 'chamomile-pmc',
        title: 'Moychechak: o‘tmishdan kelajakka — klinik va farmakologik sharh (PMC2995283)',
        organization: 'PubMed Central (Srivastava va boshq., PMID: 21132119)',
        language: 'en',
        type: 'clinical_review',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2995283/',
        verificationStatus: 'peer_reviewed',
        summary:
          'Apigenin va terpenoidlarning yallig‘lanishga qarshi va tinchlantiruvchi mexanizmlari haqida ilmiy sharh.',
      },
      {
        id: 'chamomile-who',
        title: 'JSST tanlangan dorivor o‘simliklar monografiyalari (1-jild: Flos Chamomillae)',
        organization: 'Jahon sog‘liqni saqlash tashkiloti (WHO IRIS)',
        language: 'en',
        type: 'monograph',
        url: 'https://iris.who.int/handle/10665/42052',
        verificationStatus: 'official_authority',
        summary:
          'Sifat standartlari, ichki va tashqi qo‘llash chegaralari hamda Asteraceae allergiya qarshi ko‘rsatmalari.',
      },
      {
        id: 'chamomile-vidal',
        title: 'Romashka gullari (Chamomillae flores) farmakopeya ma’lumotnomasi',
        organization: 'Vidal klinik dori ma’lumotnomasi (mintaqaviy portal)',
        language: 'ru',
        type: 'monograph',
        url: 'https://www.vidal.ru/',
        verificationStatus: 'reference_portal',
        summary:
          'Mintaqaviy klinik amaliyotda dorixona xomashyosi uchun ko‘rsatmalar va ehtiyot choralari.',
      },
      {
        id: 'chamomile-ssv',
        title: 'Rasmiy tibbiy yo‘riqnomalar va 1003 ishonch telefoni',
        organization: 'O‘zbekiston Respublikasi Sog‘liqni saqlash vazirligi (SSV)',
        language: 'uz',
        type: 'official_guidance',
        url: 'https://gov.uz/ssv',
        verificationStatus: 'official_authority',
        summary:
          'O‘zbekiston bo‘ylab rasmiy tibbiy murojaat va dori vositalaridan xavfsiz foydalanish bo‘yicha rasmiy portal.',
      },
    ],
  },
  {
    id: 'yalpiz',
    name: 'Yalpiz',
    latinName: 'Mentha × piperita L.',
    category: 'Hazm va spazmni yumshatuvchi',
    shortSummary:
      'Qorin dam bo‘lishi va hazm spazmlarida keng o‘rganilgan, ammo reflyuks (jig‘ildon qaynashi)da ehtiyotkorlik talab qiluvchi o‘simlik.',
    thermalLabel: 'Issiq',
    thermalDegree: 2,
    moistureLabel: 'Quruq',
    moistureDegree: 2,
    warm: true,
    fitsTemperaments: ['cold-moist', 'cold-dry'],
    traditionalNote:
      'An’anaviy tibbiyot va Ibn Sino merosida yalpiz 2-darajada issiq va quruq o‘simlik deb tasniflanadi. Sovuq va nam mizojli hazm sustligida, ko‘ngil aynishida hamda taomdan keyingi og‘irlik hissini kamaytirishda an’anaviy ravishda qo‘llanilgan.',
    clinicalSummary:
      'NIH (NCCIH), JSST (WHO 2-jild) va Alimentary Pharmacology & Therapeutics (PMC5814329) sharhlariga ko‘ra, yalpiz tarkibidagi mentol ichak silliq mushaklarini bo‘shashtiradi. Ichakda eruvchi kapsuladagi yalpiz moyi kattalarda ta’sirchan ichak sindromi (IBS) og‘riqlarini kamaytirishda klinik samaradorlik ko‘rsatgan; oddiy yalpiz choyi esa yumshoqroq bo‘lib, reflyuks borlarda jig‘ildon qaynashini kuchaytirishi mumkin.',
    preparationNote:
      'Ma’rifiy eslatma: 1 choy qoshiq quruq bargni 1 stakan issiq suvda 5–7 daqiqa damlab ichiladi. Agar sizda tez-tez jig‘ildon qaynashi bo‘lsa, yalpiz o‘rniga shifokor bilan maslahatlashing.',
    contraindications: [
      'Gastroezofageal reflyuks kasalligi (GERD) yoki tez-tez jig‘ildon qaynashi — qizilo‘ngach klapanini bo‘shashtirib, kislota qaytishini kuchaytirishi mumkin.',
      'O‘t yo‘llari berkilishi, o‘t pufagi toshi yoki yallig‘lanishi (xoletsistit) va og‘ir jigar kasalliklari.',
      'Chaqaloqlar va yosh bolalar yuz-burun sohasiga yalpiz efir moyini surtish qat’iyan taqiqlanadi (nafas to‘xtashi va laringospazm xavfi).',
    ],
    drugInteractions: [
      'Oshqozon kislotasini kamaytiruvchi dorilar (antatsidlar, omeprazol kabi PPI) ichakda eruvchi yalpiz kapsulalarining erta erishiga va kuchli jig‘ildon qaynashiga sabab bo‘lishi mumkin.',
      'Jigar fermentlari (CYP450) orqali parchalanadigan ayrim retseptli dorilar (masalan, siklosporin) ta’sirini o‘zgartirishi ehtimoli bor.',
    ],
    redFlags: [
      'Ko‘krak qafasida bosuvchi yoki kuydiruvchi og‘riq — yurak xurujini oshqozon og‘rig‘i bilan adashtirib bo‘lmaydi, darhol 103 chaqiring.',
      'O‘ng qovurg‘a ostida keskin sanchiq og‘riq, ko‘z oqining sarg‘ayishi yoki tana harorati ko‘tarilishi.',
      'To‘xtovsiz qayt qilish, qora rangli najas yoki sababsiz tez ozish.',
    ],
    doctorSpecialtyHandoff: 'Oshqozon-ichak',
    sources: [
      {
        id: 'peppermint-nccih',
        title: 'Yalpiz moyi: foydasi, nojo‘ya ta’sirlari va xavfsizlik',
        organization: 'AQSh Milliy Sog‘liqni saqlash institutlari (NIH / NCCIH)',
        language: 'en',
        type: 'clinical_guidance',
        url: 'https://www.nccih.nih.gov/health/peppermint-oil',
        verificationStatus: 'official_authority',
        summary:
          'IBS bo‘yicha klinik dalillar, jig‘ildon qaynashi (GERD) xavfi va retseptli dorilar bilan ehtiyotkorlik.',
      },
      {
        id: 'peppermint-pmc',
        title: 'Yalpiz moyining fiziologik ta’siri va xavfsizligi (PMC5814329)',
        organization: 'PubMed Central (Chumpitazi va boshq., PMID: 29372567)',
        language: 'en',
        type: 'clinical_review',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5814329/',
        verificationStatus: 'peer_reviewed',
        summary:
          'Mentolning ichak silliq mushaklariga kalsiy kanallari orqali ta’siri va xavfsizlik profili.',
      },
      {
        id: 'peppermint-who',
        title: 'JSST tanlangan dorivor o‘simliklar monografiyalari (2-jild: Mentha piperita)',
        organization: 'Jahon sog‘liqni saqlash tashkiloti (WHO IRIS)',
        language: 'en',
        type: 'monograph',
        url: 'https://iris.who.int/handle/10665/42052',
        verificationStatus: 'official_authority',
        summary:
          'O‘t yo‘llari muammolari va yosh bolalarda mentol xavfi bo‘yicha xalqaro qarshi ko‘rsatmalar.',
      },
      {
        id: 'peppermint-vidal',
        title: 'Qalampir yalpiz barglari (Menthae piperitae folia) ma’lumotnomasi',
        organization: 'Vidal klinik dori ma’lumotnomasi (mintaqaviy portal)',
        language: 'ru',
        type: 'monograph',
        url: 'https://www.vidal.ru/',
        verificationStatus: 'reference_portal',
        summary:
          'Mintaqaviy farmakopeya bo‘yicha spazmolitik va o‘t haydovchi xususiyatlar hamda cheklovlar.',
      },
      {
        id: 'peppermint-traditional',
        title: 'An’anaviy tibbiyotda yalpiz darajasi va ehtiyot choralari (PDF)',
        organization: 'An’anaviy tibbiyot tadqiqot arxivi (Ibn Sino maktabi an’anasi)',
        language: 'en',
        type: 'traditional_text',
        url: 'https://traditional.sbmu.ac.ir/uploads/251/2025/May/01/Peppermint.pdf',
        verificationStatus: 'historical_traditional',
        summary:
          'An’anaviy 2-darajali issiq-quruq sifat tasnifi (tarixiy-ma’rifiy manba, zamonaviy klinik tashxis emas).',
      },
    ],
  },
  {
    id: 'namatak',
    name: 'Na’matak',
    latinName: 'Rosa canina L.',
    category: 'Antioksidant va mavsumiy quvvatlovchi',
    shortSummary:
      'Tabiiy C vitamini va polifenollarga boy meva; mavsumiy holsizlikda mashhur, lekin buyrak toshi va oshqozon kislotasida me’yor muhim.',
    thermalLabel: 'Sovuq (mo‘tadil)',
    thermalDegree: 1,
    moistureLabel: 'Quruq',
    moistureDegree: 1,
    warm: false,
    fitsTemperaments: ['hot-moist', 'hot-dry', 'cold-moist'],
    traditionalNote:
      'O‘zbek xalq tabobati va an’anaviy yozuvlarda na’matak mevasi yengil sovutuvchi va tetiklantiruvchi ne’mat sifatida qaralgan. Ayniqsa issiq mizojli kishilarda yoki kuz-qish mavsumida umumiy bardamlikni saqlash uchun damlab ichilgan.',
    clinicalSummary:
      'PubMed tizimli sharhlari (PMC5485961, PMID: 18384191) na’matak tarkibida askorbin kislotasi (C vitamini), karotinoidlar va yallig‘lanishga qarshi galaktolipidlar (GOPO) borligini tasdiqlaydi. Standartlashtirilgan na’matak kukuni osteoartritda bo‘g‘im og‘rig‘ini kamaytirish bo‘yicha o‘rtacha klinik dalillarga ega. Muhim eslatma: uzoq qaynatish va saqlash C vitaminini kamaytiradi.',
    preparationNote:
      'Ma’rifiy eslatma: mevalarni qaynatib yubormasdan, termosda ~80 °C issiq suvda bir necha soat damlash C vitaminini yaxshiroq saqlaydi. Nordon damlamadan so‘ng tish emalini asrash uchun og‘izni oddiy suv bilan chaying.',
    contraindications: [
      'Buyrakda oksalat toshlari paydo bo‘lishiga moyil shaxslar (ortiqcha C vitamini oksalat ajralishini oshirishi mumkin).',
      'Organizmda temir ortiqchaligi (gemoxromatoz) bor bemorlar.',
      'Oshqozon yarasi yoki yuqori kislotali gastritning zo‘raygan davri — meva kislotalari shilliq qavatni ta’sirlantirishi mumkin.',
    ],
    drugInteractions: [
      'Alyuminiy saqlovchi antatsidlar bilan birga ichilganda alyuminiyning organizmga so‘rilishini oshirishi mumkin.',
      'Yuqori dozadagi C vitamini varfarin (qon suyultiruvchi) va estrogen preparatlari ta’siriga xalaqit berishi ehtimoli bor.',
      'Temir preparatlari so‘rilishini kuchaytiradi — dozani shifokor bilan muvofiqlashtirish lozim.',
    ],
    redFlags: [
      '38.5 °C dan yuqori isitma 2–3 kundan ortiq tushmasa yoki kuchli hansirash paydo bo‘lsa.',
      'Bo‘g‘imlarda keskin shish, qizarish, issiqlik va harakat cheklanishi.',
      'Belda o‘tkir sanchiq og‘riq yoki siydikda qon aralashmasi sezilsa.',
    ],
    doctorSpecialtyHandoff: 'Umumiy terapiya',
    sources: [
      {
        id: 'rosehip-pmc',
        title: 'Na’matak (Rosa turlari) ning terapevtik qo‘llanilishi sharhi (PMC5485961)',
        organization: 'PubMed Central (Mármol va boshq., PMID: 28587101)',
        language: 'en',
        type: 'clinical_review',
        url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5485961/',
        verificationStatus: 'peer_reviewed',
        summary:
          'Askorbin kislotasi, polifenollar va antioksidant faollik hamda xavfsizlik chegaralari tahlili.',
      },
      {
        id: 'rosehip-pubmed',
        title: 'Rosa canina ta’siri va samaradorligi bo‘yicha tizimli sharh (PMID: 18384191)',
        organization: 'PubMed / Phytotherapy Research (Chrubasik va boshq.)',
        language: 'en',
        type: 'clinical_review',
        url: 'https://pubmed.ncbi.nlm.nih.gov/18384191/',
        verificationStatus: 'peer_reviewed',
        summary:
          'Osteoartrit va yallig‘lanishda standartlashtirilgan na’matak kukuni bo‘yicha klinik sinovlar sharhi.',
      },
      {
        id: 'rosehip-medline',
        title: 'O‘simliklar va qo‘shimchalar bo‘yicha klinik ma’lumotnomalar indeksi',
        organization: 'AQSh Milliy Tibbiyot Kutubxonasi (MedlinePlus)',
        language: 'en',
        type: 'clinical_guidance',
        url: 'https://medlineplus.gov/druginfo/herb_All.html',
        verificationStatus: 'official_authority',
        summary:
          'Tabiiy qo‘shimchalar xavfsizligi, dorilar bilan o‘zaro ta’siri va C vitamini ehtiyot choralari.',
      },
      {
        id: 'rosehip-vidal',
        title: 'Na’matak mevalari (Rosae fructus) farmakopeya ma’lumotnomasi',
        organization: 'Vidal klinik dori ma’lumotnomasi (mintaqaviy portal)',
        language: 'ru',
        type: 'monograph',
        url: 'https://www.vidal.ru/',
        verificationStatus: 'reference_portal',
        summary:
          'Mintaqaviy tibbiy amaliyotda polivitamin xomashyo sifatida qo‘llash va oshqozon-buyrak ehtiyot choralari.',
      },
      {
        id: 'rosehip-ssv',
        title: 'Profilaktika va sog‘lom turmush tarzi bo‘yicha rasmiy portal',
        organization: 'O‘zbekiston Respublikasi Sog‘liqni saqlash vazirligi (SSV)',
        language: 'uz',
        type: 'official_guidance',
        url: 'https://gov.uz/ssv',
        verificationStatus: 'official_authority',
        summary:
          'O‘zbekistonda profilaktik ko‘riklar va mutaxassisga vaqtida murojaat qilish bo‘yicha rasmiy ma’lumotlar.',
      },
    ],
  },
]
