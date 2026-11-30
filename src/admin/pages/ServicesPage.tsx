import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2, Search } from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import { ConfirmModal } from '../components/common/ConfirmModal';
import adminApiClient from '../services/adminApiClient';
import type { AdminService } from '../types/admin';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const DUMMY: AdminService[] = [
  {
    id: 1, title: 'Jasa Pengeboran Air Tanah', slug: 'pengeboran-air-tanah',
    short_desc: 'Pengeboran sumur dengan kedalaman hingga 120m menggunakan mesin modern.',
    order: 1, is_active: true, images: [], created_at: '', updated_at: '',
  },
  {
    id: 2, title: 'Jasa Instalasi Sumur Bor', slug: 'instalasi-sumur-bor',
    short_desc: 'Pemasangan casing, screen, dan pompa submersible lengkap.',
    order: 2, is_active: true, images: [], created_at: '', updated_at: '',
  },
  {
    id: 3, title: 'Jasa Pompa Air (Jet Pump / Submersible)', slug: 'pompa-air',
    short_desc: 'Pemasangan dan servis pompa jet pump & submersible.',
    order: 3, is_active: true, images: [], created_at: '', updated_at: '',
  },
  {
    id: 4, title: 'Jasa Grounding System / Penangkal Petir', slug: 'grounding-penangkal-petir',
    short_desc: 'Instalasi grounding dan penangkal petir untuk perlindungan bangunan.',
    order: 4, is_active: true, images: [], created_at: '', updated_at: '',
  },
  {
    id: 5, title: 'Jasa Instalasi Perpipaan Air', slug: 'instalasi-perpipaan',
    short_desc: 'Instalasi sistem perpipaan air bersih dari sumur ke rumah.',
    order: 5, is_active: true, images: [], created_at: '', updated_at: '',
  },
  {
    id: 6, title: 'Jasa Perawatan / Kuras Sumur Bor', slug: 'perawatan-kuras-sumur',
    short_desc: 'Pembersihan dan kuras sumur bor untuk menjaga kualitas air.',
    order: 6, is_active: true, images: [], created_at: '', updated_at: '',
  },
];

export const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<AdminService[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminService | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLoading(true);
    adminApiClient
      .get<{ data: AdminService[] }>('/services')
      .then((r) => setServices(r.data.data))
      .catch(() => setServices(DUMMY))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (svc: AdminService) => {
    try {
      await adminApiClient.patch(`/services/${svc.id}/toggle`);
      setServices((prev) =>
        prev.map((s) => (s.id === svc.id ? { ...s, is_active: !s.is_active } : s))
      );
      toast.success(`Layanan ${!svc.is_active ? 'diaktifkan' : 'dinonaktifkan'}`);
    } catch {
      toast.error('Gagal mengubah status layanan');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApiClient.delete(`/services/${deleteTarget.id}`);
      setServices((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      toast.success('Layanan berhasil dihapus');
      setDeleteTarget(null);
    } catch {
      toast.error('Gagal menghapus layanan');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = services.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800">Manajemen Layanan</h2>
          <p className="text-xs sm:text-sm text-slate-500">Kelola layanan yang ditampilkan di website</p>
        </div>
        <Link
          to="/admin/layanan/tambah"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-blue-600 text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors w-full sm:w-auto"
        >
          <Plus size={15} />
          Tambah Layanan
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari layanan..."
          className="w-full sm:max-w-xs pl-9 pr-4 py-2 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 size={24} className="text-blue-500 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-400 text-xs sm:text-sm">Tidak ada layanan ditemukan</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">#</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Layanan</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide hidden sm:table-cell">Deskripsi</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                  <th className="text-right px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((svc, i) => (
                  <tr key={svc.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-slate-400 font-mono text-[11px] sm:text-xs">{svc.order ?? i + 1}</td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 max-w-[140px] sm:max-w-none">
                      <p className="font-medium text-slate-800 truncate sm:whitespace-normal">{svc.title}</p>
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-slate-500 max-w-xs truncate hidden sm:table-cell">
                      {svc.short_desc}
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 whitespace-nowrap">
                      <StatusBadge value={svc.is_active} />
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-0.5 sm:gap-1 justify-end">
                        <button
                          onClick={() => handleToggle(svc)}
                          className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title={svc.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                        >
                          {svc.is_active ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                        <Link
                          to={`/admin/layanan/edit/${svc.id}`}
                          className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title="Edit"
                        >
                          <Pencil size={14} />
                        </Link>
                        <button
                          onClick={() => setDeleteTarget(svc)}
                          className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                          title="Hapus"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Hapus Layanan?"
        message={`Layanan "${deleteTarget?.title}" akan dihapus secara permanen. Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel="Ya, Hapus"
        dangerous
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
