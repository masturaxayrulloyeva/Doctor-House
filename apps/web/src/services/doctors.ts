import { doctors } from '@/modules/doctor/data'
import { wrapMockResult, type ApiResult } from '@/services/apiConfig'
import type { Doctor, DoctorVerificationStatus } from '@/types/doctor'

export function filterDoctors(
  list: readonly Doctor[],
  region: string,
  specialty: string,
  query = '',
): Doctor[] {
  const normalizedQuery = query.trim().toLowerCase()
  return list.filter((doctor) => {
    const regionMatches = region.length === 0 || doctor.region === region
    const specialtyMatches = specialty.length === 0 || doctor.specialty === specialty
    const queryMatches =
      normalizedQuery.length === 0 ||
      doctor.fullName.toLowerCase().includes(normalizedQuery) ||
      doctor.specialty.toLowerCase().includes(normalizedQuery) ||
      doctor.clinic.toLowerCase().includes(normalizedQuery) ||
      doctor.city.toLowerCase().includes(normalizedQuery) ||
      doctor.consultationFocus.some((item) => item.toLowerCase().includes(normalizedQuery))
    return regionMatches && specialtyMatches && queryMatches
  })
}

export function doctorInitial(fullName: string): string {
  const parts = fullName.split(' ').filter((part) => part.length > 0)
  const givenName = parts[1] ?? parts[0] ?? '?'
  return givenName.charAt(0).toUpperCase()
}

export function findDoctor(list: readonly Doctor[], id: string): Doctor | undefined {
  return list.find((doctor) => doctor.id === id)
}

export function doctorVerificationLabel(status: DoctorVerificationStatus): string {
  if (status === 'verified') return 'Hujjatlari tasdiqlangan'
  if (status === 'pending_review') return 'Tekshiruv jarayonida'
  return 'Namuna yozuv · Tekshirilmagan'
}

export async function fetchDoctorsDirectory(): Promise<ApiResult<Doctor[]>> {
  return wrapMockResult(doctors)
}
