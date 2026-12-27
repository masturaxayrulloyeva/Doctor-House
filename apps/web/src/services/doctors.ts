import type { Doctor } from '@/types/doctor'

export function filterDoctors(list: readonly Doctor[], region: string, specialty: string): Doctor[] {
  return list.filter((doctor) => {
    const regionMatches = region.length === 0 || doctor.region === region
    const specialtyMatches = specialty.length === 0 || doctor.specialty === specialty
    return regionMatches && specialtyMatches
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
