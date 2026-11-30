import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { ImageUploader } from '../components/common/ImageUploader';
import { AIButton } from '../components/ai/AIButton';
import adminApiClient from '../services/adminApiClient';
import type { AdminService, UploadedFile } from '../types/admin';
import toast from 'react-hot-toast';

export const ServiceFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [images, setImages] = useState<UploadedFile[]>([]);

  const [form, setForm] = useState({
    title: '',
    slug: '',
    short_desc: '',
    full_desc: '',
    badge: '',
    order: 1,
    is_active: true,
  });

  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    adminApiClient
      .get<{ data: AdminService }>(`/services/${id}`)
      .then((r) => {
        const s = r.data.data;
        setForm({
          title: s.title,
          slug: s.slug,
          short_desc: s.short_desc,
          full_desc: s.full_desc ?? '',
          badge: s.badge ?? '',
          order: s.order,
          is_active: s.is_active,
        });
        setImages(
          s.images.map((img) => ({
            preview: img.image_url,
            name: img.alt_text ?? img.image_key,
            alt_text: img.alt_text ?? '',
            is_main: img.is_main,
            uploaded: true,
            r2_key: img.image_key,
            public_url: img.image_url,
          }))
        );
      })
      .catch(() => toast.error('Gagal memuat data layanan'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const autoSlug = (title: string) =>
    title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
      ...(name === 'title' ? { slug: autoSlug(value) } : {}),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.short_desc) {
      toast.error('Judul dan deskripsi singkat wajib diisi');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        images: images
          .filter((f) => f.uploaded && f.r2_key)
          .map((f) => ({
            r2_key: f.r2_key,
            public_url: f.public_url,
            alt_text: f.alt_text,
            is_main: f.is_main,
          })),
      };

      if (isEdit) {
        await adminApiClient.put(`/services/${id}`, payload);
        toast.success('Layanan berhasil diperbarui');
      } else {
        await adminApiClient.post('/services', payload);
        toast.success('Layanan berhasil ditambahkan');
      }
      navigate('/admin/layanan');
    } catch {
      toast.error('Gagal menyimpan layanan. Coba lagi.');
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
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate('/admin/layanan')}
          className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 transition-colors"
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h2 className="text-lg font-bold text-slate-800">
            {isEdit ? 'Edit Layanan' : 'Tambah Layanan'}
          </h2>
          <p className="text-sm text-slate-500">
            {isEdit ? 'Perbarui informasi layanan' : 'Tambahkan layanan baru ke website'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Basic info card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-semibold text-slate-700 text-sm">Informasi Dasar</h3>

          {/* Title */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium text-slate-700">Judul Layanan *</label>
              <AIButton
                fieldLabel="judul layanan"
                prompt="Buatkan judul layanan pengeboran sumur bor yang profesional, singkat, dan SEO-friendly"
                onResult={(text) => setForm((p) => ({ ...p, title: text, slug: autoSlug(text) }))}
              />
            </div>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Jasa Pengeboran Air Tanah"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Slug */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">Slug URL</label>
            <input
              name="slug"
              value={form.slug}
              onChange={handleChange}
              placeholder="jasa-pengeboran-air-tanah"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-600 font-mono placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
            />
          </div>

          {/* Badge & Order */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1.5">Badge / Label</label>
              <input
                name="badge"
                value={form.badge}
                onChange={handleChange}
                placeholder="Paling Populer"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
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
          </div>

          {/* Active toggle */}
          <div className="flex items-center gap-3">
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

        {/* Description card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
          <h3 className="font-semibold text-slate-700 text-sm">Deskripsi</h3>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium text-slate-700">Deskripsi Singkat *</label>
              <AIButton
                fieldLabel="deskripsi singkat"
                prompt={`Buatkan deskripsi singkat (1-2 kalimat, maks 150 karakter) untuk layanan: ${form.title || 'pengeboran sumur bor'}`}
                onResult={(text) => setForm((p) => ({ ...p, short_desc: text }))}
              />
            </div>
            <textarea
              name="short_desc"
              value={form.short_desc}
              onChange={handleChange}
              rows={2}
              placeholder="Deskripsi singkat layanan yang ditampilkan di kartu layanan..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              required
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-sm font-medium text-slate-700">Deskripsi Lengkap</label>
              <AIButton
                fieldLabel="deskripsi lengkap"
                prompt={`Buatkan deskripsi lengkap (3-4 paragraf) yang informatif dan SEO-friendly untuk layanan: ${form.title || 'pengeboran sumur bor'} oleh DEDI BOR di Kabupaten Bogor`}
                onResult={(text) => setForm((p) => ({ ...p, full_desc: text }))}
              />
            </div>
            <textarea
              name="full_desc"
              value={form.full_desc}
              onChange={handleChange}
              rows={6}
              placeholder="Deskripsi lengkap layanan..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            />
          </div>
        </div>

        {/* Images card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
          <h3 className="font-semibold text-slate-700 text-sm">Foto Layanan</h3>
          <ImageUploader
            multiple
            value={images}
            onChange={setImages}
            maxFiles={5}
            label="Unggah foto layanan"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pb-6">
          <button
            type="button"
            onClick={() => navigate('/admin/layanan')}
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
            {saving ? 'Menyimpan...' : 'Simpan Layanan'}
          </button>
        </div>
      </form>
    </div>
  );
};
