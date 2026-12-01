import React, { useEffect, useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import adminApiClient from '../services/adminApiClient';
import toast from 'react-hot-toast';

interface Setting {
  key: string;
  label: string;
  value: string;
  type: 'text' | 'tel' | 'email' | 'url' | 'textarea';
  placeholder?: string;
}

const DEFAULT_SETTINGS: Setting[] = [
  { key: 'company_name', label: 'Nama Perusahaan', value: 'DEDI BOR', type: 'text' },
  { key: 'tagline', label: 'Tagline', value: 'Pengeboran & Grounding Terpercaya', type: 'text' },
  { key: 'phone', label: 'Nomor WhatsApp', value: '6281383112047', type: 'tel' },
  { key: 'email', label: 'Email', value: '', type: 'email', placeholder: 'info@dedibor.com' },
  { key: 'address', label: 'Alamat', value: 'Kp. Pabuaran RT.02/RW.12 No.103, Cikeas Udik, Kec. Gn. Putri, Kab. Bogor 16456', type: 'textarea' },
  { key: 'operating_hours', label: 'Jam Operasional', value: 'Setiap Hari 07.00 - 17.00 WIB', type: 'text' },
  { key: 'google_maps_url', label: 'Google Maps URL', value: '', type: 'url', placeholder: 'https://maps.google.com/...' },
  { key: 'meta_title', label: 'Meta Title Website', value: 'DEDI BOR - Jasa Pengeboran Sumur & Grounding Bogor', type: 'text' },
  { key: 'meta_description', label: 'Meta Description', value: '', type: 'textarea', placeholder: 'Deskripsi singkat untuk SEO...' },
];

export const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<Setting[]>(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setLoading(true);
    adminApiClient
      .get<{ data: Record<string, string> }>('/settings')
      .then((r) => {
        const data = r.data.data;
        setSettings((prev) =>
          prev.map((s) => ({ ...s, value: data[s.key] ?? s.value }))
        );
      })
      .catch(() => {/* use defaults */})
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => prev.map((s) => (s.key === key ? { ...s, value } : s)));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload: Record<string, string> = {};
    settings.forEach((s) => { payload[s.key] = s.value; });
    try {
      await adminApiClient.put('/settings', payload);
      toast.success('Pengaturan berhasil disimpan');
    } catch {
      toast.error('Gagal menyimpan pengaturan');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-800">Pengaturan Umum</h2>
        <p className="text-xs sm:text-sm text-slate-500">Kelola informasi dan konfigurasi website DEDI BOR</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-4 sm:space-y-5">
        {loading ? (
          <div className="flex items-center justify-center py-10">
            <Loader2 size={24} className="text-blue-500 animate-spin" />
          </div>
        ) : (
          <>
            {settings.map((setting) => (
              <div key={setting.key}>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">{setting.label}</label>
                {setting.type === 'textarea' ? (
                  <textarea
                    value={setting.value}
                    onChange={(e) => handleChange(setting.key, e.target.value)}
                    rows={3}
                    placeholder={setting.placeholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                ) : (
                  <input
                    type={setting.type}
                    value={setting.value}
                    onChange={(e) => handleChange(setting.key, e.target.value)}
                    placeholder={setting.placeholder}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                )}
              </div>
            ))}

            <button
              type="submit"
              disabled={saving}
              className="w-full py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {saving ? 'Menyimpan...' : 'Simpan Pengaturan'}
            </button>
          </>
        )}
      </form>
    </div>
  );
};
