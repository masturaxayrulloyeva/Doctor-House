import type { Doctor } from '@/types/doctor'

export const regions = ['Toshkent', 'Samarqand', 'Buxoro', 'Farg‘ona', 'Xorazm'] as const

export const specialties = [
  'Oshqozon-ichak',
  'Yurak-qon tomir',
  'Nevrologiya',
  'Teri kasalliklari',
  'Endokrinologiya',
] as const

export const doctors: Doctor[] = [
  {
    id: 'dilnoza-karimova',
    fullName: 'Dr. Dilnoza Karimova',
    specialty: 'Oshqozon-ichak',
    region: 'Toshkent',
    yearsOfExperience: 14,
    clinic: 'Shifo Med klinikasi',
    isDemo: true,
  },
  {
    id: 'aziz-rahimov',
    fullName: 'Dr. Aziz Rahimov',
    specialty: 'Yurak-qon tomir',
    region: 'Samarqand',
    yearsOfExperience: 20,
    clinic: 'Registon klinikasi',
    isDemo: true,
  },
  {
    id: 'malika-yusupova',
    fullName: 'Dr. Malika Yusupova',
    specialty: 'Nevrologiya',
    region: 'Buxoro',
    yearsOfExperience: 11,
    clinic: 'Sog‘lom Buxoro markazi',
    isDemo: true,
  },
  {
    id: 'sardor-ismoilov',
    fullName: 'Dr. Sardor Ismoilov',
    specialty: 'Teri kasalliklari',
    region: 'Farg‘ona',
    yearsOfExperience: 9,
    clinic: 'Dermatolog markazi',
    isDemo: true,
  },
  {
    id: 'nodira-abdullayeva',
    fullName: 'Dr. Nodira Abdullayeva',
    specialty: 'Endokrinologiya',
    region: 'Toshkent',
    yearsOfExperience: 17,
    clinic: 'Endo Plus klinikasi',
    isDemo: true,
  },
  {
    id: 'jasur-tursunov',
    fullName: 'Dr. Jasur Tursunov',
    specialty: 'Oshqozon-ichak',
    region: 'Xorazm',
    yearsOfExperience: 13,
    clinic: 'Xiva tibbiyot markazi',
    isDemo: true,
  },
  {
    id: 'gulnora-saidova',
    fullName: 'Dr. Gulnora Saidova',
    specialty: 'Yurak-qon tomir',
    region: 'Toshkent',
    yearsOfExperience: 22,
    clinic: 'Kardio Markaz',
    isDemo: true,
  },
  {
    id: 'bobur-nazarov',
    fullName: 'Dr. Bobur Nazarov',
    specialty: 'Nevrologiya',
    region: 'Samarqand',
    yearsOfExperience: 8,
    clinic: 'Neyro Samarqand',
    isDemo: true,
  },
]
