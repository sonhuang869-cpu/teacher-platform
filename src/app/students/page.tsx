'use client';

import { useState } from 'react';
import Image from 'next/image';
import DashboardLayout from '@/components/DashboardLayout';
import {
  SearchIcon,
  PlusIcon,
  MailIcon,
  PhoneIcon,
  CalendarIcon,
  FilterIcon,
} from '@/icons';
import { students, lessons } from '@/data/mockData';

const MoreVerticalIcon2 = ({ className = '', size = 24 }: { className?: string; size?: number }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="1"></circle>
    <circle cx="12" cy="5" r="1"></circle>
    <circle cx="12" cy="19" r="1"></circle>
  </svg>
);

export default function StudentsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(students[0]);

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const studentLessons = lessons.filter((l) => l.studentId === selectedStudent.id);
  const completedLessons = studentLessons.filter((l) => l.status === 'completed');
  const upcomingLessons = studentLessons.filter((l) => l.status === 'scheduled');

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Alunos</h1>
            <p className="text-gray-500">Gerencie seus alunos e acompanhe o progresso</p>
          </div>
          <button className="btn-gradient text-sm">
            <PlusIcon size={18} className="mr-2" />
            Adicionar Aluno
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Students List */}
          <div className="lg:col-span-1 card">
            {/* Search */}
            <div className="relative mb-4">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar alunos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>

            {/* Filter */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-gray-500">
                {filteredStudents.length} alunos
              </span>
              <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-primary-500">
                <FilterIcon size={16} />
                Filtrar
              </button>
            </div>

            {/* Students List */}
            <div className="space-y-2 max-h-[calc(100vh-320px)] overflow-y-auto">
              {filteredStudents.map((student) => (
                <button
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    selectedStudent.id === student.id
                      ? 'bg-primary-50 border-2 border-primary-500'
                      : 'hover:bg-gray-50 border-2 border-transparent'
                  }`}
                >
                  <Image
                    src={student.avatar || ''}
                    alt={student.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                  <div className="flex-1 text-left">
                    <p className="font-medium text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-500">{student.totalLessons} aulas</p>
                  </div>
                  {student.balance > 0 && (
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      R$ {student.balance}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Student Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Card */}
            <div className="card">
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <Image
                  src={selectedStudent.avatar || ''}
                  alt={selectedStudent.name}
                  width={120}
                  height={120}
                  className="rounded-2xl"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedStudent.name}</h2>
                      <p className="text-gray-500">
                        Aluno desde{' '}
                        {new Date(selectedStudent.enrolledAt).toLocaleDateString('pt-BR', {
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <MoreVerticalIcon2 size={20} className="text-gray-400" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
                    <div className="flex items-center gap-2">
                      <MailIcon className="text-gray-400" size={18} />
                      <span className="text-sm text-gray-600">{selectedStudent.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <PhoneIcon className="text-gray-400" size={18} />
                      <span className="text-sm text-gray-600">{selectedStudent.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarIcon className="text-gray-400" size={18} />
                      <span className="text-sm text-gray-600">{selectedStudent.totalLessons} aulas</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              <div className="card text-center">
                <p className="text-3xl font-bold text-primary-500">{selectedStudent.totalLessons}</p>
                <p className="text-sm text-gray-500">Total de Aulas</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-green-500">
                  R$ {selectedStudent.balance}
                </p>
                <p className="text-sm text-gray-500">Créditos</p>
              </div>
              <div className="card text-center">
                <p className="text-3xl font-bold text-secondary-500">{upcomingLessons.length}</p>
                <p className="text-sm text-gray-500">Próximas Aulas</p>
              </div>
            </div>

            {/* Recent Lessons */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Histórico de Aulas</h3>
              <div className="space-y-3">
                {studentLessons.slice(0, 5).map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-xl"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{lesson.subject}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(lesson.date).toLocaleDateString('pt-BR')} | {lesson.startTime}
                      </p>
                    </div>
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
                ))}
                {studentLessons.length === 0 && (
                  <p className="text-center text-gray-500 py-4">Nenhuma aula registrada</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
