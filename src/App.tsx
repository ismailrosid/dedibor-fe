import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AreaLayananPage from './pages/AreaLayananPage';
import LocalSeoAreaPage from './pages/LocalSeoAreaPage';
import NotFoundPage from './pages/NotFoundPage';
import { AdminQuickSwitch } from './components/common/AdminQuickSwitch';
import { PageTracker } from './components/common/PageTracker';

// Admin Dashboard
import { AdminLayout } from './admin/layouts/AdminLayout';
import { LoginPage } from './admin/pages/LoginPage';
import { DashboardPage } from './admin/pages/DashboardPage';
import { ServicesPage } from './admin/pages/ServicesPage';
import { ServiceFormPage } from './admin/pages/ServiceFormPage';
import { AreasPage } from './admin/pages/AreasPage';
import { GalleryPage } from './admin/pages/GalleryPage';
import { GalleryFormPage } from './admin/pages/GalleryFormPage';
import { TestimonialsPage } from './admin/pages/TestimonialsPage';
import { TestimonialFormPage } from './admin/pages/TestimonialFormPage';
import { ContentPage } from './admin/pages/ContentPage';
import { InquiriesPage } from './admin/pages/InquiriesPage';
import { SettingsPage } from './admin/pages/SettingsPage';
import { ProfilePage } from './admin/pages/ProfilePage';
import { AnalyticsPage } from './admin/pages/AnalyticsPage';

// Helper komponen untuk memastikan setiap navigasi rute dimulai dari posisi teratas
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageTracker />
      <AdminQuickSwitch />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/area-layanan" element={<AreaLayananPage />} />
        <Route path="/area-layanan/:slug" element={<LocalSeoAreaPage />} />

        {/* Admin Auth */}
        <Route path="/admin/login" element={<LoginPage />} />

        {/* Protected Admin Dashboard Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dasbor" replace />} />
          <Route path="dasbor" element={<DashboardPage />} />
          <Route path="layanan" element={<ServicesPage />} />
          <Route path="layanan/tambah" element={<ServiceFormPage />} />
          <Route path="layanan/edit/:id" element={<ServiceFormPage />} />
          <Route path="area-layanan" element={<AreasPage />} />
          <Route path="galeri" element={<GalleryPage />} />
          <Route path="galeri/tambah" element={<GalleryFormPage />} />
          <Route path="galeri/edit/:id" element={<GalleryFormPage />} />
          <Route path="testimoni" element={<TestimonialsPage />} />
          <Route path="testimoni/tambah" element={<TestimonialFormPage />} />
          <Route path="testimoni/edit/:id" element={<TestimonialFormPage />} />
          <Route path="konten" element={<ContentPage />} />
          <Route path="pelanggan" element={<InquiriesPage />} />
          <Route path="pengaturan" element={<SettingsPage />} />
          <Route path="profil" element={<ProfilePage />} />
          <Route path="analisis" element={<AnalyticsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
