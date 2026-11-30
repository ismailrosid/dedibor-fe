import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe, LayoutDashboard } from 'lucide-react';
import { useAuthStore } from '../../admin/store/authStore';

/**
 * Floating quick-switch button between the admin dashboard and public website.
 * On public pages, it only renders when an active admin session exists in localStorage.
 */
export const AdminQuickSwitch: React.FC = () => {
  const { pathname } = useLocation();
  const isAdmin = useAuthStore((s) => s.isAuthenticated && Boolean(s.token));

  const isAdminRoute = pathname.startsWith('/admin');

  if (isAdminRoute) {
    if (pathname === '/admin/login' || !isAdmin) return null;

    return (
      <Link
        to="/"
        title="Buka halaman depan website"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-slate-900/20 border border-slate-700/80 transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <Globe className="w-4 h-4 text-sky-400" />
        <span>Lihat Website</span>
      </Link>
    );
  }

  if (!isAdmin) return null;

  return (
    <Link
      to="/admin/dasbor"
      title="Kembali ke Panel Admin"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-blue-600/30 border border-blue-500/60 transition-all duration-200 hover:scale-105 active:scale-95"
    >
      <LayoutDashboard className="w-4 h-4" />
      <span>Panel Admin</span>
    </Link>
  );
};
