import React, { useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { authService } from '../services/authService';
import toast from 'react-hot-toast';

export const ProfilePage: React.FC = () => {
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);

  const [form, setForm] = useState({
    name: user?.name ?? '',
    username: user?.username ?? '',
    email: user?.email ?? '',
    password: '',
    password_confirmation: '',
  });
  const [saving, setSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password && form.password !== form.password_confirmation) {
      toast.error('Konfirmasi password tidak cocok');
      return;
    }
    setSaving(true);
    try {
      const payload: Record<string, string> = {
        name: form.name,
        username: form.username,
        email: form.email,
      };
      if (form.password) {
        payload.password = form.password;
        payload.password_confirmation = form.password_confirmation;
      }
      const updated = await authService.updateProfile(payload);
      updateUser(updated);
      toast.success('Profil berhasil diperbarui');
      setForm((p) => ({ ...p, password: '', password_confirmation: '' }));
    } catch {
      toast.error('Gagal memperbarui profil');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full space-y-4 sm:space-y-5">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-slate-800">Profil Admin</h2>
        <p className="text-xs sm:text-sm text-slate-500">Perbarui informasi akun Anda</p>
      </div>

      {/* Avatar */}
      <div className="flex items-center gap-3.5 sm:gap-4 p-4 sm:p-5 bg-white rounded-xl border border-slate-200">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-blue-600 rounded-xl sm:rounded-2xl flex items-center justify-center shrink-0">
          <span className="text-white text-lg sm:text-xl font-bold">
            {user?.name?.charAt(0).toUpperCase() ?? 'A'}
          </span>
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-sm sm:text-base text-slate-800 truncate">{user?.name}</p>
          <p className="text-xs sm:text-sm text-slate-500 truncate">
            {user?.username ? `@${user.username} · ` : ''}{user?.email}
          </p>
          <span className="text-[11px] sm:text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 mt-1 inline-block capitalize">
            {user?.role?.replace('_', ' ') ?? 'admin'}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 space-y-3.5 sm:space-y-4">
        <h3 className="font-semibold text-slate-700 text-sm">Informasi Akun</h3>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Nama Lengkap</label>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Username</label>
          <input
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <hr className="border-slate-100" />
        <p className="text-xs text-slate-500">Kosongkan kolom password jika tidak ingin menggantinya</p>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Password Baru</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Minimal 8 karakter"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1.5">Konfirmasi Password</label>
          <input
            type="password"
            name="password_confirmation"
            value={form.password_confirmation}
            onChange={handleChange}
            placeholder="Ulangi password baru"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? 'Menyimpan...' : 'Simpan Perubahan'}
        </button>
      </form>
    </div>
  );
};
