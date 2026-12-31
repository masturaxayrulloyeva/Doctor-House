<script setup lang="ts">
import DemoBanner from '@/components/DemoBanner.vue'
import WhenDoctorGuide from '@/components/WhenDoctorGuide.vue'
import { herbs } from '@/modules/natural/data/herbs'
import { ArrowRight, BookOpenCheck, Leaf, ShieldCheck, Sparkles, Stethoscope } from '@lucide/vue'
import { RouterLink } from 'vue-router'
</script>

<template>
  <div>
    <!-- Warm, calm psychology-first Hero -->
    <section class="relative overflow-hidden bg-forest text-white">
      <div
        class="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        class="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-mint/15 blur-3xl"
        aria-hidden="true"
      />

      <div class="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-5 sm:pb-24 sm:pt-20">
        <p
          class="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#E7F0E9] sm:text-sm"
        >
          <ShieldCheck :size="15" class="shrink-0 text-mint" aria-hidden="true" />
          <span>O‘zbekistonda erta parvarish va ishonchli tibbiy yo‘l-yo‘riq</span>
        </p>

        <h1
          class="mt-6 max-w-3xl break-words font-display text-[1.75rem] font-bold leading-[1.18] tracking-tight sm:text-5xl md:text-[3.1rem]"
        >
          Tabletka va kechikkan tashriflardan oldin — o‘zingizni vaqtida asrang
        </h1>

        <p class="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
          Keraksiz dori ichish ham, shifokorga kechikib borish ham sog‘liqqa zarar. Pulsera sizga tanangizdagi ilk
          o‘zgarishlarni tinch va tushunarli anglash, manbasi ko‘rsatilgan tabiiy parvarish chegarasini bilish va zarur
          paytda shifokorga vaqtida murojaat qilishda yordam beradi.
        </p>

        <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <RouterLink
            to="/natural#mizoj-testi"
            class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#ECF3EE] px-6 py-3 text-sm font-bold text-[#174B3A] shadow-soft transition hover:bg-white sm:text-base"
          >
            <Sparkles :size="18" aria-hidden="true" />
            <span>Mizoj testini boshlash</span>
            <ArrowRight :size="17" aria-hidden="true" />
          </RouterLink>

          <a
            href="#qachon-shifokor"
            class="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20 sm:text-base"
          >
            <Stethoscope :size="18" aria-hidden="true" />
            <span>Qachon o‘zim, qachon shifokor?</span>
          </a>
        </div>

        <div class="mt-10 grid gap-3 border-t border-white/15 pt-7 sm:grid-cols-3">
          <div class="rounded-2xl bg-white/5 p-4">
            <p class="text-xs font-bold uppercase tracking-wide text-mint">Tibbiy ehtiyotkorlik</p>
            <p class="mt-1 text-sm leading-relaxed text-white/85">
              Har bir o‘simlikda qarshi ko‘rsatma, dorilar bilan ta’siri va qizil chiziq belgilari alohida ko‘rsatiladi.
            </p>
          </div>
          <div class="rounded-2xl bg-white/5 p-4">
            <p class="text-xs font-bold uppercase tracking-wide text-mint">Aniq manbalar</p>
            <p class="mt-1 text-sm leading-relaxed text-white/85">
              Abu Ali ibn Sino merosi bilan NIH, JSST va PubMed ilmiy dalillari bir-biridan ajratib beriladi.
            </p>
          </div>
          <div class="rounded-2xl bg-white/5 p-4">
            <p class="text-xs font-bold uppercase tracking-wide text-mint">Vaqtida shifokorga</p>
            <p class="mt-1 text-sm leading-relaxed text-white/85">
              Ma’rifiy natijadan so‘ng tegishli yo‘nalishdagi shifokorlar ro‘yxatiga bir bosishda o‘tish imkoniyati.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- When self-care vs when doctor -->
    <div class="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
      <WhenDoctorGuide />
    </div>

    <!-- Two coherent modules of one platform -->
    <section class="mx-auto max-w-6xl px-4 pb-12 sm:px-5 sm:pb-16">
      <div class="max-w-2xl">
        <p class="text-xs font-bold uppercase tracking-wider text-primary">Bitta platforma, ikki tayanch</p>
        <h2 class="mt-2 font-display text-2xl font-bold tracking-tight text-heading sm:text-4xl">
          Tabiiy parvarish va zamonaviy shifokor ko‘rigi bir-birini to‘ldiradi
        </h2>
      </div>

      <div class="mt-8 grid gap-5 md:grid-cols-2">
        <RouterLink
          to="/natural"
          class="group flex flex-col justify-between rounded-3xl border border-primary/30 bg-forest p-6 text-white shadow-soft transition hover:bg-primary sm:p-8"
        >
          <div>
            <div class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-[#E7F0E9]">
              <Leaf :size="22" aria-hidden="true" />
            </div>
            <p class="mt-4 text-xs font-bold uppercase tracking-wide text-mint">Pulsera Natural</p>
            <h3 class="mt-1 font-display text-2xl font-bold tracking-tight">Mizoj testi va manbali o‘simliklar</h3>
            <ul class="mt-4 space-y-2 text-sm leading-relaxed text-white/85">
              <li>• 6 savolli ma’rifiy mizoj kuzatuvi (tashxis emas)</li>
              <li>• Moychechak, yalpiz va na’matak bo‘yicha dalilli kartochkalar</li>
              <li>• Xalqaro, mintaqaviy va O‘zbekiston SSV manba filtrlari</li>
            </ul>
          </div>
          <span class="mt-6 inline-flex items-center gap-2 text-sm font-bold text-white group-hover:underline">
            Natural bo‘limiga o‘tish
            <ArrowRight :size="16" aria-hidden="true" />
          </span>
        </RouterLink>

        <RouterLink
          to="/doctor"
          class="group flex flex-col justify-between rounded-3xl border border-sage bg-surface p-6 shadow-card transition hover:border-primary sm:p-8"
        >
          <div>
            <div class="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-sage-soft text-heading">
              <Stethoscope :size="22" class="text-primary" aria-hidden="true" />
            </div>
            <p class="mt-4 text-xs font-bold uppercase tracking-wide text-primary">Pulsera Doctor</p>
            <h3 class="mt-1 font-display text-2xl font-bold tracking-tight text-heading">
              Mutaxassislarni topish va murojaat
            </h3>
            <ul class="mt-4 space-y-2 text-sm leading-relaxed text-ink/85">
              <li>• Hudud, yo‘nalish va kalit so‘z bo‘yicha tezkor qidiruv</li>
              <li>• Shaffof tekshiruv holati — uydirma «tekshirilgan» belgisi yo‘q</li>
              <li>• Natural natijasidan tegishli mutaxassisga to‘g‘ridan-to‘g‘ri o‘tish</li>
            </ul>
          </div>
          <span class="mt-6 inline-flex items-center gap-2 text-sm font-bold text-heading group-hover:text-primary">
            Shifokorlar katalogini ko‘rish
            <ArrowRight :size="16" aria-hidden="true" />
          </span>
        </RouterLink>
      </div>
    </section>

    <!-- Preview of 3 verified-source herbs -->
    <section class="border-t border-sage/70 bg-surface">
      <div class="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-16">
        <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div class="max-w-2xl">
            <p class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <BookOpenCheck :size="15" aria-hidden="true" />
              Ilk dalilli to‘plam
            </p>
            <h2 class="mt-1.5 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              Manbasi ko‘rsatilgan 3 ta asosiy o‘simlik
            </h2>
          </div>
          <RouterLink
            to="/natural#osimliklar"
            class="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-primary hover:underline"
          >
            <span>Batafsil va manba filtrlari</span>
            <ArrowRight :size="16" aria-hidden="true" />
          </RouterLink>
        </div>

        <div class="mt-6 grid gap-4 md:grid-cols-3">
          <article
            v-for="herb in herbs"
            :key="herb.id"
            class="flex flex-col justify-between rounded-2xl border border-sage/85 bg-paper p-5"
          >
            <div>
              <div class="flex items-start justify-between gap-2">
                <div>
                  <h3 class="font-display text-xl font-bold tracking-tight text-heading">{{ herb.name }}</h3>
                  <p class="text-xs italic text-muted">{{ herb.latinName }}</p>
                </div>
                <span class="shrink-0 rounded-full bg-sage-soft px-2.5 py-1 text-[11px] font-semibold text-heading">
                  {{ herb.sources.length }} manba
                </span>
              </div>
              <p class="mt-3 text-sm leading-relaxed text-ink/85">{{ herb.shortSummary }}</p>
            </div>

            <div class="mt-4 border-t border-sage/65 pt-3">
              <p class="text-xs font-semibold text-amber">
                Asosiy ehtiyot: {{ herb.contraindications[0] }}
              </p>
              <RouterLink
                :to="`/natural#herb-${herb.id}`"
                class="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-heading hover:text-primary"
              >
                <span>To‘liq ma’lumot va manbalar</span>
                <ArrowRight :size="14" aria-hidden="true" />
              </RouterLink>
            </div>
          </article>
        </div>

        <DemoBanner class="mt-8" title="Ma’rifiy platforma eslatmasi">
          Pulsera’dagi mizoj testi va o‘simlik kartochkalari tibbiy tashxis emas va retseptli dorilarni almashtirmaydi.
          Surunkali kasallik, homiladorlik yoki doimiy dori ichish holatlarida albatta shifokoringiz bilan
          maslahatlashing.
        </DemoBanner>
      </div>
    </section>
  </div>
</template>
