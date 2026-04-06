'use client';

import Image from 'next/image';
import Link from 'next/link';
import DashboardLayout from '@/components/DashboardLayout';
import StatsCard from '@/components/StatsCard';
import {
  UsersIcon,
  CalendarIcon,
  DollarIcon,
  StarIcon,
  ClockIcon,
  ArrowRightIcon,
  VideoIcon,
} from '@/icons';
import { dashboardStats, lessons, students, notifications } from '@/data/mockData';

export default function DashboardPage() {
  const upcomingLessons = lessons.filter((l) => l.status === 'scheduled').slice(0, 3);
  const recentStudents = students.slice(0, 4);
  const unreadNotifications = notifications.filter((n) => !n.read);

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-500">Bem-vinda de volta, Maria!</p>
          </div>
          <div className="flex gap-3">
            <Link href="/classroom" className="btn-gradient text-sm">
              <VideoIcon size={18} className="mr-2" />
              Iniciar Aula
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total de Alunos"
            value={dashboardStats.totalStudents}
            trend={dashboardStats.lessonsTrend}
            icon={<UsersIcon className="text-primary-500" size={24} />}
            iconBgColor="bg-primary-100"
          />
          <StatsCard
            title="Aulas este Mês"
            value={dashboardStats.upcomingLessons}
            trend={dashboardStats.lessonsTrend}
            icon={<CalendarIcon className="text-secondary-500" size={24} />}
            iconBgColor="bg-secondary-100"
          />
          <StatsCard
            title="Ganhos do Mês"
            value={`R$ ${dashboardStats.monthlyEarnings.toLocaleString('pt-BR')}`}
            trend={dashboardStats.earningsTrend}
            icon={<DollarIcon className="text-green-500" size={24} />}
            iconBgColor="bg-green-100"
          />
          <StatsCard
            title="Avaliação Média"
            value={dashboardStats.averageRating}
            icon={<StarIcon className="text-yellow-500" size={24} />}
            iconBgColor="bg-yellow-100"
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Upcoming Lessons */}
          <div className="lg:col-span-2 card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Próximas Aulas</h2>
              <Link href="/calendar" className="text-primary-500 hover:text-primary-600 text-sm font-medium flex items-center gap-1">
                Ver todas <ArrowRightIcon size={16} />
              </Link>
            </div>
            <div className="space-y-4">
              {upcomingLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center text-white font-semibold">
                      {lesson.studentName.split(' ').map((n) => n[0]).join('').slice(0, 2)}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{lesson.studentName}</p>
                      <p className="text-sm text-gray-500">{lesson.subject}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-2 text-gray-600">
                      <CalendarIcon size={16} />
                      <span className="text-sm">
                        {new Date(lesson.date).toLocaleDateString('pt-BR', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 mt-1">
                      <ClockIcon size={16} />
                      <span className="text-sm">{lesson.startTime} - {lesson.endTime}</span>
                    </div>
                  </div>
                  <Link
                    href="/classroom"
                    className="btn-gradient text-sm py-2 px-4"
                  >
                    Entrar
                  </Link>
                </div>
              ))}
              {upcomingLessons.length === 0 && (
                <p className="text-center text-gray-500 py-8">
                  Nenhuma aula agendada
                </p>
              )}
            </div>
          </div>

          {/* Notifications */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Notificações</h2>
              {unreadNotifications.length > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {unreadNotifications.length} novas
                </span>
              )}
            </div>
            <div className="space-y-4">
              {notifications.slice(0, 4).map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3 rounded-lg ${!notif.read ? 'bg-primary-50' : 'bg-gray-50'}`}
                >
                  <p className="font-medium text-sm text-gray-900">{notif.title}</p>
                  <p className="text-sm text-gray-500 mt-1">{notif.message}</p>
                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(notif.createdAt).toLocaleDateString('pt-BR', {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Students */}
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold">Alunos Recentes</h2>
            <Link href="/students" className="text-primary-500 hover:text-primary-600 text-sm font-medium flex items-center gap-1">
              Ver todos <ArrowRightIcon size={16} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {recentStudents.map((student) => (
              <div
                key={student.id}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <Image
                  src={student.avatar || ''}
                  alt={student.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">{student.name}</p>
                  <p className="text-sm text-gray-500">{student.totalLessons} aulas</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card bg-gradient-primary text-white">
            <h3 className="text-lg font-semibold mb-2">Ganhos Totais</h3>
            <p className="text-3xl font-bold">
              R$ {dashboardStats.totalEarnings.toLocaleString('pt-BR')}
            </p>
            <p className="text-white/80 text-sm mt-2">
              +{dashboardStats.earningsTrend}% comparado ao mês anterior
            </p>
          </div>
          <div className="card bg-gradient-secondary text-white">
            <h3 className="text-lg font-semibold mb-2">Aulas Completadas</h3>
            <p className="text-3xl font-bold">{dashboardStats.completedLessons}</p>
            <p className="text-white/80 text-sm mt-2">
              De {dashboardStats.totalLessons} aulas totais
            </p>
          </div>
          <div className="card bg-gradient-accent text-white">
            <h3 className="text-lg font-semibold mb-2">Taxa de Conclusão</h3>
            <p className="text-3xl font-bold">
              {Math.round((dashboardStats.completedLessons / dashboardStats.totalLessons) * 100)}%
            </p>
            <p className="text-white/80 text-sm mt-2">
              Excelente desempenho!
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
