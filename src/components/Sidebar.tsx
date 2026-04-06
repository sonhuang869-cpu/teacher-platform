'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
  HomeIcon,
  CalendarIcon,
  UsersIcon,
  VideoIcon,
  DollarIcon,
  BookIcon,
  SettingsIcon,
  LogoutIcon,
  MenuIcon,
  CloseIcon,
  GraduationCapIcon,
} from '@/icons';
import { currentTeacher } from '@/data/mockData';

const menuItems = [
  { icon: HomeIcon, label: 'Dashboard', href: '/dashboard' },
  { icon: CalendarIcon, label: 'Agenda', href: '/calendar' },
  { icon: UsersIcon, label: 'Alunos', href: '/students' },
  { icon: VideoIcon, label: 'Sala de Aula', href: '/classroom' },
  { icon: DollarIcon, label: 'Finanças', href: '/finances' },
  { icon: BookIcon, label: 'Materiais', href: '/materials' },
  { icon: SettingsIcon, label: 'Configurações', href: '/settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        {isMobileOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}
      </button>

      {/* Overlay */}
      {isMobileOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200
                   transform transition-transform duration-300 lg:translate-x-0
                   ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center gap-2 px-6 border-b border-gray-200">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <GraduationCapIcon className="text-white" size={24} />
            </div>
            <span className="text-xl font-bold gradient-text">EduConnect</span>
          </div>

          {/* User Info */}
          <div className="p-4 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <Image
                src={currentTeacher.avatar || ''}
                alt={currentTeacher.name}
                width={48}
                height={48}
                className="rounded-full"
              />
              <div>
                <p className="font-semibold text-gray-900">{currentTeacher.name}</p>
                <p className="text-sm text-gray-500">Professor</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`sidebar-link ${isActive ? 'sidebar-link-active' : ''}`}
                  onClick={() => setIsMobileOpen(false)}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-gray-200">
            <Link
              href="/"
              className="sidebar-link text-red-500 hover:bg-red-50 hover:text-red-600"
            >
              <LogoutIcon size={20} />
              <span>Sair</span>
            </Link>
          </div>
        </div>
      </aside>
    </>
  );
}
