'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  GraduationCapIcon,
  CalendarIcon,
  ClockIcon,
  VideoIcon,
  BookIcon,
  BellIcon,
  LogoutIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@/icons';
import { currentTeacher, students, lessons, materials } from '@/data/mockData';

const currentStudent = students[0];

export default function StudentPortalPage() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2026, 3, 7));

  const studentLessons = lessons.filter((l) => l.studentId === currentStudent.id);
  const upcomingLessons = studentLessons.filter((l) => l.status === 'scheduled');
  const completedLessons = studentLessons.filter((l) => l.status === 'completed');

  const availableSlots = [
    { id: 1, date: '2026-04-09', time: '09:00 - 10:00', available: true },
    { id: 2, date: '2026-04-09', time: '10:30 - 11:30', available: true },
    { id: 3, date: '2026-04-09', time: '14:00 - 15:00', available: false },
    { id: 4, date: '2026-04-10', time: '09:00 - 10:00', available: true },
    { id: 5, date: '2026-04-10', time: '11:00 - 12:00', available: true },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <GraduationCapIcon className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold gradient-text">EduConnect</span>
            </Link>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-600 hover:text-primary-500 transition-colors">
                <BellIcon size={20} />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-2">
                <Image
                  src={currentStudent.avatar || ''}
                  alt={currentStudent.name}
                  width={36}
                  height={36}
                  className="rounded-full"
                />
                <span className="hidden md:inline text-sm font-medium">{currentStudent.name}</span>
              </div>
              <Link href="/" className="p-2 text-gray-400 hover:text-red-500">
                <LogoutIcon size={20} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Welcome */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">
                Olá, {currentStudent.name.split(' ')[0]}!
              </h1>
              <p className="text-gray-500">Bem-vindo ao seu portal de estudos</p>
            </div>
            <div className="flex gap-3">
              <Link href="/student-portal" className="btn-gradient text-sm">
                <VideoIcon size={18} className="mr-2" />
                Entrar na Aula
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card text-center">
              <p className="text-3xl font-bold text-primary-500">
                {currentStudent.totalLessons}
              </p>
              <p className="text-sm text-gray-500">Aulas Realizadas</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-secondary-500">
                {upcomingLessons.length}
              </p>
              <p className="text-sm text-gray-500">Próximas Aulas</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-green-500">
                R$ {currentStudent.balance}
              </p>
              <p className="text-sm text-gray-500">Créditos</p>
            </div>
            <div className="card text-center">
              <p className="text-3xl font-bold text-accent-500">
                {materials.length}
              </p>
              <p className="text-sm text-gray-500">Materiais</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Upcoming Lessons */}
            <div className="lg:col-span-2 card">
              <h2 className="text-lg font-semibold mb-4">Próximas Aulas</h2>
              <div className="space-y-4">
                {upcomingLessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between p-4 bg-primary-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white">
                        <CalendarIcon size={24} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{lesson.subject}</p>
                        <p className="text-sm text-gray-500">
                          Com {currentTeacher.name}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        {new Date(lesson.date).toLocaleDateString('pt-BR', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                        })}
                      </p>
                      <div className="flex items-center gap-1 text-gray-500 text-sm">
                        <ClockIcon size={14} />
                        <span>{lesson.startTime}</span>
                      </div>
                    </div>
                    <button className="btn-gradient text-sm py-2 px-4">
                      Entrar
                    </button>
                  </div>
                ))}
                {upcomingLessons.length === 0 && (
                  <p className="text-center text-gray-500 py-8">
                    Nenhuma aula agendada
                  </p>
                )}
              </div>
            </div>

            {/* Teacher Info */}
            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Seu Professor</h2>
              <div className="text-center">
                <Image
                  src={currentTeacher.avatar || ''}
                  alt={currentTeacher.name}
                  width={80}
                  height={80}
                  className="rounded-full mx-auto"
                />
                <h3 className="font-semibold mt-4">{currentTeacher.name}</h3>
                <p className="text-sm text-gray-500">
                  {currentTeacher.subjects?.join(', ')}
                </p>
                <div className="flex items-center justify-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(currentTeacher.rating)
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      }`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-sm text-gray-500 ml-1">
                    {currentTeacher.rating}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-4">
                  R$ {currentTeacher.hourlyRate}/hora
                </p>
              </div>
            </div>
          </div>

          {/* Available Slots */}
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Agendar Nova Aula</h2>
            <p className="text-gray-500 mb-6">
              Selecione um horário disponível para agendar sua próxima aula
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {availableSlots.map((slot) => (
                <button
                  key={slot.id}
                  disabled={!slot.available}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    slot.available
                      ? 'border-gray-200 hover:border-primary-500 hover:bg-primary-50'
                      : 'border-gray-100 bg-gray-50 opacity-50 cursor-not-allowed'
                  }`}
                >
                  <p className="font-medium text-gray-900">
                    {new Date(slot.date).toLocaleDateString('pt-BR', {
                      weekday: 'long',
                      day: 'numeric',
                      month: 'short',
                    })}
                  </p>
                  <p className="text-sm text-gray-500">{slot.time}</p>
                  <span
                    className={`text-xs mt-2 inline-block px-2 py-1 rounded-full ${
                      slot.available
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {slot.available ? 'Disponível' : 'Ocupado'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Materials */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Materiais de Estudo</h2>
              <button className="text-primary-500 text-sm font-medium">Ver todos</button>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {materials.slice(0, 4).map((material) => (
                <div
                  key={material.id}
                  className="p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mb-3">
                    <BookIcon className="text-primary-500" size={20} />
                  </div>
                  <h3 className="font-medium text-gray-900 text-sm truncate">
                    {material.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{material.subject}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Lesson History */}
          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Histórico de Aulas</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                      Data
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                      Matéria
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                      Horário
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {studentLessons.slice(0, 5).map((lesson) => (
                    <tr key={lesson.id} className="border-b hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-900">
                        {new Date(lesson.date).toLocaleDateString('pt-BR')}
                      </td>
                      <td className="py-3 px-4 text-gray-600">{lesson.subject}</td>
                      <td className="py-3 px-4 text-gray-600">
                        {lesson.startTime} - {lesson.endTime}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`text-xs px-2 py-1 rounded-full ${
                            lesson.status === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : lesson.status === 'scheduled'
                              ? 'bg-primary-100 text-primary-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {lesson.status === 'completed'
                            ? 'Concluída'
                            : lesson.status === 'scheduled'
                            ? 'Agendada'
                            : 'Cancelada'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-500">
              © 2026 EduConnect. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="#" className="hover:text-primary-500">
                Ajuda
              </Link>
              <Link href="#" className="hover:text-primary-500">
                Termos
              </Link>
              <Link href="#" className="hover:text-primary-500">
                Privacidade
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
