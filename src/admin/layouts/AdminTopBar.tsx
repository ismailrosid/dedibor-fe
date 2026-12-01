import React from 'react';
import { Menu, Bell, Bot } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useLocation } from 'react-router-dom';

const pageTitles: Record<string, string> = {
  '/admin/dasbor': 'Dasbor',
  '/admin/layanan': 'Manajemen Layanan',
  '/admin/area-layanan': 'Area Layanan',
  '/admin/galeri': 'Galeri Pekerjaan',
  '/admin/testimoni': 'Testimoni',
  '/admin/konten': 'Konten Website',
  '/admin/pelanggan': 'Calon Pelanggan',
  '/admin/pengaturan': 'Pengaturan Umum',
  '/admin/profil': 'Profil Admin',
  '/admin/analisis': 'Analisis Pengunjung',
};

interface AdminTopBarProps {
  onMenuClick: () => void;
  onAIClick: () => void;
}

export const AdminTopBar: React.FC<AdminTopBarProps> = ({ onMenuClick, onAIClick }) => {
  const { pathname } = useLocation();
  const user = useAuthStore((s) => s.user);

  // find exact or parent match
  const title = Object.entries(pageTitles).find(([k]) => pathname.startsWith(k))?.[1] ?? 'Admin';

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).slice(0, 2).join('').toUpperCase()
    : 'AD';

  return (
    <header className="h-12 sm:h-14 bg-white border-b border-slate-200 flex items-center px-3 sm:px-4 gap-2 sm:gap-3 shrink-0 sticky top-0 z-30">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-1.5 sm:p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors shrink-0"
        aria-label="Buka menu"
      >
        <Menu size={18} />
      </button>

      {/* Title */}
      <h1 className="text-slate-800 font-semibold text-sm sm:text-base flex-1 min-w-0 truncate">{title}</h1>

      {/* Right actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* AI button */}
        <button
          onClick={onAIClick}
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors text-xs sm:text-sm font-medium"
          title="AI Assistant"
        >
          <Bot size={15} />
          <span className="hidden sm:inline">AI Assistant</span>
        </button>

        {/* Notification bell */}
        <button className="relative p-1.5 sm:p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors">
          <Bell size={17} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-red-500 rounded-full" />
        </button>

        {/* User avatar */}
        <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-600 rounded-full flex items-center justify-center">
          <span className="text-white text-[11px] sm:text-xs font-semibold">{initials}</span>
        </div>
      </div>
    </header>
  );
};
