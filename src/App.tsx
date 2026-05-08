import React, { useState, useMemo } from 'react';
import { Appointment } from './types';
import { PROVIDERS, PATIENTS, INITIAL_APPOINTMENTS } from './data';
import { DayView } from './components/DayView';
import { AppointmentList } from './components/AppointmentList';
import { AppointmentModal } from './components/AppointmentModal';
import { StatsBar } from './components/StatsBar';

type ViewMode = 'day' | 'list';

function formatDate(d: string) {
  return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function addDays(date: string, n: number): string {
  const d = new Date(date + 'T00:00:00');
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
}

export default function App() {
  const today = '2026-05-08';
  const [selectedDate, setSelectedDate] = useState(today);
  const [viewMode, setViewMode] = useState<ViewMode>('day');
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [modalAppt, setModalAppt] = useState<Appointment | null | 'new'>(null);
  const [search, setSearch] = useState('');
  const [filterProvider, setFilterProvider] = useState('');
  const [filterStatus, setFilterStatus] = useState('');

  const filtered = useMemo(() => {
    return appointments.filter(a => {
      if (viewMode === 'day' && a.date !== selectedDate) return false;
      if (filterProvider && a.providerId !== filterProvider) return false;
      if (filterStatus && a.status !== filterStatus) return false;
      if (search) {
        const patient = PATIENTS.find(p => p.id === a.patientId);
        const provider = PROVIDERS.find(p => p.id === a.providerId);
        const q = search.toLowerCase();
        return (
          patient?.name.toLowerCase().includes(q) ||
          provider?.name.toLowerCase().includes(q) ||
          a.type.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [appointments, selectedDate, viewMode, filterProvider, filterStatus, search]);

  function handleSave(appt: Appointment) {
    setAppointments(prev => {
      const idx = prev.findIndex(a => a.id === appt.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = appt;
        return next;
      }
      return [...prev, appt];
    });
    setModalAppt(null);
  }

  function handleDelete(id: string) {
    setAppointments(prev => prev.filter(a => a.id !== id));
    setModalAppt(null);
  }

  function openNewAppt() {
    setModalAppt('new');
  }

  const weekDays = [-2, -1, 0, 1, 2, 3, 4].map(offset => addDays(today, offset));

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-bold text-gray-900">MedSchedule</h1>
              <p className="text-xs text-gray-500">Healthcare Scheduling</p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-1 max-w-sm">
            <input
              type="text"
              placeholder="Search patient, provider, type..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={filterProvider}
              onChange={e => setFilterProvider(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Providers</option>
              {PROVIDERS.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <select
              value={filterStatus}
              onChange={e => setFilterStatus(e.target.value)}
              className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Statuses</option>
              <option value="scheduled">Scheduled</option>
              <option value="confirmed">Confirmed</option>
              <option value="cancelled">Cancelled</option>
              <option value="completed">Completed</option>
              <option value="no-show">No Show</option>
            </select>
            <button
              onClick={() => openNewAppt()}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
            >
              <span className="text-lg leading-none">+</span> New Appointment
            </button>
          </div>
        </div>
      </header>

      {/* Provider legend */}
      <div className="bg-white border-b px-6 py-2">
        <div className="max-w-7xl mx-auto flex items-center gap-6">
          {PROVIDERS.map(p => (
            <div key={p.id} className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
              <span className="text-xs text-gray-600">{p.name}</span>
              <span className="text-xs text-gray-400">· {p.specialty}</span>
            </div>
          ))}
        </div>
      </div>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-4 flex flex-col gap-4">
        {/* Stats */}
        <StatsBar appointments={appointments} selectedDate={selectedDate} />

        {/* Date nav + view toggle */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 bg-white border rounded-xl p-1">
            <button
              onClick={() => setSelectedDate(d => addDays(d, -1))}
              className="px-2 py-1 rounded-lg hover:bg-gray-100 text-gray-500 text-sm"
            >
              ‹
            </button>
            {weekDays.map(d => (
              <button
                key={d}
                onClick={() => setSelectedDate(d)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  d === selectedDate
                    ? 'bg-blue-600 text-white'
                    : d === today
                    ? 'text-blue-600 font-semibold hover:bg-blue-50'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {formatDate(d)}
                {d === today && <span className="block text-xs opacity-70">Today</span>}
              </button>
            ))}
            <button
              onClick={() => setSelectedDate(d => addDays(d, 1))}
              className="px-2 py-1 rounded-lg hover:bg-gray-100 text-gray-500 text-sm"
            >
              ›
            </button>
          </div>

          <div className="flex rounded-lg border bg-white overflow-hidden">
            <button
              onClick={() => setViewMode('day')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${viewMode === 'day' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              Day View
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-4 py-2 text-sm font-medium transition-colors ${viewMode === 'list' ? 'bg-blue-600 text-white' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              List View
            </button>
          </div>
        </div>

        {/* Calendar / List */}
        {viewMode === 'day' ? (
          <DayView
            date={selectedDate}
            appointments={filtered}
            patients={PATIENTS}
            providers={PROVIDERS}
            onClickAppointment={appt => setModalAppt(appt)}
            onClickSlot={() => openNewAppt()}
          />
        ) : (
          <AppointmentList
            appointments={filtered}
            patients={PATIENTS}
            providers={PROVIDERS}
            onClickAppointment={appt => setModalAppt(appt)}
          />
        )}
      </main>

      {modalAppt !== null && (
        <AppointmentModal
          appointment={modalAppt === 'new' ? null : modalAppt}
          patients={PATIENTS}
          providers={PROVIDERS}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setModalAppt(null)}
          defaultDate={selectedDate}
        />
      )}
    </div>
  );
}
