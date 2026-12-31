<script setup lang="ts">
import DemoBanner from '@/components/DemoBanner.vue'
import { doctors, regions, specialties } from '@/modules/doctor/data'
import DoctorCard from '@/modules/doctor/DoctorCard.vue'
import { filterDoctors } from '@/services/doctors'
import { useDoctorStore } from '@/stores/doctor'
import { ArrowLeft, Heart, Search, Sparkles, X } from '@lucide/vue'
import { storeToRefs } from 'pinia'
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const doctorStore = useDoctorStore()
const { favoriteDoctorIds } = storeToRefs(doctorStore)

function readQueryString(value: unknown): string {
  if (typeof value === 'string') return value
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  return ''
}

const region = ref('')
const specialty = ref(readQueryString(route.query.specialty))
const searchQuery = ref('')
const onlyFavorites = ref(false)

const handoffFrom = computed(() => readQueryString(route.query.from))
const handoffHerb = computed(() => readQueryString(route.query.herb))
const handoffMizoj = computed(() => readQueryString(route.query.mizoj))

watch(
  () => route.query.specialty,
  (next) => {
    specialty.value = readQueryString(next)
  },
)

const results = computed(() => {
  const base = filterDoctors(doctors, region.value, specialty.value, searchQuery.value)
  if (!onlyFavorites.value) return base
  return base.filter((doc) => favoriteDoctorIds.value.includes(doc.id))
})

function clearFilters() {
  region.value = ''
  specialty.value = ''
  searchQuery.value = ''
  onlyFavorites.value = false
  if (Object.keys(route.query).length > 0) {
    void router.replace({ name: 'doctor' })
  }
}

const hasActiveFilters = computed(
  () =>
    region.value.length > 0 ||
    specialty.value.length > 0 ||
    searchQuery.value.trim().length > 0 ||
    onlyFavorites.value,
)
</script>

