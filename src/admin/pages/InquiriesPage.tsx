import React, { useEffect, useState } from 'react';
import { Plus, Trash2, Loader2, Search } from 'lucide-react';
import { ConfirmModal } from '../components/common/ConfirmModal';
import adminApiClient from '../services/adminApiClient';
import type { AdminInquiry } from '../types/admin';
import toast from 'react-hot-toast';

const DUMMY: AdminInquiry[] = [
  { id: 1, name: 'Ahmad Fauzi', phone: '081234567890', service: 'Pengeboran', location: 'Cibinong', message: 'Saya ingin konsultasi pengeboran sumur', status: 'baru', source: 'website', created_at: '2025-11-20T08:00:00Z', updated_at: '2025-11-20T08:00:00Z' },
  { id: 2, name: 'Siti Rahma', phone: '082345678901', service: 'Pompa Air', location: 'Jonggol', message: 'Pompa saya rusak, bisa servis?', status: 'diproses', source: 'whatsapp', created_at: '2025-11-19T09:30:00Z', updated_at: '2025-11-19T10:00:00Z' },
  { id: 3, name: 'Budi Santoso', phone: '083456789012', service: 'Grounding', location: 'Sentul', status: 'selesai', source: 'website', created_at: '2025-11-15T14:00:00Z', updated_at: '2025-11-16T08:00:00Z' },
];

const STATUS_OPTIONS = ['baru', 'diproses', 'selesai', 'dibatalkan'] as const;

export const InquiriesPage: React.FC = () => {
  const [items, setItems] = useState<AdminInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminInquiry | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLoading(true);
    adminApiClient
      .get<{ data: AdminInquiry[] }>('/inquiries')
      .then((r) => setItems(r.data.data))
      .catch(() => setItems(DUMMY))
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (item: AdminInquiry, status: AdminInquiry['status']) => {
    try {
      await adminApiClient.patch(`/inquiries/${item.id}/status`, { status });
      setItems((prev) => prev.map((i) => (i.id === item.id ? { ...i, status } : i)));
      toast.success('Status diperbarui');
    } catch {
      toast.error('Gagal mengubah status');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApiClient.delete(`/inquiries/${deleteTarget.id}`);
      setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id));
      toast.success('Data dihapus');
      setDeleteTarget(null);
    } catch {
      toast.error('Gagal menghapus data');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = items.filter(
    (i) =>
      i.name.toLowerCase().includes(search.toLowerCase()) ||
      i.phone.includes(search) ||
      (i.location ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const newCount = items.filter((i) => i.status === 'baru').length;

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800">Calon Pelanggan</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Kelola leads dan pertanyaan dari calon pelanggan
            {newCount > 0 && (
              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-semibold">
                {newCount} baru
              </span>
            )}
          </p>
        </div>
        <button className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-blue-600 text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors w-full sm:w-auto">
          <Plus size={15} />
          Tambah Manual
        </button>
      </div>

      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari nama, telepon, lokasi..."
          className="w-full sm:max-w-sm pl-9 pr-4 py-2 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 size={24} className="text-blue-500 animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Nama</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide hidden sm:table-cell">Telepon</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide hidden md:table-cell">Layanan</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide hidden lg:table-cell">Lokasi</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                  <th className="text-right px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5">
                      <p className="font-medium text-slate-800">{item.name}</p>
                      <p className="text-[11px] text-slate-400 sm:hidden">{item.phone}</p>
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-slate-600 hidden sm:table-cell">
                      <a href={`https://wa.me/${item.phone.replace(/^0/, '62')}`} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors">
                        {item.phone}
                      </a>
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-slate-500 hidden md:table-cell">{item.service ?? '-'}</td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-slate-500 hidden lg:table-cell">{item.location ?? '-'}</td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 whitespace-nowrap">
                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item, e.target.value as AdminInquiry['status'])}
                        className="text-[11px] sm:text-xs rounded-lg border border-slate-200 px-2 py-1 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s} className="capitalize">{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 whitespace-nowrap">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => setDeleteTarget(item)}
                          className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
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
        title="Hapus Data?"
        message={`Data calon pelanggan "${deleteTarget?.name}" akan dihapus permanen.`}
        confirmLabel="Ya, Hapus"
        dangerous
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
