export type AppointmentStatus = 'scheduled' | 'confirmed' | 'cancelled' | 'completed' | 'no-show';

export type AppointmentType =
  | 'General Checkup'
  | 'Follow-up'
  | 'Consultation'
  | 'Procedure'
  | 'Lab Work'
  | 'Imaging';

export interface Provider {
  id: string;
  name: string;
  specialty: string;
  color: string;
}

export interface Patient {
  id: string;
  name: string;
  dob: string;
  phone: string;
  email: string;
  insuranceId: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  providerId: string;
  date: string; // YYYY-MM-DD
  startTime: string; // HH:mm
  durationMinutes: number;
  type: AppointmentType;
  status: AppointmentStatus;
  notes: string;
}