<template>
  <section class="mx-auto max-w-6xl px-4 py-10 sm:px-5 sm:py-14">
    <div class="max-w-3xl">
      <p class="text-xs font-bold uppercase tracking-wider text-primary">Pulsera Doctor</p>
      <h1 class="mt-2 break-words font-display text-[1.65rem] font-bold leading-tight tracking-tight text-heading sm:text-4xl md:text-5xl">
        Shifokorlar katalogi
      </h1>
      <p class="mt-3 text-sm leading-relaxed text-muted sm:text-base">
        Hudud, yo‘nalish va kalit so‘z bo‘yicha shifokorlarni qidiring. Hozirgi yozuvlar namuna bosqichida bo‘lib,
        haqiqiy tekshiruv jarayoni ulanmaguncha «Tekshirilgan» belgisi qo‘yilmaydi.
      </p>
    </div>

    <!-- Contextual handoff banner from Natural / Quiz / Guide -->
    <div
      v-if="handoffFrom"
      class="mt-6 flex flex-col gap-3 rounded-2xl border border-primary/40 bg-sage-soft/75 p-4 text-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="flex items-start gap-2.5 text-heading">
        <Sparkles :size="18" class="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
        <p class="leading-relaxed">
          <strong v-if="handoffFrom === 'quiz'">Mizoj testi natijasidan o‘tdingiz</strong>
          <strong v-else-if="handoffFrom === 'guide'">«Qachon shifokor?» yo‘riqnomasidan o‘tdingiz</strong>
          <strong v-else>Pulsera Natural bo‘limidan o‘tdingiz</strong>
          <span v-if="handoffMizoj"> ({{ handoffMizoj }})</span>
          <span v-if="handoffHerb"> ({{ handoffHerb }} kartochkasi)</span>
          <span v-if="specialty"> — <strong>{{ specialty }}</strong> yo‘nalishi bo‘yicha saralandi.</span>
        </p>
      </div>
      <div class="flex flex-wrap gap-2">
        <RouterLink
          to="/natural"
          class="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-sage bg-surface px-3.5 py-1.5 text-xs font-semibold text-heading hover:border-primary"
        >
          <ArrowLeft :size="14" aria-hidden="true" />
          <span>Natural’ga qaytish</span>
        </RouterLink>
      </div>
    </div>

    <div class="mt-6 rounded-3xl border border-sage/85 bg-surface p-5 shadow-card sm:p-7">
      <!-- Search and Filters -->
      <div class="grid gap-4 md:grid-cols-3">
        <label class="text-xs font-bold text-heading sm:text-sm">
          Qidiruv (ism, klinika, mavzu)
          <div class="relative mt-1.5">
            <Search
              :size="16"
              class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              v-model="searchQuery"
              type="search"
              placeholder="Masalan: reflyuks, uyqu, Toshkent..."
              class="min-h-[44px] w-full rounded-xl border border-sage bg-paper py-2.5 pl-10 pr-3 text-sm font-normal text-ink placeholder:text-muted"
            />
          </div>
        </label>

        <label class="text-xs font-bold text-heading sm:text-sm">
          Viloyat
          <select
            v-model="region"
            class="mt-1.5 min-h-[44px] w-full rounded-xl border border-sage bg-paper px-3.5 py-2.5 text-sm font-normal text-ink"
          >
            <option value="">Barcha viloyatlar</option>
            <option v-for="item in regions" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>

        <label class="text-xs font-bold text-heading sm:text-sm">
          Yo‘nalish
          <select
            v-model="specialty"
            class="mt-1.5 min-h-[44px] w-full rounded-xl border border-sage bg-paper px-3.5 py-2.5 text-sm font-normal text-ink"
          >
            <option value="">Barcha yo‘nalishlar</option>
            <option v-for="item in specialties" :key="item" :value="item">{{ item }}</option>
          </select>
        </label>
      </div>

      <!-- Result summary & controls -->
      <div class="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-sage/70 pt-4">
        <p class="text-sm text-muted">
          <strong class="text-heading">{{ results.length }}</strong> ta namuna shifokor topildi
        </p>

        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            class="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition"
            :class="
              onlyFavorites
                ? 'border-primary bg-forest text-white'
                : 'border-sage bg-paper text-heading hover:border-primary'
            "
            :aria-pressed="onlyFavorites"
            @click="onlyFavorites = !onlyFavorites"
          >
            <Heart :size="14" :class="onlyFavorites ? 'fill-white' : ''" aria-hidden="true" />
            <span>Saqlanganlar ({{ favoriteDoctorIds.length }})</span>
          </button>

          <button
            v-if="hasActiveFilters"
            type="button"
            class="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-sage bg-surface px-3.5 py-1.5 text-xs font-semibold text-ink/85 hover:border-primary"
            @click="clearFilters"
          >
            <X :size="14" aria-hidden="true" />
            <span>Filtrlarni tozalash</span>
          </button>
        </div>
      </div>

      <!-- Doctor cards -->
      <div v-if="results.length > 0" class="mt-4 grid gap-4 md:grid-cols-2">
        <DoctorCard v-for="doctor in results" :key="doctor.id" :doctor="doctor" />
      </div>

      <div
        v-else
        class="mt-4 rounded-2xl border border-dashed border-sage bg-paper p-6 text-center text-sm text-muted"
      >
        <p>Bu filtr bo‘yicha shifokor topilmadi. Boshqa viloyat, yo‘nalish yoki kalit so‘zni sinab ko‘ring.</p>
        <button
          type="button"
          class="mt-3 inline-flex min-h-[40px] items-center rounded-full bg-forest px-5 py-2 text-xs font-semibold text-white transition hover:bg-primary"
          @click="clearFilters"
        >
          Barcha shifokorlarni ko‘rsatish
        </button>
      </div>

      <DemoBanner class="mt-6" title="Shifokorlarni tekshirish tartibi haqida shaffof ma’lumot">
        Hozirgi kartochkalar platforma imkoniyatlarini ko‘rsatuvchi namuna yozuvlardir — ularga «Tekshirilgan» belgisi
        berilmaydi. Kelgusida haqiqiy shifokorlar faqat diplom, litsenziya va ish joyi rasman tasdiqlangach ma’muriy
        tekshiruv maqomini oladi.
      </DemoBanner>
    </div>
  </section>
</template>
