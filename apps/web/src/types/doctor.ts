export type DoctorVerificationStatus = 'demo_unverified' | 'pending_review' | 'verified'

export interface Doctor {
  id: string
  fullName: string
  specialty: string
  region: string
  city: string
  yearsOfExperience: number
  clinic: string
  languages: string[]
  consultationFocus: string[]
  verificationStatus: DoctorVerificationStatus
  isDemo: true
}

export interface AppointmentRequestDraft {
  doctorId: string
  patientName: string
  phone: string
  preferredDate: string
  reason: string
}

export interface AppointmentRecord extends AppointmentRequestDraft {
  id: string
  doctorName: string
  specialty: string
  clinic: string
  status: 'demo_submitted'
  createdAt: string
}
