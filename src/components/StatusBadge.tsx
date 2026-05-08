import React from 'react';
import { AppointmentStatus } from '../types';

const STATUS_STYLES: Record<AppointmentStatus, string> = {
  scheduled: 'bg-blue-100 text-blue-800',
  confirmed: 'bg-green-100 text-green-800',
  cancelled: 'bg-red-100 text-red-800',
  completed: 'bg-gray-100 text-gray-700',
  'no-show': 'bg-orange-100 text-orange-800',
};

interface Props {
  status: AppointmentStatus;
}

export function StatusBadge({ status }: Props) {
  const label = status === 'no-show' ? 'No Show' : status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${STATUS_STYLES[status]}`}>
      {label}
    </span>
  );
}
