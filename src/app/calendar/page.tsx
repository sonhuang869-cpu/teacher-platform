'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PlusIcon,
  ClockIcon,
  VideoIcon,
} from '@/icons';
import { lessons } from '@/data/mockData';

const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MONTHS = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 3, 6)); // April 6, 2026
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2026, 3, 7));
  const [viewMode, setViewMode] = useState<'month' | 'week'>('month');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startingDayOfWeek = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const getDayLessons = (day: number) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return lessons.filter((l) => l.date === dateStr);
  };

  const selectedDateStr = selectedDate
    ? `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`
    : null;
  const selectedDayLessons = selectedDateStr
    ? lessons.filter((l) => l.date === selectedDateStr)
    : [];

  const calendarDays = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Agenda</h1>
            <p className="text-gray-500">Gerencie suas aulas e disponibilidade</p>
          </div>
          <div className="flex gap-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('month')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'month' ? 'bg-white shadow text-gray-900' : 'text-gray-600'
                }`}
              >
                Mês
              </button>
              <button
                onClick={() => setViewMode('week')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  viewMode === 'week' ? 'bg-white shadow text-gray-900' : 'text-gray-600'
                }`}
              >
                Semana
              </button>
            </div>
            <button className="btn-gradient text-sm">
              <PlusIcon size={18} className="mr-2" />
              Nova Disponibilidade
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendar */}
          <div className="lg:col-span-2 card">
            {/* Calendar Header */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">
                {MONTHS[month]} {year}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={prevMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronLeftIcon size={20} />
                </button>
                <button
                  onClick={nextMonth}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <ChevronRightIcon size={20} />
                </button>
              </div>
            </div>

            {/* Days Header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {DAYS.map((day) => (
                <div key={day} className="text-center text-sm font-medium text-gray-500 py-2">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, index) => {
                if (day === null) {
                  return <div key={`empty-${index}`} className="h-24 bg-gray-50 rounded-lg"></div>;
                }

                const dayLessons = getDayLessons(day);
                const isSelected =
                  selectedDate?.getDate() === day &&
                  selectedDate?.getMonth() === month &&
                  selectedDate?.getFullYear() === year;
                const isToday =
                  new Date().getDate() === day &&
                  new Date().getMonth() === month &&
                  new Date().getFullYear() === year;

                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDate(new Date(year, month, day))}
                    className={`h-24 p-2 rounded-lg text-left transition-all ${
                      isSelected
                        ? 'bg-primary-500 text-white'
                        : isToday
                        ? 'bg-primary-50 border-2 border-primary-500'
                        : 'bg-gray-50 hover:bg-gray-100'
                    }`}
                  >
                    <span className={`text-sm font-medium ${isSelected ? 'text-white' : ''}`}>
                      {day}
                    </span>
                    <div className="mt-1 space-y-1">
                      {dayLessons.slice(0, 2).map((lesson) => (
                        <div
                          key={lesson.id}
                          className={`text-xs px-1 py-0.5 rounded truncate ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : lesson.status === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : 'bg-primary-100 text-primary-700'
                          }`}
                        >
                          {lesson.startTime} {lesson.studentName.split(' ')[0]}
                        </div>
                      ))}
                      {dayLessons.length > 2 && (
                        <span className={`text-xs ${isSelected ? 'text-white/80' : 'text-gray-500'}`}>
                          +{dayLessons.length - 2} mais
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Day Details */}
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">
              {selectedDate
                ? selectedDate.toLocaleDateString('pt-BR', {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long',
                  })
                : 'Selecione um dia'}
            </h2>

            {selectedDayLessons.length > 0 ? (
              <div className="space-y-4">
                {selectedDayLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className={`p-4 rounded-xl border-l-4 ${
                      lesson.status === 'completed'
                        ? 'bg-green-50 border-green-500'
                        : lesson.status === 'cancelled'
                        ? 'bg-red-50 border-red-500'
                        : 'bg-primary-50 border-primary-500'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-gray-900">{lesson.studentName}</span>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          lesson.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : lesson.status === 'cancelled'
                            ? 'bg-red-100 text-red-700'
                            : 'bg-primary-100 text-primary-700'
                        }`}
                      >
                        {lesson.status === 'completed'
                          ? 'Concluída'
                          : lesson.status === 'cancelled'
                          ? 'Cancelada'
                          : 'Agendada'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{lesson.subject}</p>
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <ClockIcon size={16} />
                        <span>
                          {lesson.startTime} - {lesson.endTime}
                        </span>
                      </div>
                      <span>R$ {lesson.price}</span>
                    </div>
                    {lesson.notes && (
                      <p className="text-sm text-gray-500 mt-2 italic">{lesson.notes}</p>
                    )}
                    {lesson.status === 'scheduled' && (
                      <button className="btn-gradient text-sm w-full mt-3 py-2">
                        <VideoIcon size={16} className="mr-2" />
                        Iniciar Aula
                      </button>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ClockIcon className="text-gray-400" size={32} />
                </div>
                <p className="text-gray-500 mb-4">Nenhuma aula agendada</p>
                <button className="btn-outline text-sm">
                  <PlusIcon size={16} className="mr-2" />
                  Adicionar Disponibilidade
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
