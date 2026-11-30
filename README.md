# DEDI BOR - Frontend Company Profile (React + Vite + TypeScript)

Website company profile profesional untuk **DEDI BOR**, spesialis jasa pengeboran air tanah, instalasi sumur bor, pompa air, perpipaan, dan pembuatan grounding system.

---

## 🚀 Fitur & Struktur Baru: Area Layanan Minimalis & SEO Lokal

Sesuai revisi terbaru, section dan halaman **Area Layanan** telah dioptimalkan agar minimalis di homepage, memiliki halaman detail berjenjang, dan siap untuk SEO Lokal:

1. **Homepage — Area Layanan Ringkas & Bersih**:
   - **Judul Section:** *"Melayani Bogor dan Sekitarnya"*
   - **Deskripsi:** *"Berpusat di Gunung Putri, DEDI BOR melayani berbagai kebutuhan pengeboran air tanah, instalasi sumur bor, pompa air, dan grounding untuk berbagai wilayah."*
   - Menampilkan **5 card wilayah utama** (Bogor, Bekasi, Depok, Jakarta Timur, Cibubur dan sekitarnya) dengan label *Area Utama* / *Area Jangkauan* dan ikon minimalis.
   - **Tanpa daftar desa yang padat di homepage**.
   - Tombol CTA: *"Lihat Seluruh Area Layanan"* yang mengarah ke halaman khusus `/area-layanan`.
   - Card informasi proyek luar kota: *"Memiliki proyek di luar wilayah tersebut? DEDI BOR juga menerima permintaan pekerjaan dari luar kota sesuai kebutuhan dan jangkauan operasional"* dilengkapi tombol WhatsApp *"Konsultasikan Lokasi Anda"* dengan pesan otomatis terstruktur.

2. **Halaman Khusus Seluruh Area Layanan (`/area-layanan`)**:
   - Struktur berjenjang: **Provinsi ➔ Kabupaten / Kota ➔ Kecamatan ➔ Desa / Kelurahan**.
   - Menggunakan **Accordion & Expandable List**: Pengunjung dapat membuka Kabupaten, memilih Kecamatan, dan melihat desa/kelurahan yang dilayani tanpa membuat tampilan padat.
   - Dilengkapi **fitur pencarian real-time** (bisa mencari berdasarkan nama kecamatan maupun nama desa).
   - Label status: `Area Utama`, `Area Jangkauan`, dan `By Request`.

3. **Halaman SEO Lokal Dinamis (`/area-layanan/:slug`)**:
   - Rute dinamis untuk kata kunci pencarian lokal spesifik per wilayah:
     - `/area-layanan/gunung-putri`
     - `/area-layanan/bogor`
     - `/area-layanan/cileungsi`
     - `/area-layanan/jonggol`
     - `/area-layanan/bekasi`
     - `/area-layanan/depok`
     - `/area-layanan/cibubur`
   - Setiap halaman memiliki konten unik (analisis formasi geologi/tanah, estimasi kedalaman bor, rekomendasi jenis pompa, daftar desa/kelurahan, dan tombol konsultasi WhatsApp dengan pesan otomatis terarah).

---

## 📁 Struktur Direktori

```
c:\dedibor\
├── public/                 # Static assets (robots.txt, sitemap.xml)
├── src/
│   ├── components/
│   │   ├── common/         # ImageWithFallback, SectionBadge, FloatingWhatsApp, GalleryModal
│   │   ├── layout/         # TopBar, Navbar, Footer
│   │   └── sections/       # HeroSection, StatsSection, AboutSection, ServicesSection,
│   │                       # AdvantagesSection, EstimatorSection, GallerySection,
│   │                       # AreasSection (Minimalist 5 cards + CTA), TestimonialsSection,
│   │                       # FaqSection, ContactSection
│   ├── data/               # Mock data lokal terpisah (company, services, areasData, dll)
│   ├── pages/
│   │   ├── HomePage.tsx            # Homepage DEDI BOR
│   │   ├── AreaLayananPage.tsx     # Halaman khusus seluruh area (/area-layanan)
│   │   ├── LocalSeoAreaPage.tsx    # Halaman dinamis SEO lokal (/area-layanan/:slug)
│   │   └── NotFoundPage.tsx        # Halaman 404
│   ├── services/           # Axios Client & API Service Layer (Backend-ready)
│   ├── types/              # TypeScript Interfaces (ProvinceItem, RegencyItem, DistrictItem, LocalSeoAreaContent, dll)
│   ├── utils/              # Helper WhatsApp builder
│   ├── App.tsx             # Root router konfigurasi
│   ├── main.tsx
│   └── index.css
├── .env                    # VITE_API_BASE_URL
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## 🛠️ Menjalankan Project

```bash
# Mode pengembangan
npm run dev

# Kompilasi produksi
npm run build

# Uji hasil kompilasi
npm run preview
```
