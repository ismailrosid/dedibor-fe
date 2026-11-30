import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Loader2, Star } from 'lucide-react';
import { AIButton } from '../components/ai/AIButton';
import adminApiClient from '../services/adminApiClient';
import type { AdminTestimonial } from '../types/admin';
import toast from 'react-hot-toast';

export const TestimonialFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: '',
    location: '',
    rating: 5,
    content: '',
    service_type: 'Pengeboran',
    order: 1,
    is_active: true,
  });

  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    adminApiClient
      .get<{ data: AdminTestimonial }>(`/testimonials/${id}`)
      .then((r) => {
        const t = r.data.data;
        setForm({
          name: t.name,
          location: t.location,
          rating: t.rating,
          content: t.content,
          service_type: t.service_type ?? 'Pengeboran',
          order: t.order,
          is_active: t.is_active,
        });
      })
      .catch(() => toast.error('Gagal memuat data testimoni'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.content) {
      toast.error('Nama dan isi testimoni wajib diisi');
      return;
    }
    setSaving(true);
    try {
      if (isEdit) {
        await adminApiClient.put(`/testimonials/${id}`, form);
        toast.success('Testimoni berhasil diperbarui');
      } else {
        await adminApiClient.post('/testimonials', form);
        toast.success('Testimoni berhasil ditambahkan');
      }
      navigate('/admin/testimoni');
    } catch {
      toast.error('Gagal menyimpan testimoni');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 size={28} className="text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate('/admin/testimoni')}
          className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            {isEdit ? 'Edit Testimoni' : 'Tambah Testimoni'}
          </h2>
          <p className="text-sm text-slate-500">
            {isEdit ? 'Perbarui ulasan pelanggan' : 'Tambahkan ulasan pelanggan baru'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Pelanggan *</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Pak Hendra"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Lokasi *</label>
            <input
              name="location"
              value={form.location}
              onChange={handleChange}
              placeholder="Cibinong, Bogor"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Jenis Layanan</label>
            <input
              name="service_type"
              value={form.service_type}
              onChange={handleChange}
              placeholder="Pengeboran"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Rating</label>
            <div className="flex items-center gap-1.5 pt-1.5">
              {[1, 2, 3, 4, 5].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setForm((p) => ({ ...p, rating: r }))}
                  className="p-1 focus:outline-none"
                >
                  <Star
                    size={22}
                    className={
                      r <= form.rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-slate-200 hover:text-amber-200'
                    }
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium text-slate-700">Isi Testimoni *</label>
            <AIButton
              fieldLabel="isi testimoni"
              prompt={`Rapikan dan perbaiki kalimat testimoni pelanggan berikut agar terdengar natural dan meyakinkan: "${form.content || 'Pekerjaan sumur bor rapi dan air jernih'}"`}
              onResult={(text) => setForm((p) => ({ ...p, content: text }))}
            />
          </div>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            rows={4}
            placeholder="Ulasan pelanggan..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4 items-center">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Urutan</label>
            <input
              type="number"
              name="order"
              value={form.order}
              onChange={handleChange}
              min={1}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-3 pt-6">
            <input
              type="checkbox"
              id="is_active"
              name="is_active"
              checked={form.is_active}
              onChange={handleChange}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="is_active" className="text-sm font-medium text-slate-700">
              Tampilkan di website
            </label>
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('/admin/testimoni')}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? 'Menyimpan...' : 'Simpan Testimoni'}
          </button>
        </div>
      </form>
    </div>
  );
};
