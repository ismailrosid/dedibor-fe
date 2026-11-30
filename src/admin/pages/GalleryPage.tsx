import React, { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Loader2, Image as ImageIcon, Search, Star } from 'lucide-react';
import { ConfirmModal } from '../components/common/ConfirmModal';
import adminApiClient from '../services/adminApiClient';
import type { AdminGalleryItem } from '../types/admin';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';

const DUMMY: AdminGalleryItem[] = [
  { id: 1, title: 'Pengeboran Sumur 80m Cibinong', slug: 'pengeboran-sumur-80m-cibinong', category: 'pengeboran', category_name: 'Pengeboran', location: 'Cibinong, Bogor', order: 1, is_featured: true, images: [], created_at: '', updated_at: '' },
  { id: 2, title: 'Instalasi Pompa Submersible', slug: 'instalasi-pompa-submersible', category: 'pompa', category_name: 'Pompa Air', location: 'Jonggol, Bogor', order: 2, is_featured: false, images: [], created_at: '', updated_at: '' },
];

export const GalleryPage: React.FC = () => {
  const [items, setItems] = useState<AdminGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<AdminGalleryItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setLoading(true);
    adminApiClient
      .get<{ data: AdminGalleryItem[] }>('/gallery')
      .then((r) => setItems(r.data.data))
      .catch(() => setItems(DUMMY))
      .finally(() => setLoading(false));
  }, []);

  const handleToggleFeatured = async (item: AdminGalleryItem) => {
    try {
      await adminApiClient.patch(`/gallery/${item.id}/toggle-featured`);
      setItems((prev) =>
        prev.map((i) => (i.id === item.id ? { ...i, is_featured: !i.is_featured } : i))
      );
      toast.success(!item.is_featured ? 'Dijadikan unggulan' : 'Dihapus dari unggulan');
    } catch {
      toast.error('Gagal mengubah status unggulan');
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminApiClient.delete(`/gallery/${deleteTarget.id}`);
      setItems((prev) => prev.filter((i) => i.id !== deleteTarget.id));
      toast.success('Item galeri dihapus');
      setDeleteTarget(null);
    } catch {
      toast.error('Gagal menghapus item galeri');
    } finally {
      setDeleting(false);
    }
  };

  const filtered = items.filter((i) =>
    i.title.toLowerCase().includes(search.toLowerCase()) ||
    (i.location ?? '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4 sm:space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800">Galeri Pekerjaan</h2>
          <p className="text-xs sm:text-sm text-slate-500">Kelola dokumentasi pekerjaan DEDI BOR</p>
        </div>
        <Link
          to="/admin/galeri/tambah"
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-blue-600 text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors w-full sm:w-auto"
        >
          <Plus size={15} />
          Tambah Galeri
        </Link>
      </div>

      <div className="relative">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Cari judul atau lokasi..."
          className="w-full sm:max-w-xs pl-9 pr-4 py-2 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 size={24} className="text-blue-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 items-start">
          {filtered.map((item) => {
            const mainImg = item.images.find((i) => i.is_main) ?? item.images[0];
            return (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-slate-300 transition-colors">
                <div className="w-full bg-slate-100 relative">
                  {mainImg ? (
                    <img src={mainImg.image_url} alt={mainImg.alt_text ?? item.title} className="w-full h-auto max-w-full block" />
                  ) : (
                    <div className="w-full aspect-video flex flex-col items-center justify-center gap-2 text-slate-400">
                      <ImageIcon size={28} />
                      <p className="text-xs">Belum ada foto</p>
                    </div>
                  )}
                  {item.is_featured && (
                    <span className="absolute top-2 left-2 bg-amber-500 text-white text-xs font-semibold px-2 py-0.5 rounded-lg">
                      Unggulan
                    </span>
                  )}
                  <span className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-0.5 rounded-lg">
                    {item.images.length} foto
                  </span>
                </div>
                <div className="p-4">
                  <p className="font-semibold text-slate-800 text-sm line-clamp-1">{item.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.location ?? item.category_name}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">{item.category_name}</span>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(item)}
                        className={`p-1.5 rounded-lg transition-colors ${
                          item.is_featured
                            ? 'text-amber-500 bg-amber-50 hover:bg-amber-100'
                            : 'text-slate-400 hover:text-amber-500 hover:bg-amber-50'
                        }`}
                        title={item.is_featured ? 'Hapus dari unggulan' : 'Jadikan unggulan'}
                      >
                        <Star size={14} fill={item.is_featured ? 'currentColor' : 'none'} />
                      </button>
                      <Link
                        to={`/admin/galeri/edit/${item.id}`}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                      >
                        <Pencil size={14} />
                      </Link>
                      <button
                        onClick={() => setDeleteTarget(item)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Hapus Item Galeri?"
        message={`"${deleteTarget?.title}" beserta semua foto akan dihapus permanen.`}
        confirmLabel="Ya, Hapus"
        dangerous
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
