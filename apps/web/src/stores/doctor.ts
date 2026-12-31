import type { AppointmentRecord, AppointmentRequestDraft } from '@/types/doctor'
import { defineStore } from 'pinia'
import { ref } from 'vue'

const FAVORITE_DOCTORS_KEY = 'pulsera_favorite_doctors_v1'
const APPOINTMENTS_KEY = 'pulsera_demo_appointments_v1'

function loadStringArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item): item is string => typeof item === 'string')
  } catch {
    return []
  }
}

function loadAppointments(): AppointmentRecord[] {
  try {
    const raw = window.localStorage.getItem(APPOINTMENTS_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as AppointmentRecord[]
  } catch {
    return []
  }
}

export const useDoctorStore = defineStore('doctor', () => {
  const favoriteDoctorIds = ref<string[]>(loadStringArray(FAVORITE_DOCTORS_KEY))
  const appointments = ref<AppointmentRecord[]>(loadAppointments())

  function toggleFavoriteDoctor(id: string) {
    if (favoriteDoctorIds.value.includes(id)) {
      favoriteDoctorIds.value = favoriteDoctorIds.value.filter((item) => item !== id)
    } else {
      favoriteDoctorIds.value = [...favoriteDoctorIds.value, id]
    }
    try {
      window.localStorage.setItem(FAVORITE_DOCTORS_KEY, JSON.stringify(favoriteDoctorIds.value))
    } catch {
      // Ignore storage failures.
    }
  }

  function isFavoriteDoctor(id: string) {
    return favoriteDoctorIds.value.includes(id)
  }

  function submitDemoAppointment(
    draft: AppointmentRequestDraft,
    meta: { doctorName: string; specialty: string; clinic: string },
  ): AppointmentRecord {
    const record: AppointmentRecord = {
      ...draft,
      ...meta,
      id: `demo-${Date.now()}`,
      status: 'demo_submitted',
      createdAt: new Date().toISOString(),
    }
    appointments.value = [record, ...appointments.value]
    try {
      window.localStorage.setItem(APPOINTMENTS_KEY, JSON.stringify(appointments.value))
    } catch {
      // Ignore storage failures.
    }
    return record
  }

  return {
    favoriteDoctorIds,
    appointments,
    toggleFavoriteDoctor,
    isFavoriteDoctor,
    submitDemoAppointment,
  }
})
