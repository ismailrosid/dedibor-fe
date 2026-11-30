import React, { useState, useEffect } from 'react';
import {
  companyService,
  servicesService,
  advantagesService,
  galleryService,
  areasService,
  testimonialsService,
  faqsService,
} from '../services';
import {
  CompanyProfile,
  ServiceItem,
  AdvantageItem,
  GalleryItem,
  MainRegionCard,
  TestimonialItem,
  FaqItem,
} from '../types';

import { TopBar } from '../components/layout/TopBar';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

import { HeroSection } from '../components/sections/HeroSection';
import { StatsSection } from '../components/sections/StatsSection';
import { AboutSection } from '../components/sections/AboutSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import { AdvantagesSection } from '../components/sections/AdvantagesSection';
import { EstimatorSection } from '../components/sections/EstimatorSection';
import { GallerySection } from '../components/sections/GallerySection';
import { AreasSection } from '../components/sections/AreasSection';
import { TestimonialsSection } from '../components/sections/TestimonialsSection';
import { FaqSection } from '../components/sections/FaqSection';
import { ContactSection } from '../components/sections/ContactSection';
import { FloatingWhatsApp } from '../components/common/FloatingWhatsApp';

export const HomePage: React.FC = () => {
  // Initial state diambil dari getter lokal agar render pertama instan tanpa delay
  const [company, setCompany] = useState<CompanyProfile>(companyService.getInitialProfile());
  const [services, setServices] = useState<ServiceItem[]>(servicesService.getInitialServices());
  const [advantages, setAdvantages] = useState<AdvantageItem[]>(advantagesService.getInitialAdvantages());
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [mainRegions, setMainRegions] = useState<MainRegionCard[]>(areasService.getInitialMainRegions());
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(testimonialsService.getInitialTestimonials());
  const [faqs, setFaqs] = useState<FaqItem[]>(faqsService.getInitialFaqs());

  // Di background: panggil REST API (siap terhubung dengan Backend)
  useEffect(() => {
    let isMounted = true;

    const fetchBackendData = async () => {
      try {
        const [
          profileData,
          servicesRes,
          advantagesRes,
          galleryRes,
          areasRes,
          testimonialsRes,
          faqsRes,
        ] = await Promise.all([
          companyService.getProfile(),
          servicesService.getServices(),
          advantagesService.getAdvantages(),
          galleryService.getGallery(),
          areasService.getMainRegions(),
          testimonialsService.getTestimonials(),
          faqsService.getFaqs(),
        ]);

        if (isMounted) {
          if (profileData) setCompany(profileData);
          if (servicesRes && servicesRes.length > 0) setServices(servicesRes);
          if (advantagesRes && advantagesRes.length > 0) setAdvantages(advantagesRes);
          if (galleryRes) setGalleryItems(galleryRes);
          if (areasRes && areasRes.length > 0) setMainRegions(areasRes);
          if (testimonialsRes && testimonialsRes.length > 0) setTestimonials(testimonialsRes);
          if (faqsRes && faqsRes.length > 0) setFaqs(faqsRes);
        }
      } catch (err) {
        console.warn('Menggunakan data konfigurasi lokal DEDI BOR:', err);
      }
    };

    fetchBackendData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans">
      {/* Top Bar */}
      <TopBar company={company} />

      {/* Main Navbar */}
      <Navbar company={company} />

      {/* Main Content Sections */}
      <main className="flex-1">
        {/* A. Hero Section */}
        <HeroSection company={company} />

        {/* B. Key Stats & Engineering Credibility */}
        <StatsSection />

        {/* C. Tentang Kami */}
        <AboutSection company={company} />

        {/* D. Layanan Kami (6 Core Services) */}
        <ServicesSection services={services} whatsappNumber={company.whatsappNumber} />

        {/* E. Keunggulan Kami */}
        <AdvantagesSection advantages={advantages} />

        {/* Estimator & Consultation Calculator */}
        <EstimatorSection whatsappNumber={company.whatsappNumber} />

        {/* F. Galeri Pekerjaan */}
        <GallerySection galleryItems={galleryItems} whatsappNumber={company.whatsappNumber} />

        {/* G. Area Layanan */}
        <AreasSection mainRegions={mainRegions} whatsappNumber={company.whatsappNumber} />

        {/* H. Testimoni Pelanggan */}
        <TestimonialsSection testimonials={testimonials} />

        {/* I. FAQ */}
        <FaqSection faqs={faqs} whatsappNumber={company.whatsappNumber} />

        {/* J. CTA dan Kontak */}
        <ContactSection company={company} />
      </main>

      {/* K. Footer */}
      <Footer company={company} />

      {/* Floating WhatsApp Widget */}
      <FloatingWhatsApp whatsappNumber={company.whatsappNumber} />
    </div>
  );
};

export default HomePage;
