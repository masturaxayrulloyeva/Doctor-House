<script setup lang="ts">
import DegreeMeter from '@/components/DegreeMeter.vue'
import {
  matchesSourceFilter,
  sourceLanguageLabel,
  sourceTypeLabel,
  sourceVerificationLabel,
} from '@/services/natural'
import { useNaturalStore } from '@/stores/natural'
import type { HerbProfile } from '@/types/natural'
import {
  AlertOctagon,
  AlertTriangle,
  ArrowRight,
  BookOpen,
  ExternalLink,
  FlaskConical,
  Heart,
  Pill,
  ScrollText,
  ShieldAlert,
  Stethoscope,
} from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps<{
  herb: HerbProfile
}>()

type DetailTab = 'contraindications' | 'interactions' | 'redFlags' | 'sources'

const store = useNaturalStore()
const { temperament, sourceFilter } = storeToRefs(store)

const activeTab = ref<DetailTab>('contraindications')

const isRecommendedForUser = computed(() => {
  if (!temperament.value) return false
  return props.herb.fitsTemperaments.includes(temperament.value.code)
})

const matchingSources = computed(() =>
  props.herb.sources.filter((src) => matchesSourceFilter(src, sourceFilter.value)),
)

const tabs = computed(() => [
  { id: 'contraindications' as const, label: 'Qarshi ko‘rsatmalar', count: props.herb.contraindications.length },
  { id: 'interactions' as const, label: 'Dorilar bilan ta’siri', count: props.herb.drugInteractions.length },
  { id: 'redFlags' as const, label: 'Qizil chiziq', count: props.herb.redFlags.length },
  { id: 'sources' as const, label: 'Manbalar', count: matchingSources.value.length },
])
</script>

