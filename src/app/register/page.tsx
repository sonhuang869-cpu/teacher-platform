'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GraduationCapIcon, MailIcon, UsersIcon } from '@/icons';

export default function RegisterPage() {
  const router = useRouter();
  const [userType, setUserType] = useState<'teacher' | 'student'>('teacher');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock register - redirect to appropriate page
    if (userType === 'teacher') {
      router.push('/dashboard');
    } else {
      router.push('/student-portal');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Image */}
      <div className="hidden lg:block lg:w-1/2 bg-gradient-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=1200&h=1600&fit=crop)',
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/80 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
          <h2 className="text-3xl font-bold mb-4">
            Comece sua jornada hoje
          </h2>
          <p className="text-lg opacity-90">
            Crie sua conta gratuitamente e descubra uma nova forma de ensinar e aprender.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 mb-8">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <GraduationCapIcon className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold gradient-text">EduConnect</span>
          </Link>

          <h1 className="text-3xl font-bold mb-2">Criar conta</h1>
          <p className="text-gray-600 mb-8">Preencha os dados para começar</p>

          {/* User Type Selection */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              type="button"
              onClick={() => setUserType('teacher')}
              className={`p-4 rounded-lg border-2 transition-all ${
                userType === 'teacher'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <GraduationCapIcon
                className={`mx-auto mb-2 ${
                  userType === 'teacher' ? 'text-primary-500' : 'text-gray-400'
                }`}
                size={32}
              />
              <p className={`font-medium ${userType === 'teacher' ? 'text-primary-500' : 'text-gray-600'}`}>
                Sou Professor
              </p>
            </button>
            <button
              type="button"
              onClick={() => setUserType('student')}
              className={`p-4 rounded-lg border-2 transition-all ${
                userType === 'student'
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <UsersIcon
                className={`mx-auto mb-2 ${
                  userType === 'student' ? 'text-primary-500' : 'text-gray-400'
                }`}
                size={32}
              />
              <p className={`font-medium ${userType === 'student' ? 'text-primary-500' : 'text-gray-600'}`}>
                Sou Aluno
              </p>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome completo
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input-field"
                placeholder="Seu nome"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                E-mail
              </label>
              <div className="relative">
                <MailIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="input-field pl-10"
                  placeholder="seu@email.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirmar senha
              </label>
              <input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="input-field"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                required
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                Concordo com os{' '}
                <Link href="#" className="text-primary-500 hover:text-primary-600">
                  Termos de Uso
                </Link>{' '}
                e{' '}
                <Link href="#" className="text-primary-500 hover:text-primary-600">
                  Política de Privacidade
                </Link>
              </label>
            </div>

            <button type="submit" className="btn-gradient w-full">
              Criar Conta
            </button>
          </form>

          <p className="mt-8 text-center text-gray-600">
            Já tem uma conta?{' '}
            <Link href="/login" className="text-primary-500 hover:text-primary-600 font-medium">
              Entrar
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
