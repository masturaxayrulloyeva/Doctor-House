<script setup lang="ts">
import DemoBanner from '@/components/DemoBanner.vue'
import { doctors } from '@/modules/doctor/data'
import { doctorInitial, doctorVerificationLabel, findDoctor } from '@/services/doctors'
import { useDoctorStore } from '@/stores/doctor'
import { ArrowLeft, CalendarCheck2, CheckCircle2, Heart, ShieldAlert } from '@lucide/vue'
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

const route = useRoute()
const doctorStore = useDoctorStore()

const doctorId = computed(() => {
  const raw = route.params.id
  return Array.isArray(raw) ? raw[0] : raw
})

const doctor = computed(() => (doctorId.value ? findDoctor(doctors, doctorId.value) : undefined))

const patientName = ref('')
const phone = ref('')
const preferredDate = ref('')
const reason = ref('')
const formError = ref('')
const submittedMessage = ref('')

const doctorAppointments = computed(() =>
  doctor.value ? doctorStore.appointments.filter((item) => item.doctorId === doctor.value?.id) : [],
)

function handleBookingSubmit() {
  formError.value = ''
  submittedMessage.value = ''

  if (!doctor.value) return

  if (patientName.value.trim().length < 2) {
    formError.value = 'Iltimos, ism-familiyangizni kiriting (kamida 2 ta harf).'
    return
  }

  const digits = phone.value.replace(/\D/g, '')
  if (digits.length < 9) {
    formError.value = 'Iltimos, aloqa uchun to‘g‘ri telefon raqamini kiriting (masalan: +998 90 123 45 67).'
    return
  }

  if (!preferredDate.value) {
    formError.value = 'Iltimos, qulay sanani tanlang.'
    return
  }

  doctorStore.submitDemoAppointment(
    {
      doctorId: doctor.value.id,
      patientName: patientName.value.trim(),
      phone: phone.value.trim(),
      preferredDate: preferredDate.value,
      reason: reason.value.trim() || 'Profilaktik maslahat',
    },
    {
      doctorName: doctor.value.fullName,
      specialty: doctor.value.specialty,
      clinic: doctor.value.clinic,
    },
  )

  submittedMessage.value =
    'Namuna so‘rovingiz ushbu brauzerda saqlandi. Haqiqiy klinikalar ulangach, so‘rovlar bevosita qabulxonaga yuboriladi.'
  patientName.value = ''
  phone.value = ''
  preferredDate.value = ''
  reason.value = ''
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 py-10 sm:px-5 sm:py-14">
    <RouterLink
      to="/doctor"
      class="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold text-primary hover:text-heading hover:underline"
    >
      <ArrowLeft :size="16" aria-hidden="true" />
      <span>Shifokorlar ro‘yxatiga qaytish</span>
    </RouterLink>

    <article v-if="doctor" class="mt-5 space-y-6 rounded-3xl border border-sage/85 bg-surface p-5 shadow-card sm:p-7">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div class="flex min-w-0 items-start gap-4">
          <div
            class="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-forest font-display text-2xl font-bold text-white sm:h-16 sm:w-16"
            aria-hidden="true"
          >
            {{ doctorInitial(doctor.fullName) }}
          </div>
          <div class="min-w-0">
            <span class="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-2.5 py-1 text-[11px] font-semibold text-amber">
              <ShieldAlert :size="13" aria-hidden="true" />
              {{ doctorVerificationLabel(doctor.verificationStatus) }}
            </span>
            <h1 class="mt-2 font-display text-2xl font-bold tracking-tight text-heading sm:text-3xl">
              {{ doctor.fullName }}
            </h1>
            <p class="mt-1 text-sm font-medium text-primary">{{ doctor.specialty }}</p>
          </div>
        </div>

        <button
          type="button"
          class="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-semibold transition"
          :class="
            doctorStore.isFavoriteDoctor(doctor.id)
              ? 'border-primary bg-primary/15 text-heading'
              : 'border-sage bg-paper text-ink/85 hover:border-primary'
          "
          :aria-pressed="doctorStore.isFavoriteDoctor(doctor.id)"
          @click="doctorStore.toggleFavoriteDoctor(doctor.id)"
        >
          <Heart
            :size="15"
            :class="doctorStore.isFavoriteDoctor(doctor.id) ? 'fill-primary text-primary' : 'text-muted'"
            aria-hidden="true"
          />
          <span>{{ doctorStore.isFavoriteDoctor(doctor.id) ? 'Saqlangan' : 'Saqlash' }}</span>
        </button>
      </div>

      <dl class="grid gap-3 text-sm sm:grid-cols-2">
        <div class="rounded-2xl border border-sage/60 bg-paper p-4">
          <dt class="text-xs text-muted">Tajriba</dt>
          <dd class="mt-1 font-bold text-heading">{{ doctor.yearsOfExperience }} yil</dd>
        </div>
        <div class="rounded-2xl border border-sage/60 bg-paper p-4">
          <dt class="text-xs text-muted">Hudud</dt>
          <dd class="mt-1 font-bold text-heading">{{ doctor.region }}, {{ doctor.city }}</dd>
        </div>
        <div class="rounded-2xl border border-sage/60 bg-paper p-4">
          <dt class="text-xs text-muted">Muloqot tillari</dt>
          <dd class="mt-1 font-bold text-heading">{{ doctor.languages.join(', ') }}</dd>
        </div>
        <div class="rounded-2xl border border-sage/60 bg-paper p-4">
          <dt class="text-xs text-muted">Ish joyi</dt>
          <dd class="mt-1 font-bold text-heading">{{ doctor.clinic }}</dd>
        </div>
      </dl>

      <div>
        <h2 class="text-sm font-bold text-heading">Asosiy maslahat yo‘nalishlari (namuna)</h2>
        <div class="mt-2.5 flex flex-wrap gap-2">
          <span
            v-for="topic in doctor.consultationFocus"
            :key="topic"
            class="rounded-full bg-sage-soft px-3 py-1 text-xs font-semibold text-heading"
          >
            {{ topic }}
          </span>
        </div>
      </div>

      <DemoBanner title="Namuna profil haqida eslatma">
        Ushbu profil namuna ma’lumot asosida ko‘rsatilmoqda. Haqiqiy diplom, litsenziya, qabul narxi va real jadval
        server integratsiyasidan so‘ng qo‘shiladi.
      </DemoBanner>

      <!-- Demo Appointment Request Form -->
      <div class="rounded-2xl border border-sage bg-paper p-5">
        <h2 class="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-heading">
          <CalendarCheck2 :size="20" class="shrink-0 text-primary" aria-hidden="true" />
          Qabulga yozilish so‘rovi (namuna)
        </h2>
        <p class="mt-1 text-xs leading-relaxed text-muted">
          Formani to‘ldirib sinab ko‘rishingiz mumkin. Ma’lumotlar faqat ushbu qurilmadagi namuna ro‘yxatga saqlanadi.
        </p>

        <form class="mt-4 space-y-3.5" novalidate @submit.prevent="handleBookingSubmit">
          <div class="grid gap-3.5 sm:grid-cols-2">
            <label class="block text-xs font-bold text-heading">
              Ism va familiyangiz
              <input
                v-model="patientName"
                type="text"
                required
                placeholder="Masalan: Azizbek Karimov"
                class="mt-1 min-h-[44px] w-full rounded-xl border border-sage bg-surface px-3.5 py-2 text-sm font-normal text-ink placeholder:text-muted"
              />
            </label>

            <label class="block text-xs font-bold text-heading">
              Telefon raqamingiz
              <input
                v-model="phone"
                type="tel"
                required
                placeholder="+998 90 123 45 67"
                class="mt-1 min-h-[44px] w-full rounded-xl border border-sage bg-surface px-3.5 py-2 text-sm font-normal text-ink placeholder:text-muted"
              />
            </label>
          </div>

          <label class="block text-xs font-bold text-heading">
            Qulay sana
            <input
              v-model="preferredDate"
              type="date"
              required
              class="mt-1 min-h-[44px] w-full rounded-xl border border-sage bg-surface px-3.5 py-2 text-sm font-normal text-ink"
            />
          </label>

          <label class="block text-xs font-bold text-heading">
            Qisqacha murojaat sababi (ixtiyoriy)
            <textarea
              v-model="reason"
              rows="2"
              placeholder="Masalan: ovqatdan keyingi noqulaylik bo‘yicha profilaktik maslahat"
              class="mt-1 w-full rounded-xl border border-sage bg-surface px-3.5 py-2.5 text-sm font-normal text-ink placeholder:text-muted"
            />
          </label>

          <p v-if="formError" role="alert" class="rounded-xl bg-danger/15 px-3.5 py-2.5 text-xs font-semibold text-danger">
            {{ formError }}
          </p>

          <p
            v-if="submittedMessage"
            role="status"
            class="flex items-start gap-2 rounded-xl bg-primary/15 px-3.5 py-2.5 text-xs font-semibold text-heading"
          >
            <CheckCircle2 :size="16" class="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
            <span>{{ submittedMessage }}</span>
          </p>

          <button
            type="submit"
            class="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-forest px-6 py-2.5 text-sm font-bold text-white transition hover:bg-primary sm:w-auto"
          >
            Namuna so‘rovini yuborish
          </button>
        </form>

        <div v-if="doctorAppointments.length > 0" class="mt-5 border-t border-sage/75 pt-4">
          <p class="text-xs font-bold text-heading">Yuborilgan namuna so‘rovlaringiz ({{ doctorAppointments.length }})</p>
          <ul class="mt-2 space-y-2 text-xs">
            <li
              v-for="item in doctorAppointments"
              :key="item.id"
              class="rounded-xl border border-sage/80 bg-surface p-3 text-ink/90"
            >
              <p class="font-bold text-heading">{{ item.patientName }} · {{ item.preferredDate }}</p>
              <p class="mt-0.5 text-muted">{{ item.reason }} · Holat: Namuna qabul qilindi</p>
            </li>
          </ul>
        </div>
      </div>
    </article>

    <article v-else class="mt-5 rounded-3xl border border-sage bg-surface p-7">
      <h1 class="font-display text-3xl font-bold tracking-tight text-heading">Shifokor topilmadi</h1>
      <p class="mt-3 text-sm text-muted">Bu identifikator namuna ro‘yxatda mavjud emas.</p>
    </article>
  </section>
</template>
