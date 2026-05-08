import React from 'react';
import { Appointment, Patient, Provider } from '../types';
import { StatusBadge } from './StatusBadge';

interface Props {
  appointments: Appointment[];
  patients: Patient[];
  providers: Provider[];
  onClickAppointment: (appt: Appointment) => void;
}

export function AppointmentList({ appointments, patients, providers, onClickAppointment }: Props) {
  if (appointments.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-400 text-sm">
        No appointments found
      </div>
    );
  }

  const sorted = [...appointments].sort((a, b) => {
    if (a.date !== b.date) return a.date.localeCompare(b.date);
    return a.startTime.localeCompare(b.startTime);
  });

  return (
    <div className="flex-1 overflow-auto bg-white rounded-xl border">
      <table className="w-full text-sm">
        <thead className="sticky top-0 bg-gray-50 border-b">
          <tr>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">Date & Time</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">Patient</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">Provider</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">Type</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">Duration</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wide">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {sorted.map(appt => {
            const patient = patients.find(p => p.id === appt.patientId);
            const provider = providers.find(p => p.id === appt.providerId);
            const [h, m] = appt.startTime.split(':').map(Number);
            const ampm = h < 12 ? 'AM' : 'PM';
            const displayH = h % 12 === 0 ? 12 : h % 12;
            const timeStr = `${displayH}:${m.toString().padStart(2, '0')} ${ampm}`;
            const dateStr = new Date(appt.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

            return (
              <tr
                key={appt.id}
                onClick={() => onClickAppointment(appt)}
                className="hover:bg-blue-50 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3 text-gray-900">
                  <div className="font-medium">{dateStr}</div>
                  <div className="text-gray-500 text-xs">{timeStr}</div>
                </td>
                <td className="px-4 py-3">
                  <div className="font-medium text-gray-900">{patient?.name ?? '—'}</div>
                  <div className="text-gray-400 text-xs">{patient?.insuranceId}</div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: provider?.color }}
                    />
                    <div>
                      <div className="text-gray-900">{provider?.name ?? '—'}</div>
                      <div className="text-gray-400 text-xs">{provider?.specialty}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-700">{appt.type}</td>
                <td className="px-4 py-3 text-gray-500">{appt.durationMinutes} min</td>
                <td className="px-4 py-3"><StatusBadge status={appt.status} /></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
