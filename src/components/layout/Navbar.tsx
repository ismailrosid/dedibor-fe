import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PhoneCall, Menu, X, Phone } from 'lucide-react';
import { CompanyProfile } from '../../types';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

interface NavbarProps {
  company: CompanyProfile;
}

export const Navbar: React.FC<NavbarProps> = ({ company }) => {
  const location = useLocation();
  const isAreaLayananPage = location.pathname.startsWith('/area-layanan');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(isAreaLayananPage ? 'area-layanan' : 'beranda');

  useEffect(() => {
    if (isAreaLayananPage) {
      setActiveSection('area-layanan');
    } else if (location.hash) {
      setActiveSection(location.hash.replace('#', ''));
    } else {
      setActiveSection('beranda');
    }

    const handleScroll = () => {
      if (window.scrollY > 30) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      if (isAreaLayananPage) return;

      // Deteksi section aktif
      const sections = ['beranda', 'tentang-kami', 'layanan', 'keunggulan', 'galeri', 'faq', 'kontak'];
      const scrollPos = window.scrollY + 140;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAreaLayananPage, location.hash]);

  const navLinks = [
    { name: 'Beranda', href: '/#beranda', id: 'beranda' },
    { name: 'Tentang Kami', href: '/#tentang-kami', id: 'tentang-kami' },
    { name: 'Layanan', href: '/#layanan', id: 'layanan' },
    { name: 'Keunggulan', href: '/#keunggulan', id: 'keunggulan' },
    { name: 'Galeri', href: '/#galeri', id: 'galeri' },
    { name: 'Area Layanan', href: '/area-layanan', id: 'area-layanan' },
    { name: 'FAQ', href: '/#faq', id: 'faq' },
    { name: 'Kontak', href: '/#kontak', id: 'kontak' },
  ];

  const waConsultUrl = buildWhatsAppUrl(
    company.whatsappNumber,
    'Halo DEDI BOR, saya ingin berkonsultasi mengenai jasa pengeboran air / grounding system. Mohon info lebih lanjut.'
  );

  return (
    <>
      <header
        id="main-header"
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200'
            : 'bg-white border-b border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo Brand */}
            <a href="/" className="flex items-center space-x-2.5 sm:space-x-3 group">
              <img
                src={company.logoUrl || '/logo.jpg'}
                alt="Logo DEDI BOR Sumur Bor & Pompa Air"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border border-slate-200/90 shadow-sm group-hover:scale-105 transition-transform duration-200 shrink-0 bg-white"
              />
              <div>
                <div className="flex items-baseline space-x-1">
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-brand-dark leading-none">DEDI</span>
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-brand-blue leading-none">BOR</span>
                </div>
                <span className="block text-[9px] sm:text-[10px] uppercase font-bold tracking-widest text-brand-blue mt-0.5 whitespace-nowrap">
                  SUMUR BOR &amp; POMPA AIR
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8 text-sm font-medium text-slate-700">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  className={`nav-link py-2 hover:text-brand-blue transition ${
                    activeSection === link.id ? 'active' : ''
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* Navbar CTA Button */}
            <div className="hidden sm:flex items-center space-x-3">
              <a
                href={waConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-brand-blue hover:bg-sky-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl shadow-md hover:shadow-sky-500/25 transition-all duration-200"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Hubungi Kami</span>
              </a>
            </div>

            {/* Mobile Menu Hamburger Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Buka Menu"
                className="p-2.5 rounded-xl text-slate-700 hover:text-brand-blue hover:bg-slate-100 transition focus:outline-none"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative ml-auto w-full max-w-xs bg-white h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto z-10 animate-slide-left">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                <div className="flex items-center space-x-2.5">
                  <img
                    src={company.logoUrl || '/logo.jpg'}
                    alt="Logo DEDI BOR"
                    className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0 bg-white"
                  />
                  <div className="flex items-baseline space-x-1">
                    <span className="text-xl font-extrabold text-brand-dark">DEDI</span>
                    <span className="text-xl font-extrabold text-brand-blue">BOR</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col space-y-3">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-semibold py-2 px-3 rounded-lg transition ${
                      activeSection === link.id
                        ? 'text-brand-blue bg-sky-50'
                        : 'text-slate-800 hover:text-brand-blue hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <a
                href={waConsultUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center space-x-2 bg-brand-blue text-white py-3 rounded-xl font-semibold shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>Hubungi Kami</span>
              </a>
              <p className="text-xs text-center text-slate-500 mt-4">
                Layanan Cepat Wilayah Jabodetabek
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
