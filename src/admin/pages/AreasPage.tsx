import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Search, ToggleLeft, ToggleRight } from 'lucide-react';
import { StatusBadge } from '../components/common/StatusBadge';
import { ConfirmModal } from '../components/common/ConfirmModal';
import adminApiClient from '../services/adminApiClient';
import type { AdminArea } from '../types/admin';
import toast from 'react-hot-toast';

const DUMMY: AdminArea[] = [
  { id: 1, name: 'Cibinong', slug: 'cibinong', province: 'Jawa Barat', regency: 'Kabupaten Bogor', district: 'Cibinong', tier: 'utama', is_active: true, created_at: '', updated_at: '' },
  { id: 2, name: 'Gunung Putri', slug: 'gunung-putri', province: 'Jawa Barat', regency: 'Kabupaten Bogor', district: 'Gunung Putri', tier: 'utama', is_active: true, created_at: '', updated_at: '' },
  { id: 3, name: 'Jonggol', slug: 'jonggol', province: 'Jawa Barat', regency: 'Kabupaten Bogor', district: 'Jonggol', tier: 'sekunder', is_active: true, created_at: '', updated_at: '' },
  { id: 4, name: 'Sentul', slug: 'sentul', province: 'Jawa Barat', regency: 'Kabupaten Bogor', district: 'Babakan Madang', tier: 'sekunder', is_active: true, created_at: '', updated_at: '' },
];

const TIER_COLORS: Record<string, string> = {
  utama: 'bg-blue-100 text-blue-700',
  sekunder: 'bg-purple-100 text-purple-700',
  tersier: 'bg-slate-100 text-slate-600',
};

export const AreasPage: React.FC = () => {
  const [areas, setAreas] = useState<AdminArea[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminArea | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLoading(true);
    adminApiClient
      .get<{ data: AdminArea[] }>('/areas')
      .then((r) => setAreas(r.data.data))
      .catch(() => setAreas(DUMMY))
      .finally(() => setLoading(false));
  }, []);

  const handleToggle = async (area: AdminArea) => {
    try {
      await adminApiClient.patch(`/areas/${area.id}/toggle`);
      setAreas((prev) => prev.map((a) => (a.id === area.id ? { ...a, is_active: !a.is_active } : a)));
      toast.success('Status area diperbarui');
    } catch {
      toast.error('Gagal mengubah status');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApiClient.delete(`/areas/${deleteTarget.id}`);
      setAreas((prev) => prev.filter((a) => a.id !== deleteTarget.id));
      toast.success('Area dihapus');
      setDeleteTarget(null);
    } catch {
      toast.error('Gagal menghapus area');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = areas.filter(
    (a) =>
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.regency.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800">Area Layanan</h2>
          <p className="text-xs sm:text-sm text-slate-500">Kelola wilayah cakupan layanan DEDI BOR</p>
        </div>
        <button className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-blue-600 text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors w-full sm:w-auto">
          <Plus size={15} />
          Tambah Area
        </button>
      </div>

      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari area atau kabupaten..."
          className="w-full sm:max-w-xs pl-9 pr-4 py-2 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Kecamatan</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide hidden sm:table-cell">Kabupaten</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Tier</th>
                  <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                  <th className="text-right px-3 sm:px-4 py-2.5 sm:py-3 text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wide">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((area) => (
                  <tr key={area.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 font-medium text-slate-800">{area.name}</td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-slate-500 hidden sm:table-cell">{area.regency}</td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] sm:text-xs font-medium capitalize ${TIER_COLORS[area.tier] ?? ''}`}>
                        {area.tier}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 whitespace-nowrap">
                      <StatusBadge value={area.is_active} />
                    </td>
                    <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-0.5 sm:gap-1 justify-end">
                        <button
                          onClick={() => handleToggle(area)}
                          className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          title={area.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                        >
                          {area.is_active ? <ToggleRight size={15} className="text-blue-500" /> : <ToggleLeft size={15} />}
                        </button>
                        <button className="p-1.5 sm:p-2 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors">
                          <Pencil size={14} />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(area)}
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
        title="Hapus Area?"
        message={`Area "${deleteTarget?.name}" akan dihapus permanen.`}
        confirmLabel="Ya, Hapus"
        dangerous
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
