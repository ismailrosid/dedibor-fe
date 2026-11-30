import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Star, Loader2, Search } from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import { ConfirmModal } from '../components/common/ConfirmModal';
import adminApiClient from '../services/adminApiClient';
import type { AdminTestimonial } from '../types/admin';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const DUMMY: AdminTestimonial[] = [
  { id: 1, name: 'Pak Hendra', location: 'Cibinong, Bogor', rating: 5, content: 'Sangat puas dengan hasil pengeboran. Air keluar deras dan jernih!', service_type: 'Pengeboran', is_active: true, order: 1, created_at: '2025-01-01', updated_at: '2025-01-01' },
  { id: 2, name: 'Bu Sari', location: 'Jonggol, Bogor', rating: 5, content: 'Teknisi profesional dan rapih pekerjaannya. Sangat recommended!', service_type: 'Pompa Air', is_active: true, order: 2, created_at: '2025-01-05', updated_at: '2025-01-05' },
  { id: 3, name: 'Pak Budi', location: 'Gunung Putri, Bogor', rating: 4, content: 'Kerja cepat dan harga bersaing. Sumur sudah berfungsi normal.', service_type: 'Perawatan', is_active: true, order: 3, created_at: '2025-01-10', updated_at: '2025-01-10' },
];

export const TestimonialsPage: React.FC = () => {
  const [items, setItems] = useState<AdminTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminTestimonial | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLoading(true);
    adminApiClient
      .get<{ data: AdminTestimonial[] }>('/testimonials')
      .then((r) => setItems(r.data.data))
      .catch(() => setItems(DUMMY))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApiClient.delete(`/testimonials/${deleteTarget.id}`);
      setItems((prev) => prev.filter((t) => t.id !== deleteTarget.id));
      toast.success('Testimoni berhasil dihapus');
      setDeleteTarget(null);
    } catch {
      toast.error('Gagal menghapus testimoni');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = items.filter(
    (t) =>
      t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800">Testimoni</h2>
          <p className="text-xs sm:text-sm text-slate-500">Kelola ulasan pelanggan DEDI BOR</p>
        </div>
        <Link
          to="/admin/testimoni/tambah"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-blue-600 text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors w-full sm:w-auto"
        >
          <Plus size={15} />
          Tambah Testimoni
        </Link>
      </div>

      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama atau lokasi..."
          className="w-full sm:max-w-xs pl-9 pr-4 py-2 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 size={24} className="text-blue-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((t) => (
            <div key={t.id} className="bg-white rounded-xl border border-slate-200 p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-semibold text-slate-800">{t.name}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{t.location}</p>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={12}
                      className={s <= t.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}
                    />
                  ))}
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-3">"{t.content}"</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {t.service_type && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">{t.service_type}</span>
                  )}
                  <StatusBadge value={t.is_active} />
                </div>
                <div className="flex gap-1">
                  <Link
                    to={`/admin/testimoni/edit/${t.id}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                  >
                    <Pencil size={14} />
                  </Link>
                  <button
                    onClick={() => setDeleteTarget(t)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Hapus Testimoni?"
        message={`Testimoni dari "${deleteTarget?.name}" akan dihapus permanen.`}
        confirmLabel="Ya, Hapus"
        dangerous
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
