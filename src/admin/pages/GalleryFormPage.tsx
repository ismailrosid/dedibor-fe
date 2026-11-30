import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Loader2, Send, Sparkles } from 'lucide-react';
import { ImageUploader } from '../components/common/ImageUploader';
import { AIButton } from '../components/ai/AIButton';
import { CustomSelect } from '../../components/common/CustomSelect';
import adminApiClient from '../services/adminApiClient';
import { aiService } from '../services/aiService';
import { regionService } from '../services/regionService';
import type { AdminGalleryItem, RegionOption, UploadedFile } from '../types/admin';
import toast from 'react-hot-toast';

const CATEGORIES = [
  { value: 'pengeboran', label: 'Pengeboran' },
  { value: 'pompa', label: 'Pompa Air' },
  { value: 'instalasi', label: 'Instalasi & Casing' },
  { value: 'perawatan', label: 'Perawatan & Kuras' },
  { value: 'grounding', label: 'Grounding & Penangkal Petir' },
];

const toTitleCase = (str: string) =>
  str
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());

export const GalleryFormPage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [images, setImages] = useState<UploadedFile[]>([]);
  const [revisionPrompt, setRevisionPrompt] = useState('');
  const [revising, setRevising] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const descRef = useRef<HTMLTextAreaElement>(null);

  const clearError = (field: string) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const [form, setForm] = useState({
    title: '',
    category: 'pengeboran',
    category_name: 'Pengeboran',
    province: '',
    regency: '',
    district: '',
    village: '',
    address_detail: '',
    description: '',
    is_featured: false,
  });

  // Region hierarchy states
  const [provinces, setProvinces] = useState<RegionOption[]>([]);
  const [regencies, setRegencies] = useState<RegionOption[]>([]);
  const [districts, setDistricts] = useState<RegionOption[]>([]);
  const [villages, setVillages] = useState<RegionOption[]>([]);

  const [selectedProvId, setSelectedProvId] = useState('');
  const [selectedRegId, setSelectedRegId] = useState('');
  const [selectedDistId, setSelectedDistId] = useState('');
  const [selectedVillId, setSelectedVillId] = useState('');

  const [loadingProv, setLoadingProv] = useState(false);
  const [loadingReg, setLoadingReg] = useState(false);
  const [loadingDist, setLoadingDist] = useState(false);
  const [loadingVill, setLoadingVill] = useState(false);

  // Auto-resize description textarea
  useEffect(() => {
    const el = descRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(el.scrollHeight + 4, 84)}px`;
  }, [form.description, loading]);

  // Load initial provinces
  useEffect(() => {
    setLoadingProv(true);
    regionService
      .getProvinces()
      .then(setProvinces)
      .catch(() => toast.error('Gagal memuat daftar provinsi'))
      .finally(() => setLoadingProv(false));
  }, []);

  // Load regencies when province changes
  useEffect(() => {
    if (!selectedProvId) {
      setRegencies([]);
      return;
    }
    setLoadingReg(true);
    regionService
      .getRegencies(selectedProvId)
      .then(setRegencies)
      .catch(() => toast.error('Gagal memuat kota/kabupaten'))
      .finally(() => setLoadingReg(false));
  }, [selectedProvId]);

  // Load districts when regency changes
  useEffect(() => {
    if (!selectedRegId) {
      setDistricts([]);
      return;
    }
    setLoadingDist(true);
    regionService
      .getDistricts(selectedRegId)
      .then(setDistricts)
      .catch(() => toast.error('Gagal memuat kecamatan'))
      .finally(() => setLoadingDist(false));
  }, [selectedRegId]);

  // Load villages when district changes
  useEffect(() => {
    if (!selectedDistId) {
      setVillages([]);
      return;
    }
    setLoadingVill(true);
    regionService
      .getVillages(selectedDistId)
      .then(setVillages)
      .catch(() => toast.error('Gagal memuat desa/kelurahan'))
      .finally(() => setLoadingVill(false));
  }, [selectedDistId]);

  // Load existing gallery item on edit
  useEffect(() => {
    if (!isEdit) return;
    setLoading(true);
    adminApiClient
      .get<{ data: AdminGalleryItem }>(`/gallery/${id}`)
      .then(async (r) => {
        const g = r.data.data;
        setForm({
          title: g.title,
          category: g.category,
          category_name: g.category_name,
          province: g.province ?? '',
          regency: g.regency ?? '',
          district: g.district ?? '',
          village: g.village ?? '',
          address_detail: g.address_detail ?? '',
          description: g.description ?? '',
          is_featured: g.is_featured,
        });
        setImages(
          g.images.map((img) => ({
            preview: img.image_url,
            name: img.alt_text ?? img.image_key,
            alt_text: img.alt_text ?? '',
            is_main: img.is_main,
            uploaded: true,
            r2_key: img.image_key,
            public_url: img.image_url,
          }))
        );

        // Pre-populate region dropdown IDs by matching names
        if (g.province) {
          const provs = provinces.length ? provinces : await regionService.getProvinces();
          const prov = provs.find((p) => p.name.toLowerCase() === g.province?.toLowerCase());
          if (prov) {
            setSelectedProvId(prov.id);
            if (g.regency) {
              const regs = await regionService.getRegencies(prov.id);
              const reg = regs.find((x) => x.name.toLowerCase() === g.regency?.toLowerCase());
              if (reg) {
                setSelectedRegId(reg.id);
                if (g.district) {
                  const dists = await regionService.getDistricts(reg.id);
                  const dist = dists.find((x) => x.name.toLowerCase() === g.district?.toLowerCase());
                  if (dist) {
                    setSelectedDistId(dist.id);
                    if (g.village) {
                      const vills = await regionService.getVillages(dist.id);
                      const vill = vills.find((x) => x.name.toLowerCase() === g.village?.toLowerCase());
                      if (vill) setSelectedVillId(vill.id);
                    }
                  }
                }
              }
            }
          }
        }
      })
      .catch(() => toast.error('Gagal memuat data galeri'))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  const handleCategoryChange = (value: string) => {
    const cat = CATEGORIES.find((c) => c.value === value);
    setForm((prev) => ({
      ...prev,
      category: value,
      category_name: cat?.label ?? value,
    }));
  };

  const handleProvinceChange = (provId: string) => {
    const found = provinces.find((p) => p.id === provId);
    setSelectedProvId(provId);
    setSelectedRegId('');
    setSelectedDistId('');
    setSelectedVillId('');
    clearError('province');
    setForm((prev) => ({
      ...prev,
      province: found ? toTitleCase(found.name) : '',
      regency: '',
      district: '',
      village: '',
    }));
  };

  const handleRegencyChange = (regId: string) => {
    const found = regencies.find((r) => r.id === regId);
    setSelectedRegId(regId);
    setSelectedDistId('');
    setSelectedVillId('');
    clearError('regency');
    setForm((prev) => ({
      ...prev,
      regency: found ? toTitleCase(found.name) : '',
      district: '',
      village: '',
    }));
  };

  const handleDistrictChange = (distId: string) => {
    const found = districts.find((d) => d.id === distId);
    setSelectedDistId(distId);
    setSelectedVillId('');
    clearError('district');
    setForm((prev) => ({
      ...prev,
      district: found ? toTitleCase(found.name) : '',
      village: '',
    }));
  };

  const handleVillageChange = (villId: string) => {
    const found = villages.find((v) => v.id === villId);
    setSelectedVillId(villId);
    clearError('village');
    setForm((prev) => ({
      ...prev,
      village: found ? toTitleCase(found.name) : '',
    }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    clearError(name);
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const composedLocation = [form.village, form.district, form.regency, form.province]
    .filter(Boolean)
    .join(', ');

  const aiLocation = form.address_detail.trim()
    ? `${form.address_detail.trim()}, ${composedLocation}`
    : composedLocation;

  const validateFields = (requireDescription: boolean) => {
    const nextErrors: Record<string, string> = {};
    if (!form.title.trim()) nextErrors.title = 'Judul Pekerjaan wajib diisi';
    if (!form.category) nextErrors.category = 'Kategori wajib diisi';
    if (!form.province) nextErrors.province = 'Provinsi wajib diisi';
    if (!form.regency) nextErrors.regency = 'Kota / Kabupaten wajib diisi';
    if (!form.district) nextErrors.district = 'Kecamatan wajib diisi';
    if (!form.village) nextErrors.village = 'Desa / Kelurahan wajib diisi';
    if (requireDescription && !form.description.trim()) {
      nextErrors.description = 'Deskripsi Pekerjaan wajib diisi';
    }
    if (requireDescription && images.filter((f) => f.uploaded && f.r2_key).length < 1) {
      nextErrors.images = 'Minimal 1 foto dokumentasi wajib diunggah';
    }
    setErrors(nextErrors);
    const firstErrorKey = Object.keys(nextErrors)[0];
    if (firstErrorKey) {
      requestAnimationFrame(() => {
        const el = document.querySelector(`[data-field="${firstErrorKey}"]`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    return Object.keys(nextErrors).length === 0;
  };

  const validateBeforeAI = () => {
    if (!validateFields(false)) {
      toast.error('Isi Judul, Kategori & Lokasi lengkap dulu.');
      return false;
    }
    return true;
  };

  const handleRevision = async () => {
    const instruction = revisionPrompt.trim();
    if (!instruction || revising) return;
    if (!validateBeforeAI()) return;
    setRevising(true);
    try {
      const raw = await aiService.assist({
        prompt: instruction,
        page: '/admin/galeri',
        mode: 'inline',
        params: {
          category: form.category_name,
          location: aiLocation,
          title: form.title || form.category_name,
          content_type: 'gallery_documentation',
          current_text: form.description,
        },
      });
      const cleaned = raw.trim().replace(/^["'«»]|["'«»]$/g, '').trim();
      setForm((p) => ({ ...p, description: cleaned }));
      setRevisionPrompt('');
      toast.success('Deskripsi berhasil direvisi AI');
    } catch {
      toast.error('Gagal merevisi deskripsi. Coba lagi.');
    } finally {
      setRevising(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateFields(true)) {
      toast.error('Lengkapi semua field wajib (*).');
      return;
    }
    setSaving(true);
    try {
      const payload = {
        ...form,
        location: composedLocation,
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
        await adminApiClient.put(`/gallery/${id}`, payload);
        toast.success('Item galeri berhasil diperbarui');
      } else {
        await adminApiClient.post('/gallery', payload);
        toast.success('Item galeri berhasil ditambahkan');
      }
      navigate('/admin/galeri');
    } catch {
      toast.error('Gagal menyimpan item galeri');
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
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <button
          onClick={() => navigate('/admin/galeri')}
          className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:bg-slate-100 transition-colors shrink-0"
        >
          <ArrowLeft size={16} />
        </button>
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-800">
            {isEdit ? 'Edit Galeri Pekerjaan' : 'Tambah Galeri Pekerjaan'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {isEdit ? 'Perbarui dokumentasi pekerjaan' : 'Tambahkan dokumentasi proyek baru'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4 sm:space-y-5">
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3.5 sm:space-y-4">
          <h3 className="font-semibold text-slate-700 text-xs sm:text-sm">Detail Proyek</h3>

          <div data-field="title">
            <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">
              Judul Pekerjaan <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Isi judul pekerjaan"
              className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 ${
                errors.title
                  ? 'border-red-400 focus:ring-red-500'
                  : 'border-slate-200 focus:ring-blue-500'
              }`}
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Cth: Pengeboran Sumur Bor 80 Meter
            </p>
            {errors.title && <p className="text-[11px] text-red-500 mt-1">{errors.title}</p>}
          </div>

          <div data-field="category">
            <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">
              Kategori <span className="text-red-500">*</span>
            </label>
            <CustomSelect
              value={form.category}
              onChange={handleCategoryChange}
              options={CATEGORIES}
              placeholder="Pilih kategori..."
              buttonClassName={`!font-normal sm:!px-3.5 ${errors.category ? '!border-red-400' : '!border-slate-200'}`}
            />
            {errors.category && <p className="text-[11px] text-red-500 mt-1">{errors.category}</p>}
          </div>

          {/* Cascading Region Selectors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <div data-field="province">
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">
                Provinsi <span className="text-red-500">*</span>
              </label>
              <CustomSelect
                searchable
                searchPlaceholder="Cari provinsi..."
                value={selectedProvId}
                onChange={handleProvinceChange}
                options={provinces.map((p) => ({ value: p.id, label: toTitleCase(p.name) }))}
                placeholder="Pilih provinsi..."
                loading={loadingProv}
                buttonClassName={`!font-normal sm:!px-3.5 ${errors.province ? '!border-red-400' : '!border-slate-200'}`}
              />
              {errors.province && <p className="text-[11px] text-red-500 mt-1">{errors.province}</p>}
            </div>
            <div data-field="regency">
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">
                Kota / Kabupaten <span className="text-red-500">*</span>
              </label>
              <CustomSelect
                searchable
                searchPlaceholder="Cari kota/kabupaten..."
                value={selectedRegId}
                onChange={handleRegencyChange}
                options={regencies.map((r) => ({ value: r.id, label: toTitleCase(r.name) }))}
                placeholder="Pilih kota/kabupaten..."
                disabled={!selectedProvId}
                loading={loadingReg}
                buttonClassName={`!font-normal sm:!px-3.5 ${errors.regency ? '!border-red-400' : '!border-slate-200'}`}
              />
              {errors.regency && <p className="text-[11px] text-red-500 mt-1">{errors.regency}</p>}
            </div>
            <div data-field="district">
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">
                Kecamatan <span className="text-red-500">*</span>
              </label>
              <CustomSelect
                searchable
                searchPlaceholder="Cari kecamatan..."
                value={selectedDistId}
                onChange={handleDistrictChange}
                options={districts.map((d) => ({ value: d.id, label: toTitleCase(d.name) }))}
                placeholder="Pilih kecamatan..."
                disabled={!selectedRegId}
                loading={loadingDist}
                buttonClassName={`!font-normal sm:!px-3.5 ${errors.district ? '!border-red-400' : '!border-slate-200'}`}
              />
              {errors.district && <p className="text-[11px] text-red-500 mt-1">{errors.district}</p>}
            </div>
            <div data-field="village">
              <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">
                Desa / Kelurahan <span className="text-red-500">*</span>
              </label>
              <CustomSelect
                searchable
                searchPlaceholder="Cari desa/kelurahan..."
                value={selectedVillId}
                onChange={handleVillageChange}
                options={villages.map((v) => ({ value: v.id, label: toTitleCase(v.name) }))}
                placeholder="Pilih desa/kelurahan..."
                disabled={!selectedDistId}
                loading={loadingVill}
                buttonClassName={`!font-normal sm:!px-3.5 ${errors.village ? '!border-red-400' : '!border-slate-200'}`}
              />
              {errors.village && <p className="text-[11px] text-red-500 mt-1">{errors.village}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-medium text-slate-700 mb-1.5">
              Detail Alamat
            </label>
            <textarea
              name="address_detail"
              value={form.address_detail}
              onChange={handleChange}
              rows={3}
              placeholder="Detail alamat"
              className="w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
            />
            <p className="text-[11px] text-slate-400 mt-1">
              Cth: Nama Kampung / Perumahan / Cluster, RT/RW, atau patokan lokasi
            </p>
          </div>

          <div data-field="description">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs sm:text-sm font-medium text-slate-700">
                Deskripsi Pekerjaan <span className="text-red-500">*</span>
              </label>
              <AIButton
                fieldLabel="deskripsi galeri"
                onBeforeClick={validateBeforeAI}
                params={{
                  category: form.category_name,
                  location: aiLocation,
                  title: form.title,
                  content_type: 'gallery_documentation',
                }}
                prompt="Tolong buatkan deskripsi dokumentasi proyek yang telah dikerjakan secara singkat (2-3 kalimat)"
                onResult={(text) => {
                  clearError('description');
                  setForm((p) => ({ ...p, description: text }));
                }}
              />
            </div>
            <textarea
              ref={descRef}
              name="description"
              value={form.description}
              readOnly
              rows={3}
              placeholder="Klik 'Bantu AI' untuk membuat deskripsi, lalu revisi melalui kolom di bawah..."
              className={`w-full px-3 py-2 sm:px-3.5 sm:py-2.5 rounded-xl border bg-slate-50 text-xs sm:text-sm text-slate-700 placeholder-slate-400 focus:outline-none resize-none overflow-y-auto cursor-default min-h-[84px] ${
                errors.description ? 'border-red-400' : 'border-slate-200'
              }`}
            />
            {errors.description && (
              <p className="text-[11px] text-red-500 mt-1">{errors.description}</p>
            )}

            {/* Conversational AI Revision Input */}
            <div className="mt-2 flex items-center gap-2">
              <div className="relative flex-1">
                <Sparkles size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-500 pointer-events-none" />
                <input
                  type="text"
                  value={revisionPrompt}
                  onChange={(e) => setRevisionPrompt(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleRevision();
                    }
                  }}
                  disabled={revising}
                  placeholder="Minta revisi AI"
                  className="w-full pl-8 pr-3 py-2 sm:py-2.5 rounded-xl border border-blue-200 bg-blue-50/40 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors disabled:opacity-60"
                />
              </div>
              <button
                type="button"
                onClick={handleRevision}
                disabled={revising || !revisionPrompt.trim()}
                className="px-3.5 py-2 sm:py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-medium hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-1.5 shrink-0"
              >
                {revising ? <Loader2 size={14} className="animate-spin" /> : <Send size={14} />}
                <span className="hidden sm:inline">{revising ? 'Merevisi...' : 'Kirim'}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <input
              type="checkbox"
              id="is_featured"
              name="is_featured"
              checked={form.is_featured}
              onChange={handleChange}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
            />
            <label htmlFor="is_featured" className="text-xs sm:text-sm font-medium text-slate-700">
              Jadikan Unggulan
            </label>
          </div>
        </div>

        <div data-field="images" className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3">
          <h3 className="font-semibold text-slate-700 text-xs sm:text-sm">
            Foto Dokumentasi <span className="text-red-500">*</span>
          </h3>
          <ImageUploader
            multiple
            value={images}
            onChange={(files) => {
              setImages(files);
              if (files.length > 0) clearError('images');
            }}
            maxFiles={8}
            hasError={!!errors.images}
            label="Unggah foto dokumentasi"
          />
          {errors.images && <p className="text-[11px] text-red-500">{errors.images}</p>}
        </div>

        <div className="flex gap-3 pb-6">
          <button
            type="button"
            onClick={() => navigate('/admin/galeri')}
            className="flex-1 sm:flex-none px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl border border-slate-200 text-slate-600 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 sm:flex-none px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-blue-600 text-white text-xs sm:text-sm font-semibold hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
          >
            {saving ? <Loader2 size={15} className="animate-spin" /> : <Save size={15} />}
            {saving ? 'Menyimpan...' : 'Simpan Galeri'}
          </button>
        </div>
      </form>
    </div>
  );
};
