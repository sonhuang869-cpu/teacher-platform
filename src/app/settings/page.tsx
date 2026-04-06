'use client';

import { useState } from 'react';
import Image from 'next/image';
import DashboardLayout from '@/components/DashboardLayout';
import { currentTeacher } from '@/data/mockData';
import { EditIcon, CheckIcon } from '@/icons';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState({
    name: currentTeacher.name,
    email: currentTeacher.email,
    phone: currentTeacher.phone || '',
    bio: currentTeacher.bio || '',
    hourlyRate: currentTeacher.hourlyRate,
    subjects: currentTeacher.subjects?.join(', ') || '',
  });
  const [notifications, setNotifications] = useState({
    emailNewLesson: true,
    emailPayment: true,
    emailReminder: false,
    pushNewLesson: true,
    pushPayment: true,
    pushReminder: true,
  });

  const tabs = [
    { id: 'profile', label: 'Perfil' },
    { id: 'notifications', label: 'Notificações' },
    { id: 'availability', label: 'Disponibilidade' },
    { id: 'payment', label: 'Pagamento' },
    { id: 'security', label: 'Segurança' },
  ];

  const daysOfWeek = [
    { id: 1, name: 'Segunda' },
    { id: 2, name: 'Terça' },
    { id: 3, name: 'Quarta' },
    { id: 4, name: 'Quinta' },
    { id: 5, name: 'Sexta' },
    { id: 6, name: 'Sábado' },
    { id: 0, name: 'Domingo' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900">Configurações</h1>
          <p className="text-gray-500">Gerencie suas preferências e informações</p>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex gap-8 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`pb-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                  activeTab === tab.id
                    ? 'border-primary-500 text-primary-500'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Avatar */}
            <div className="card text-center">
              <div className="relative inline-block">
                <Image
                  src={currentTeacher.avatar || ''}
                  alt={currentTeacher.name}
                  width={120}
                  height={120}
                  className="rounded-full mx-auto"
                />
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white hover:bg-primary-600">
                  <EditIcon size={18} />
                </button>
              </div>
              <h3 className="font-semibold text-lg mt-4">{currentTeacher.name}</h3>
              <p className="text-gray-500 text-sm">Professor</p>
              <div className="mt-4 pt-4 border-t">
                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-primary-500">{currentTeacher.totalStudents}</p>
                    <p className="text-xs text-gray-500">Alunos</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary-500">{currentTeacher.rating}</p>
                    <p className="text-xs text-gray-500">Avaliação</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Form */}
            <div className="lg:col-span-2 card">
              <h3 className="text-lg font-semibold mb-6">Informações Pessoais</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      E-mail
                    </label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="input-field"
                    />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Telefone
                    </label>
                    <input
                      type="tel"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Valor por Hora (R$)
                    </label>
                    <input
                      type="number"
                      value={profile.hourlyRate}
                      onChange={(e) =>
                        setProfile({ ...profile, hourlyRate: Number(e.target.value) })
                      }
                      className="input-field"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Matérias (separadas por vírgula)
                  </label>
                  <input
                    type="text"
                    value={profile.subjects}
                    onChange={(e) => setProfile({ ...profile, subjects: e.target.value })}
                    className="input-field"
                    placeholder="Matemática, Física, Cálculo"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Biografia
                  </label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    rows={4}
                    className="input-field resize-none"
                    placeholder="Conte um pouco sobre você..."
                  ></textarea>
                </div>
                <div className="flex justify-end">
                  <button type="submit" className="btn-gradient">
                    Salvar Alterações
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="card max-w-2xl">
            <h3 className="text-lg font-semibold mb-6">Preferências de Notificação</h3>

            <div className="space-y-6">
              <div>
                <h4 className="font-medium text-gray-700 mb-4">E-mail</h4>
                <div className="space-y-4">
                  {[
                    { key: 'emailNewLesson', label: 'Novas aulas agendadas' },
                    { key: 'emailPayment', label: 'Pagamentos recebidos' },
                    { key: 'emailReminder', label: 'Lembretes de aula' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center justify-between">
                      <span className="text-gray-600">{item.label}</span>
                      <button
                        onClick={() =>
                          setNotifications({
                            ...notifications,
                            [item.key]: !notifications[item.key as keyof typeof notifications],
                          })
                        }
                        className={`w-12 h-6 rounded-full transition-colors ${
                          notifications[item.key as keyof typeof notifications]
                            ? 'bg-primary-500'
                            : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`block w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                            notifications[item.key as keyof typeof notifications]
                              ? 'translate-x-6'
                              : 'translate-x-0.5'
                          }`}
                        ></span>
                      </button>
                    </label>
                  ))}
                </div>
              </div>

              <hr />

              <div>
                <h4 className="font-medium text-gray-700 mb-4">Push</h4>
                <div className="space-y-4">
                  {[
                    { key: 'pushNewLesson', label: 'Novas aulas agendadas' },
                    { key: 'pushPayment', label: 'Pagamentos recebidos' },
                    { key: 'pushReminder', label: 'Lembretes de aula' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center justify-between">
                      <span className="text-gray-600">{item.label}</span>
                      <button
                        onClick={() =>
                          setNotifications({
                            ...notifications,
                            [item.key]: !notifications[item.key as keyof typeof notifications],
                          })
                        }
                        className={`w-12 h-6 rounded-full transition-colors ${
                          notifications[item.key as keyof typeof notifications]
                            ? 'bg-primary-500'
                            : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`block w-5 h-5 bg-white rounded-full shadow transform transition-transform ${
                            notifications[item.key as keyof typeof notifications]
                              ? 'translate-x-6'
                              : 'translate-x-0.5'
                          }`}
                        ></span>
                      </button>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end mt-6 pt-6 border-t">
              <button className="btn-gradient">Salvar Preferências</button>
            </div>
          </div>
        )}

        {/* Availability Tab */}
        {activeTab === 'availability' && (
          <div className="card max-w-2xl">
            <h3 className="text-lg font-semibold mb-6">Horários Disponíveis</h3>
            <div className="space-y-4">
              {daysOfWeek.map((day) => {
                const availability = currentTeacher.availability?.find(
                  (a) => a.dayOfWeek === day.id
                );
                return (
                  <div
                    key={day.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          availability ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      ></div>
                      <span className="font-medium">{day.name}</span>
                    </div>
                    {availability ? (
                      <div className="flex items-center gap-4">
                        <span className="text-gray-600">
                          {availability.startTime} - {availability.endTime}
                        </span>
                        <button className="text-primary-500 text-sm hover:text-primary-600">
                          Editar
                        </button>
                      </div>
                    ) : (
                      <button className="text-primary-500 text-sm hover:text-primary-600">
                        + Adicionar
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Payment Tab */}
        {activeTab === 'payment' && (
          <div className="card max-w-2xl">
            <h3 className="text-lg font-semibold mb-6">Dados de Pagamento</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Chave PIX
                </label>
                <div className="flex gap-4">
                  <input
                    type="text"
                    placeholder="CPF, E-mail, Telefone ou Chave Aleatória"
                    className="input-field flex-1"
                  />
                  <button className="btn-outline">Adicionar</button>
                </div>
              </div>
              <div className="p-4 bg-primary-50 rounded-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">PIX - E-mail</p>
                    <p className="text-sm text-gray-500">{currentTeacher.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full flex items-center gap-1">
                      <CheckIcon size={12} />
                      Principal
                    </span>
                    <button className="text-red-500 text-sm hover:text-red-600">
                      Remover
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Security Tab */}
        {activeTab === 'security' && (
          <div className="card max-w-2xl">
            <h3 className="text-lg font-semibold mb-6">Segurança</h3>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Senha Atual
                </label>
                <input type="password" className="input-field" placeholder="••••••••" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nova Senha
                </label>
                <input type="password" className="input-field" placeholder="••••••••" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Confirmar Nova Senha
                </label>
                <input type="password" className="input-field" placeholder="••••••••" />
              </div>
              <div className="flex justify-end">
                <button type="submit" className="btn-gradient">
                  Alterar Senha
                </button>
              </div>
            </form>

            <hr className="my-8" />

            <div>
              <h4 className="font-medium text-gray-700 mb-4">Autenticação de Dois Fatores</h4>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div>
                  <p className="font-medium">2FA via Aplicativo</p>
                  <p className="text-sm text-gray-500">
                    Use um aplicativo autenticador para proteger sua conta
                  </p>
                </div>
                <button className="btn-outline text-sm">Ativar</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
