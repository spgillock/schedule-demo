import React, { useState, useEffect } from 'react';
import { Appointment, AppointmentStatus, AppointmentType, Patient, Provider } from '../types';

const APPOINTMENT_TYPES: AppointmentType[] = [
  'General Checkup', 'Follow-up', 'Consultation', 'Procedure', 'Lab Work', 'Imaging',
];
const STATUSES: AppointmentStatus[] = ['scheduled', 'confirmed', 'cancelled', 'completed', 'no-show'];
const DURATIONS = [15, 30, 45, 60, 90, 120];

interface Props {
  appointment: Appointment | null;
  patients: Patient[];
  providers: Provider[];
  onSave: (appt: Appointment) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
  defaultDate?: string;
}

function newId() {
  return 'a' + Date.now();
}

export function AppointmentModal({ appointment, patients, providers, onSave, onDelete, onClose, defaultDate }: Props) {
  const isNew = !appointment;
  const [form, setForm] = useState<Appointment>(
    appointment ?? {
      id: newId(),
      patientId: patients[0]?.id ?? '',
      providerId: providers[0]?.id ?? '',
      date: defaultDate ?? new Date().toISOString().slice(0, 10),
      startTime: '09:00',
      durationMinutes: 30,
      type: 'General Checkup',
      status: 'scheduled',
      notes: '',
    }
  );

  useEffect(() => {
    if (appointment) setForm(appointment);
  }, [appointment]);

  function set<K extends keyof Appointment>(key: K, value: Appointment[K]) {
    setForm(f => ({ ...f, [key]: value }));
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <h2 className="text-lg font-semibold text-gray-900">
            {isNew ? 'New Appointment' : 'Edit Appointment'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
        </div>

        <div className="px-6 py-4 space-y-4 overflow-y-auto max-h-[70vh]">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Start Time</label>
              <input
                type="time"
                value={form.startTime}
                onChange={e => set('startTime', e.target.value)}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Duration</label>
              <select
                value={form.durationMinutes}
                onChange={e => set('durationMinutes', Number(e.target.value))}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {DURATIONS.map(d => (
                  <option key={d} value={d}>{d} min</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Type</label>
              <select
                value={form.type}
                onChange={e => set('type', e.target.value as AppointmentType)}
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {APPOINTMENT_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Patient</label>
            <select
              value={form.patientId}
              onChange={e => set('patientId', e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Provider</label>
            <select
              value={form.providerId}
              onChange={e => set('providerId', e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {providers.map(p => (
                <option key={p.id} value={p.id}>{p.name} — {p.specialty}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Status</label>
            <select
              value={form.status}
              onChange={e => set('status', e.target.value as AppointmentStatus)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {STATUSES.map(s => (
                <option key={s} value={s}>{s === 'no-show' ? 'No Show' : s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Notes</label>
            <textarea
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              rows={3}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Clinical notes or instructions..."
            />
          </div>
        </div>

        <div className="flex items-center justify-between px-6 py-4 border-t bg-gray-50 rounded-b-xl">
          {!isNew ? (
            <button
              onClick={() => onDelete(form.id)}
              className="text-sm text-red-600 hover:text-red-800 font-medium"
            >
              Delete
            </button>
          ) : <div />}
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg border bg-white hover:bg-gray-50 font-medium text-gray-700"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave(form)}
              className="px-4 py-2 text-sm rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium"
            >
              {isNew ? 'Book Appointment' : 'Save Changes'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
