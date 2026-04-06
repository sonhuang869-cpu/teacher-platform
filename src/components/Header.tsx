'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MenuIcon, CloseIcon, BellIcon, GraduationCapIcon } from '@/icons';

interface HeaderProps {
  isLoggedIn?: boolean;
}

export default function Header({ isLoggedIn = false }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <GraduationCapIcon className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold gradient-text">EduConnect</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {!isLoggedIn ? (
              <>
                <Link href="/#features" className="nav-link">
                  Recursos
                </Link>
                <Link href="/#how-it-works" className="nav-link">
                  Como Funciona
                </Link>
                <Link href="/#pricing" className="nav-link">
                  Preços
                </Link>
                <Link href="/#testimonials" className="nav-link">
                  Depoimentos
                </Link>
              </>
            ) : (
              <>
                <Link href="/dashboard" className="nav-link">
                  Dashboard
                </Link>
                <Link href="/calendar" className="nav-link">
                  Agenda
                </Link>
                <Link href="/students" className="nav-link">
                  Alunos
                </Link>
              </>
            )}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {!isLoggedIn ? (
              <>
                <Link href="/login" className="nav-link">
                  Entrar
                </Link>
                <Link href="/register" className="btn-gradient text-sm">
                  Começar Grátis
                </Link>
              </>
            ) : (
              <>
                <button className="relative p-2 text-gray-600 hover:text-primary-500 transition-colors">
                  <BellIcon size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <Link href="/dashboard" className="flex items-center gap-2">
                  <Image
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
                    alt="Avatar"
                    width={36}
                    height={36}
                    className="rounded-full"
                  />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col gap-4">
              {!isLoggedIn ? (
                <>
                  <Link href="/#features" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Recursos
                  </Link>
                  <Link href="/#how-it-works" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Como Funciona
                  </Link>
                  <Link href="/#pricing" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Preços
                  </Link>
                  <Link href="/#testimonials" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Depoimentos
                  </Link>
                  <hr className="my-2" />
                  <Link href="/login" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Entrar
                  </Link>
                  <Link href="/register" className="btn-gradient text-center text-sm" onClick={() => setIsMobileMenuOpen(false)}>
                    Começar Grátis
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/dashboard" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Dashboard
                  </Link>
                  <Link href="/calendar" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Agenda
                  </Link>
                  <Link href="/students" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Alunos
                  </Link>
                  <Link href="/classroom" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Sala de Aula
                  </Link>
                  <Link href="/finances" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Finanças
                  </Link>
                  <Link href="/materials" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Materiais
                  </Link>
                  <Link href="/settings" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                    Configurações
                  </Link>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
