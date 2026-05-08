import React from 'react';
import { Appointment, Patient, Provider } from '../types';
import { StatusBadge } from './StatusBadge';

const HOUR_START = 8;
const HOUR_END = 18;
const TOTAL_HOURS = HOUR_END - HOUR_START;
const PX_PER_HOUR = 80;

function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

interface Props {
  date: string;
  appointments: Appointment[];
  patients: Patient[];
  providers: Provider[];
  onClickAppointment: (appt: Appointment) => void;
  onClickSlot: (time: string) => void;
}

export function DayView({ date, appointments, patients, providers, onClickAppointment, onClickSlot }: Props) {
  const dayAppts = appointments.filter(a => a.date === date);

  const hours = Array.from({ length: TOTAL_HOURS }, (_, i) => HOUR_START + i);

  function apptTop(appt: Appointment): number {
    const mins = timeToMinutes(appt.startTime) - HOUR_START * 60;
    return (mins / 60) * PX_PER_HOUR;
  }

  function apptHeight(appt: Appointment): number {
    return (appt.durationMinutes / 60) * PX_PER_HOUR;
  }

  function handleGridClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const totalMins = (y / PX_PER_HOUR) * 60 + HOUR_START * 60;
    const snapped = Math.round(totalMins / 15) * 15;
    const h = Math.floor(snapped / 60).toString().padStart(2, '0');
    const m = (snapped % 60).toString().padStart(2, '0');
    onClickSlot(`${h}:${m}`);
  }

  return (
    <div className="flex-1 overflow-auto bg-white rounded-xl border">
      <div className="flex sticky top-0 z-10 bg-white border-b">
        <div className="w-16 shrink-0" />
        <div className="flex-1 py-3 px-4">
          <div className="text-sm font-semibold text-gray-800">
            {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
          <div className="text-xs text-gray-500">{dayAppts.length} appointment{dayAppts.length !== 1 ? 's' : ''}</div>
        </div>
      </div>

      <div
        className="relative flex cursor-pointer select-none"
        style={{ height: TOTAL_HOURS * PX_PER_HOUR }}
        onClick={handleGridClick}
      >
        {/* Hour labels + grid lines */}
        <div className="w-16 shrink-0 relative">
          {hours.map(h => (
            <div
              key={h}
              className="absolute right-2 text-xs text-gray-400"
              style={{ top: (h - HOUR_START) * PX_PER_HOUR - 8 }}
            >
              {h === 12 ? '12 PM' : h < 12 ? `${h} AM` : `${h - 12} PM`}
            </div>
          ))}
        </div>

        <div className="flex-1 relative border-l">
          {/* Grid lines */}
          {hours.map(h => (
            <div
              key={h}
              className="absolute w-full border-t border-gray-100"
              style={{ top: (h - HOUR_START) * PX_PER_HOUR }}
            />
          ))}
          {/* Half-hour lines */}
          {hours.map(h => (
            <div
              key={`half-${h}`}
              className="absolute w-full border-t border-dashed border-gray-100"
              style={{ top: (h - HOUR_START) * PX_PER_HOUR + PX_PER_HOUR / 2 }}
            />
          ))}

          {/* Appointments */}
          {dayAppts.map(appt => {
            const patient = patients.find(p => p.id === appt.patientId);
            const provider = providers.find(p => p.id === appt.providerId);
            const top = apptTop(appt);
            const height = apptHeight(appt);
            const cancelled = appt.status === 'cancelled' || appt.status === 'no-show';

            return (
              <div
                key={appt.id}
                onClick={e => { e.stopPropagation(); onClickAppointment(appt); }}
                className={`absolute left-1 right-1 rounded-lg px-2 py-1 cursor-pointer hover:opacity-90 transition-opacity overflow-hidden border-l-4 shadow-sm ${cancelled ? 'opacity-50' : ''}`}
                style={{
                  top: top + 2,
                  height: Math.max(height - 4, 20),
                  backgroundColor: (provider?.color ?? '#3B82F6') + '20',
                  borderLeftColor: provider?.color ?? '#3B82F6',
                }}
              >
                <div className="flex items-start justify-between gap-1">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-gray-900 truncate">{patient?.name ?? 'Unknown'}</div>
                    {height >= 40 && (
                      <div className="text-xs text-gray-600 truncate">{appt.type}</div>
                    )}
                    {height >= 56 && (
                      <div className="text-xs text-gray-500 truncate">{provider?.name}</div>
                    )}
                  </div>
                  {height >= 36 && <StatusBadge status={appt.status} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
