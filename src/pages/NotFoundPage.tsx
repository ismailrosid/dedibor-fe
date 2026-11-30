import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-dark text-white flex items-center justify-center p-6 text-center">
      <div className="max-w-md">
        <div className="w-16 h-16 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center mx-auto mb-6">
          <span className="text-2xl font-extrabold">404</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white mb-3">Halaman Tidak Ditemukan</h1>
        <p className="text-slate-300 text-sm mb-8 leading-relaxed">
          Mohon maaf, halaman yang Anda cari tidak tersedia atau telah dipindahkan. Silakan kembali ke beranda DEDI BOR.
        </p>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-sky-500 text-white font-semibold text-sm px-6 py-3 rounded-xl shadow-lg transition"
        >
          <Home className="w-4 h-4" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
