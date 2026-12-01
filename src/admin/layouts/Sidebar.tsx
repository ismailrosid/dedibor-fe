import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  // Wrench,
  // MapPin,
  Image,
  // Star,
  // FileText,
  // Users,
  // Settings,
  // User,
  X,
  ChevronRight,
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { authService } from '../services/authService';

interface NavItem {
  label: string;
  to: string;
  icon: React.ReactNode;
}

const mainNav: NavItem[] = [
  { label: 'Dasbor', to: '/admin/dasbor', icon: <LayoutDashboard size={18} /> },
  { label: 'Analisis', to: '/admin/analisis', icon: <BarChart3 size={18} /> },
  // { label: 'Layanan', to: '/admin/layanan', icon: <Wrench size={18} /> },
  // { label: 'Area Layanan', to: '/admin/area-layanan', icon: <MapPin size={18} /> },
  { label: 'Galeri Pekerjaan', to: '/admin/galeri', icon: <Image size={18} /> },
  // { label: 'Testimoni', to: '/admin/testimoni', icon: <Star size={18} /> },
  // { label: 'Konten Website', to: '/admin/konten', icon: <FileText size={18} /> },
  // { label: 'Calon Pelanggan', to: '/admin/pelanggan', icon: <Users size={18} /> },
];

// const settingsNav: NavItem[] = [
//   { label: 'Pengaturan Umum', to: '/admin/pengaturan', icon: <Settings size={18} /> },
//   { label: 'Profil Admin', to: '/admin/profil', icon: <User size={18} /> },
// ];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await authService.logout();
    } catch {
      // ignore
    } finally {
      clearAuth();
      navigate('/admin/login');
    }
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2.5 sm:gap-3 px-3 py-2 sm:py-2.5 rounded-lg text-[13px] sm:text-sm font-medium transition-all duration-150 ${
      isActive
        ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <>
      {/* Overlay mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 left-0 z-50 h-[100dvh] lg:h-full w-[250px] max-w-[82vw] sm:w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static lg:z-auto`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="Logo DEDI BOR"
              className="w-9 h-9 rounded-full bg-white object-cover shadow-sm shrink-0"
            />
            <div>
              <p className="text-white font-bold text-sm leading-none">DEDI BOR</p>
              <p className="text-slate-500 text-xs mt-0.5">Admin Dashboard</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-slate-500 hover:text-white transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 scrollbar-hide">
          <p className="px-3 pb-2 text-xs font-semibold text-slate-600 uppercase tracking-wider">
            Menu Utama
          </p>
          {mainNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={linkClass}
              onClick={onClose}
            >
              <span className="shrink-0">{item.icon}</span>
              <span>{item.label}</span>
              <ChevronRight size={14} className="ml-auto opacity-30" />
            </NavLink>
          ))}

          {/* <div className="pt-4">
            <p className="px-3 pb-2 text-xs font-semibold text-slate-600 uppercase tracking-wider">
              Pengaturan
            </p>
            {settingsNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClass}
                onClick={onClose}
              >
                <span className="shrink-0">{item.icon}</span>
                <span>{item.label}</span>
                <ChevronRight size={14} className="ml-auto opacity-30" />
              </NavLink>
            ))}
          </div> */}
        </nav>

        {/* Logout */}
        <div className="px-3 py-4 border-t border-slate-800 shrink-0">
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-red-900/40 hover:text-red-400 transition-all duration-150 disabled:opacity-50"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            {loggingOut ? 'Keluar...' : 'Keluar'}
          </button>
        </div>
      </aside>
    </>
  );
};
