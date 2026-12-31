<script setup lang="ts">
import DemoBanner from '@/components/DemoBanner.vue'
import { generalSourceNotes } from '@/modules/natural/data/guidance'
import { herbs } from '@/modules/natural/data/herbs'
import HerbBlend from '@/modules/natural/HerbBlend.vue'
import HerbCard from '@/modules/natural/HerbCard.vue'
import SourceFilterChips from '@/modules/natural/SourceFilterChips.vue'
import TemperamentQuiz from '@/modules/natural/TemperamentQuiz.vue'
import {
  matchesSourceFilter,
  sourceLanguageLabel,
  sourceTypeLabel,
  sourceVerificationLabel,
} from '@/services/natural'
import { useNaturalStore } from '@/stores/natural'
import { ArrowRight, BookOpenCheck, ExternalLink, Heart, Stethoscope } from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

const store = useNaturalStore()
const { sourceFilter, filteredHerbs, favoriteHerbIds } = storeToRefs(store)

const onlyFavorites = ref(false)

const displayedHerbs = computed(() => {
  const base = filteredHerbs.value
  if (!onlyFavorites.value) return base
  return base.filter((herb) => favoriteHerbIds.value.includes(herb.id))
})

const filteredReferenceLibrary = computed(() =>
  generalSourceNotes.filter((item) => matchesSourceFilter(item, sourceFilter.value)),
)
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-14">
    <!-- Top intro -->
    <div class="max-w-3xl">
      <p class="text-xs font-bold uppercase tracking-wider text-primary">Pulsera Natural</p>
      <h1 class="mt-2 break-words font-display text-[1.65rem] font-bold leading-tight tracking-tight text-heading sm:text-4xl md:text-5xl">
        Mizoj kuzatuvi va manbali dorivor o‘simliklar
      </h1>
      <p class="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        An’anaviy Ibn Sino merosi va zamonaviy klinik sharhlarni bir-biridan ajratib ko‘rsatamiz. Maqsadimiz —
        o‘zingizni ehtiyotkorlik bilan parvarish qilish va shifokorga kechikmaslik.
      </p>
    </div>

    <DemoBanner class="mt-6" title="Muhim tibbiy ogohlantirish">
      Pulsera Natural — faqat ma’rifiy bo‘lim. Mizoj testi tibbiy tashxis qo‘ymaydi va hech bir damlama retseptli
      dorilar o‘rnini bosmaydi. Homilador va emizikli ayollar, bolalar, surunkali kasalligi borlar hamda doimiy dori
      ichuvchilar avval shifokor bilan maslahatlashishi shart.
    </DemoBanner>

    <!-- Quiz + Home pharmacy blend checker -->
    <div class="mt-6 grid gap-6 lg:grid-cols-2">
      <article class="rounded-3xl border border-sage/85 bg-surface p-5 shadow-card sm:p-7">
        <TemperamentQuiz />
      </article>
      <article class="rounded-3xl border border-sage/85 bg-surface p-5 shadow-card sm:p-7">
        <HerbBlend />
      </article>
    </div>

    <!-- Source-backed herbs catalog -->
    <div id="osimliklar" class="mt-12 scroll-mt-24">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div class="max-w-2xl">
          <p class="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <BookOpenCheck :size="15" aria-hidden="true" />
            Manbali o‘simliklar katalogi
          </p>
          <h2 class="mt-1.5 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
            Moychechak, yalpiz va na’matak: dalillar va ehtiyot choralari
          </h2>
        </div>

        <button
          type="button"
          class="inline-flex min-h-[42px] items-center justify-center gap-2 self-start rounded-full border px-4 py-2 text-xs font-semibold transition sm:self-auto"
          :class="
            onlyFavorites
              ? 'border-primary bg-forest text-white'
              : 'border-sage bg-surface text-heading hover:border-primary'
          "
          :aria-pressed="onlyFavorites"
          @click="onlyFavorites = !onlyFavorites"
        >
          <Heart :size="15" :class="onlyFavorites ? 'fill-white' : ''" aria-hidden="true" />
          <span>Saqlanganlar ({{ favoriteHerbIds.length }})</span>
        </button>
      </div>

      <SourceFilterChips class="mt-5" />

      <div v-if="displayedHerbs.length > 0" class="mt-6 space-y-6">
        <HerbCard v-for="herb in displayedHerbs" :key="herb.id" :herb="herb" />
      </div>

      <div
        v-else
        class="mt-6 rounded-3xl border border-dashed border-sage bg-surface p-8 text-center text-sm text-muted"
      >
        <p v-if="onlyFavorites && favoriteHerbIds.length === 0">
          Hali birorta o‘simlikni saqlamadingiz. Kartochkadagi «Saqlash» tugmasini bosing.
        </p>
        <p v-else>Tanlangan manba filtri bo‘yicha o‘simlik topilmadi.</p>
        <button
          type="button"
          class="mt-4 inline-flex min-h-[40px] items-center rounded-full bg-forest px-5 py-2 text-xs font-semibold text-white transition hover:bg-primary"
          @click="
            onlyFavorites = false;
            store.setSourceFilter('all')
          "
        >
          Barcha {{ herbs.length }} ta o‘simlikni ko‘rsatish
        </button>
      </div>
    </div>

    <!-- Pulsera Doctor Handoff Banner -->
    <div class="mt-12 rounded-3xl border border-primary/30 bg-forest p-6 text-white shadow-soft sm:p-8">
      <div class="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div class="max-w-2xl">
          <p class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-mint">
            <Stethoscope :size="16" aria-hidden="true" />
            Pulsera Doctor bilan uzviy bog‘lanish
          </p>
          <h2 class="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Shubhangiz bormi yoki alomatlar 3 kundan ortiq davom etyaptimi?
          </h2>
          <p class="mt-2 text-sm leading-relaxed text-white/85">
            O‘z-o‘zini davolashni cho‘zmang. Hududingiz va yo‘nalishingiz bo‘yicha mutaxassislarni ko‘rib chiqing va
            vaqtida professional ko‘rikdan o‘ting.
          </p>
        </div>

        <RouterLink
          :to="{ name: 'doctor', query: { from: 'natural' } }"
          class="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#ECF3EE] px-6 py-3 text-sm font-bold text-[#174B3A] transition hover:bg-white"
        >
          <span>Shifokorlar ro‘yxatiga o‘tish</span>
          <ArrowRight :size="16" aria-hidden="true" />
        </RouterLink>
      </div>
    </div>

    <!-- Reference library -->
    <div class="mt-12">
      <h2 class="font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">Manbalar kutubxonasi</h2>
      <p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        Pulsera asossiz da’volar qilmaydi. Quyidagi ro‘yxat yuqoridagi manba filtrlariga mos ravishda yangilanadi.
      </p>

      <ul v-if="filteredReferenceLibrary.length > 0" class="mt-5 grid gap-4 text-sm md:grid-cols-2">
        <li
          v-for="source in filteredReferenceLibrary"
          :key="source.title"
          class="flex flex-col justify-between rounded-2xl border border-sage/80 bg-surface p-5 shadow-card"
        >
          <div>
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="rounded-full bg-sage-soft px-2.5 py-0.5 text-[11px] font-semibold text-heading">
                {{ sourceLanguageLabel(source.language) }}
              </span>
              <span class="rounded-full bg-paper px-2.5 py-0.5 text-[11px] font-medium text-ink/85">
                {{ sourceTypeLabel(source.type) }}
              </span>
              <span
                class="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                :class="
                  source.verificationStatus === 'historical_traditional'
                    ? 'bg-amber/15 text-amber'
                    : 'bg-primary/15 text-primary'
                "
              >
                {{ sourceVerificationLabel(source.verificationStatus) }}
              </span>
            </div>
            <p class="mt-2.5 font-bold text-heading">{{ source.title }}</p>
            <p class="mt-0.5 text-xs text-muted">{{ source.organization }}</p>
            <p class="mt-2 text-xs leading-relaxed text-ink/85">{{ source.detail }}</p>
          </div>
          <a
            class="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary underline hover:text-heading"
            :href="source.url"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Manbani ko‘rish</span>
            <ExternalLink :size="13" aria-hidden="true" />
          </a>
        </li>
      </ul>

      <p v-else class="mt-5 rounded-2xl border border-dashed border-sage bg-surface p-5 text-sm text-muted">
        Ushbu filtr bo‘yicha umumiy kutubxonada manba yo‘q.
      </p>
    </div>
  </section>
</template>