<template>
  <article
    :id="`herb-${herb.id}`"
    class="scroll-mt-24 rounded-3xl border border-sage/85 bg-surface p-5 shadow-card sm:p-7"
  >
    <!-- Header row -->
    <div class="flex flex-wrap items-start justify-between gap-3">
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-2">
          <span class="rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold text-heading">
            {{ herb.category }}
          </span>
          <span
            v-if="isRecommendedForUser"
            class="rounded-full bg-forest px-3 py-1 text-xs font-bold text-white"
          >
            Mizoj natijangizga mos (ma’rifiy)
          </span>
        </div>
        <h3 class="mt-2.5 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">{{ herb.name }}</h3>
        <p class="text-xs italic text-muted sm:text-sm">{{ herb.latinName }}</p>
      </div>

      <button
        type="button"
        class="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition"
        :class="
          store.isFavoriteHerb(herb.id)
            ? 'border-primary bg-primary/15 text-heading'
            : 'border-sage bg-paper text-ink/85 hover:border-primary'
        "
        :aria-pressed="store.isFavoriteHerb(herb.id)"
        @click="store.toggleFavoriteHerb(herb.id)"
      >
        <Heart
          :size="16"
          :class="store.isFavoriteHerb(herb.id) ? 'fill-primary text-primary' : 'text-muted'"
          aria-hidden="true"
        />
        <span>{{ store.isFavoriteHerb(herb.id) ? 'Saqlangan' : 'Saqlash' }}</span>
      </button>
    </div>

    <p class="mt-3 text-sm leading-relaxed text-ink/85">{{ herb.shortSummary }}</p>

    <!-- Traditional degree meter -->
    <div class="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-sage/60 bg-paper px-4 py-3 text-xs text-ink/85">
      <div class="flex items-center gap-2">
        <span class="font-semibold text-heading">{{ herb.thermalLabel }}:</span>
        <DegreeMeter :degree="herb.thermalDegree" />
      </div>
      <div class="flex items-center gap-2">
        <span class="font-semibold text-heading">{{ herb.moistureLabel }}:</span>
        <DegreeMeter :degree="herb.moistureDegree" />
      </div>
      <span class="text-[11px] text-muted">(An’anaviy daraja — klinik doza emas)</span>
    </div>

    <!-- Explicit separation: Traditional knowledge vs Scientific clinical evidence -->
    <div class="mt-5 grid gap-4 md:grid-cols-2">
      <div class="rounded-2xl border border-sage/80 bg-paper p-4">
        <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-heading">
          <ScrollText :size="15" class="shrink-0 text-primary" aria-hidden="true" />
          An’anaviy bilim (Ibn Sino merosi)
        </p>
        <p class="mt-2 text-sm leading-relaxed text-ink/90">{{ herb.traditionalNote }}</p>
      </div>

      <div class="rounded-2xl border border-primary/35 bg-sage-soft/65 p-4">
        <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-heading">
          <FlaskConical :size="15" class="shrink-0 text-primary" aria-hidden="true" />
          Ilmiy va klinik dalillar
        </p>
        <p class="mt-2 text-sm leading-relaxed text-ink/95">{{ herb.clinicalSummary }}</p>
      </div>
    </div>

    <p class="mt-4 rounded-xl border border-sage/70 bg-paper px-4 py-3 text-xs leading-relaxed text-ink/85">
      <strong class="text-heading">Tayyorlash eslatmasi:</strong> {{ herb.preparationNote }}
    </p>

    <!-- Safety & Sources interactive tabs -->
    <div class="mt-5">
      <div class="flex flex-wrap gap-2" role="tablist" :aria-label="`${herb.name} xavfsizlik va manbalar`">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.id"
          class="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition"
          :class="
            activeTab === tab.id
              ? tab.id === 'redFlags'
                ? 'border-[#B83B3B] bg-[#B83B3B] text-white font-bold'
                : 'border-primary bg-forest text-white'
              : 'border-sage bg-paper text-heading hover:border-primary'
          "
          @click="activeTab = tab.id"
        >
          <span>{{ tab.label }}</span>
          <span
            class="rounded-full px-1.5 py-0.5 text-[11px]"
            :class="activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-sage-soft text-heading'"
          >
            {{ tab.count }}
          </span>
        </button>
      </div>

      <!-- Contraindications -->
      <div
        v-if="activeTab === 'contraindications'"
        role="tabpanel"
        class="mt-3 rounded-2xl border border-amber/45 bg-amber/10 p-4"
      >
        <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber">
          <ShieldAlert :size="15" class="shrink-0" aria-hidden="true" />
          Kimlarga tavsiya etilmaydi (qarshi ko‘rsatmalar)
        </p>
        <ul class="mt-2.5 space-y-2 text-sm leading-relaxed text-ink/95">
          <li v-for="item in herb.contraindications" :key="item" class="flex items-start gap-2">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>
      </div>

      <!-- Drug Interactions -->
      <div
        v-else-if="activeTab === 'interactions'"
        role="tabpanel"
        class="mt-3 rounded-2xl border border-amber/45 bg-amber/10 p-4"
      >
        <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-heading">
          <Pill :size="15" class="shrink-0 text-amber" aria-hidden="true" />
          Dorilar bilan ehtimoliy o‘zaro ta’siri
        </p>
        <ul class="mt-2.5 space-y-2 text-sm leading-relaxed text-ink/95">
          <li v-for="item in herb.drugInteractions" :key="item" class="flex items-start gap-2">
            <AlertTriangle :size="15" class="mt-0.5 shrink-0 text-amber" aria-hidden="true" />
            <span>{{ item }}</span>
          </li>
        </ul>
        <p class="mt-3 text-xs text-muted">
          Agar siz doimiy retseptli dori qabul qilayotgan bo‘lsangiz, damlama ichishdan oldin shifokor yoki farmatsevt
          bilan maslahatlashing.
        </p>
      </div>

      <!-- Red Flags -->
      <div
        v-else-if="activeTab === 'redFlags'"
        role="tabpanel"
        class="mt-3 rounded-2xl border border-danger/45 bg-danger/10 p-4"
      >
        <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-danger">
          <AlertOctagon :size="15" class="shrink-0" aria-hidden="true" />
          Darhol shifokorga murojaat qilish belgilari (qizil chiziq)
        </p>
        <ul class="mt-2.5 space-y-2 text-sm leading-relaxed text-ink">
          <li v-for="flag in herb.redFlags" :key="flag" class="flex items-start gap-2">
            <span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-danger" aria-hidden="true" />
            <span>{{ flag }}</span>
          </li>
        </ul>
      </div>

      <!-- Verified Sources -->
      <div v-else role="tabpanel" class="mt-3 rounded-2xl border border-sage bg-paper p-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <p class="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-heading">
            <BookOpen :size="15" class="shrink-0 text-primary" aria-hidden="true" />
            Tekshiriladigan manbalar
          </p>
          <span v-if="sourceFilter !== 'all'" class="text-[11px] font-medium text-muted">
            Faol filtr bo‘yicha: {{ matchingSources.length }} / {{ herb.sources.length }}
          </span>
        </div>

        <ul v-if="matchingSources.length > 0" class="mt-3 space-y-2.5">
          <li
            v-for="src in matchingSources"
            :key="src.id"
            class="rounded-xl border border-sage/80 bg-surface p-3.5 text-xs sm:text-sm"
          >
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="rounded-full bg-sage-soft px-2 py-0.5 text-[11px] font-semibold text-heading">
                {{ sourceLanguageLabel(src.language) }}
              </span>
              <span class="rounded-full bg-paper px-2 py-0.5 text-[11px] font-medium text-ink/85">
                {{ sourceTypeLabel(src.type) }}
              </span>
              <span
                class="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                :class="
                  src.verificationStatus === 'historical_traditional'
                    ? 'bg-amber/15 text-amber'
                    : 'bg-primary/15 text-primary'
                "
              >
                {{ sourceVerificationLabel(src.verificationStatus) }}
              </span>
            </div>
            <p class="mt-2 font-bold text-heading">{{ src.title }}</p>
            <p class="mt-0.5 text-xs text-muted">{{ src.organization }}</p>
            <p class="mt-1.5 text-xs leading-relaxed text-ink/85">{{ src.summary }}</p>
            <a
              :href="src.url"
              target="_blank"
              rel="noopener noreferrer"
              class="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary underline hover:text-heading"
            >
              <span>Asl manbani ochish</span>
              <ExternalLink :size="13" aria-hidden="true" />
            </a>
          </li>
        </ul>

        <div v-else class="mt-3 rounded-xl border border-dashed border-sage bg-surface p-4 text-xs text-muted">
          Tanlangan manba filtri bo‘yicha bu o‘simlikda yozuv yo‘q.
          <button
            type="button"
            class="ml-1 font-bold text-primary underline"
            @click="store.setSourceFilter('all')"
          >
            Barcha manbalarni ko‘rsatish
          </button>
        </div>
      </div>
    </div>

    <!-- Pulsera Doctor Handoff -->
    <div
      class="mt-5 flex flex-col gap-3 rounded-2xl border border-sage/80 bg-sage-soft/65 p-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="flex items-start gap-2.5 text-xs leading-relaxed text-ink/90">
        <Stethoscope :size="18" class="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
        <p>
          Shikoyatingiz davom etsa yoki doimiy dori ichayotgan bo‘lsangiz,
          <strong class="text-heading">{{ herb.doctorSpecialtyHandoff }}</strong> mutaxassisi bilan maslahatlashing.
        </p>
      </div>
      <RouterLink
        :to="{
          name: 'doctor',
          query: { specialty: herb.doctorSpecialtyHandoff, from: 'natural', herb: herb.name },
        }"
        class="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white transition hover:bg-primary sm:text-sm"
      >
        <span>Shifokor ko‘rish</span>
        <ArrowRight :size="15" aria-hidden="true" />
      </RouterLink>
    </div>
  </article>
</template>
