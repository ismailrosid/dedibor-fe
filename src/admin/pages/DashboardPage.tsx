import React, { useEffect, useState } from 'react';
import { /* Wrench, MapPin, */ Image, /* Star, Users, FileQuestion, Bell, */ TrendingUp } from 'lucide-react';
import { StatCard } from '../components/common/StatCard';
import { dashboardService } from '../services/dashboardService';
import type { DashboardStats } from '../types/admin';
import { useAuthStore } from '../store/authStore';

const DUMMY_STATS: DashboardStats = {
  total_services: 6,
  total_gallery: 12,
  total_testimonials: 8,
  total_areas: 24,
  total_inquiries: 47,
  new_inquiries: 5,
  total_faqs: 10,
};

export const DashboardPage: React.FC = () => {
  const user = useAuthStore((s) => s.user);
  const [stats, setStats] = useState<DashboardStats>(DUMMY_STATS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    dashboardService
      .getStats()
      .then(setStats)
      .catch(() => setStats(DUMMY_STATS))
      .finally(() => setLoading(false));
  }, []);

  const firstName = user?.name?.split(' ')[0] ?? 'Admin';

  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Selamat Pagi' : hour < 15 ? 'Selamat Siang' : hour < 18 ? 'Selamat Sore' : 'Selamat Malam';

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Welcome */}
      <div className="bg-gradient-to-br from-slate-900 to-blue-900 rounded-xl sm:rounded-2xl p-4 sm:p-6 text-white">
        <p className="text-blue-300 text-xs sm:text-sm font-medium">{greeting},</p>
        <h2 className="text-lg sm:text-2xl font-bold mt-0.5 sm:mt-1">{firstName} 👋</h2>
        <p className="text-slate-300 text-xs sm:text-sm mt-1.5 sm:mt-2 leading-relaxed">
          Selamat datang di Admin Dashboard DEDI BOR. Kelola konten website Anda dari sini.
        </p>
        {/* {stats.new_inquiries > 0 && (
          <div className="mt-3 sm:mt-4 inline-flex items-center gap-2 bg-blue-500/30 border border-blue-400/40 rounded-lg sm:rounded-xl px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs sm:text-sm">
            <Bell size={14} className="text-blue-300 shrink-0" />
            <span>Ada <strong>{stats.new_inquiries} calon pelanggan baru</strong> yang perlu ditindaklanjuti</span>
          </div>
        )} */}
      </div>

      {/* Stats grid */}
      <div>
        <h3 className="text-xs sm:text-sm font-semibold text-slate-500 mb-2.5 sm:mb-3 uppercase tracking-wider">Ringkasan Data</h3>
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 ${loading ? 'opacity-60' : ''}`}>
          {/* <StatCard title="Total Layanan" value={stats.total_services} icon={<Wrench size={20} />} color="blue" /> */}
          <StatCard title="Galeri Pekerjaan" value={stats.total_gallery} icon={<Image size={20} />} color="purple" />
          {/* <StatCard title="Testimoni" value={stats.total_testimonials} icon={<Star size={20} />} color="orange" /> */}
          {/* <StatCard title="Area Layanan" value={stats.total_areas} icon={<MapPin size={20} />} color="green" /> */}
          {/* <StatCard
            title="Calon Pelanggan"
            value={stats.total_inquiries}
            icon={<Users size={20} />}
            color="slate"
            description={`${stats.new_inquiries} baru`}
          /> */}
          {/* <StatCard title="FAQ" value={stats.total_faqs} icon={<FileQuestion size={20} />} color="blue" /> */}
          <StatCard title="Website Status" value="Aktif" icon={<TrendingUp size={20} />} color="green" description="Online 24/7" />
        </div>
      </div>

      {/* Quick links */}
      <div>
        <h3 className="text-xs sm:text-sm font-semibold text-slate-500 mb-2.5 sm:mb-3 uppercase tracking-wider">Akses Cepat</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {[
            // { label: 'Tambah Layanan', href: '/admin/layanan/tambah', icon: <Wrench size={15} /> },
            { label: 'Upload Galeri', href: '/admin/galeri/tambah', icon: <Image size={15} /> },
            // { label: 'Lihat Leads', href: '/admin/pelanggan', icon: <Users size={15} /> },
            // { label: 'Kelola FAQ', href: '/admin/konten', icon: <FileQuestion size={15} /> },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="flex items-center gap-2 p-3 sm:p-4 bg-white rounded-xl border border-slate-200 text-slate-700 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 transition-all text-xs sm:text-sm font-medium min-w-0"
            >
              <span className="text-slate-400 shrink-0">{item.icon}</span>
              <span className="truncate">{item.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
