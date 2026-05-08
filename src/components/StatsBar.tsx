import React from 'react';
import { Appointment } from '../types';

interface Props {
  appointments: Appointment[];
  selectedDate: string;
}

export function StatsBar({ appointments, selectedDate }: Props) {
  const today = appointments.filter(a => a.date === selectedDate);
  const scheduled = today.filter(a => a.status === 'scheduled' || a.status === 'confirmed').length;
  const completed = today.filter(a => a.status === 'completed').length;
  const cancelled = today.filter(a => a.status === 'cancelled').length;
  const noShow = today.filter(a => a.status === 'no-show').length;

  const stats = [
    { label: 'Scheduled', value: scheduled, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Completed', value: completed, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Cancelled', value: cancelled, color: 'text-red-600', bg: 'bg-red-50' },
    { label: 'No Show', value: noShow, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  return (
    <div className="grid grid-cols-4 gap-3">
      {stats.map(s => (
        <div key={s.label} className={`${s.bg} rounded-xl px-4 py-3 flex items-center justify-between`}>
          <span className="text-xs font-medium text-gray-600">{s.label}</span>
          <span className={`text-2xl font-bold ${s.color}`}>{s.value}</span>
        </div>
      ))}
    </div>
  );
}
