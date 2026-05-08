import { Provider, Patient, Appointment } from './types';

export const PROVIDERS: Provider[] = [
  { id: 'p1', name: 'Dr. Sarah Chen', specialty: 'Internal Medicine', color: '#3B82F6' },
  { id: 'p2', name: 'Dr. Marcus Williams', specialty: 'Cardiology', color: '#10B981' },
  { id: 'p3', name: 'Dr. Priya Patel', specialty: 'Family Medicine', color: '#F59E0B' },
  { id: 'p4', name: 'Dr. James Rodriguez', specialty: 'Orthopedics', color: '#8B5CF6' },
];

export const PATIENTS: Patient[] = [
  { id: 'pt1', name: 'Alice Johnson', dob: '1975-03-15', phone: '(555) 201-3344', email: 'alice.j@email.com', insuranceId: 'BC-1234567' },
  { id: 'pt2', name: 'Robert Kim', dob: '1989-07-22', phone: '(555) 202-4455', email: 'r.kim@email.com', insuranceId: 'AE-9876543' },
  { id: 'pt3', name: 'Maria Garcia', dob: '1962-11-30', phone: '(555) 203-5566', email: 'mgarcia@email.com', insuranceId: 'UH-4567890' },
  { id: 'pt4', name: 'David Thompson', dob: '1991-05-10', phone: '(555) 204-6677', email: 'd.thompson@email.com', insuranceId: 'BC-2345678' },
  { id: 'pt5', name: 'Linda Park', dob: '1958-09-05', phone: '(555) 205-7788', email: 'linda.park@email.com', insuranceId: 'CV-3456789' },
  { id: 'pt6', name: 'James O\'Brien', dob: '1980-01-18', phone: '(555) 206-8899', email: 'jobrien@email.com', insuranceId: 'AE-8765432' },
];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  { id: 'a1', patientId: 'pt1', providerId: 'p1', date: '2026-05-08', startTime: '09:00', durationMinutes: 30, type: 'General Checkup', status: 'confirmed', notes: 'Annual wellness visit' },
  { id: 'a2', patientId: 'pt2', providerId: 'p2', date: '2026-05-08', startTime: '10:00', durationMinutes: 60, type: 'Consultation', status: 'scheduled', notes: 'Chest pain evaluation' },
  { id: 'a3', patientId: 'pt3', providerId: 'p1', date: '2026-05-08', startTime: '11:00', durationMinutes: 30, type: 'Follow-up', status: 'confirmed', notes: 'Hypertension follow-up' },
  { id: 'a4', patientId: 'pt4', providerId: 'p3', date: '2026-05-08', startTime: '09:30', durationMinutes: 30, type: 'General Checkup', status: 'scheduled', notes: '' },
  { id: 'a5', patientId: 'pt5', providerId: 'p4', date: '2026-05-08', startTime: '14:00', durationMinutes: 60, type: 'Procedure', status: 'confirmed', notes: 'Knee injection' },
  { id: 'a6', patientId: 'pt6', providerId: 'p2', date: '2026-05-08', startTime: '15:30', durationMinutes: 30, type: 'Follow-up', status: 'scheduled', notes: 'Post-procedure check' },
  { id: 'a7', patientId: 'pt1', providerId: 'p3', date: '2026-05-09', startTime: '10:00', durationMinutes: 30, type: 'Lab Work', status: 'scheduled', notes: 'Fasting lipid panel' },
  { id: 'a8', patientId: 'pt3', providerId: 'p2', date: '2026-05-09', startTime: '13:00', durationMinutes: 60, type: 'Imaging', status: 'confirmed', notes: 'Echocardiogram' },
  { id: 'a9', patientId: 'pt2', providerId: 'p4', date: '2026-05-09', startTime: '11:00', durationMinutes: 45, type: 'Consultation', status: 'scheduled', notes: 'Back pain referral' },
  { id: 'a10', patientId: 'pt5', providerId: 'p1', date: '2026-05-07', startTime: '09:00', durationMinutes: 30, type: 'General Checkup', status: 'completed', notes: '' },
  { id: 'a11', patientId: 'pt6', providerId: 'p3', date: '2026-05-07', startTime: '11:30', durationMinutes: 30, type: 'Follow-up', status: 'no-show', notes: '' },
];
