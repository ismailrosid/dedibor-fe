import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: "pengeboran-air-tanah",
    category: "drilling",
    title: "Jasa Pengeboran Air Tanah",
    shortDesc: "Pengeboran sumur bor untuk kebutuhan rumah tangga, industri, dan komersial.",
    fullDesc: "Layanan pengeboran air tanah menggunakan mesin hidrolik dan gearbox modern dengan tim ahli geologi dan mekanik berpengalaman. Mampu menembus berbagai jenis formasi tanah dan batuan keras untuk mencapai lapisan akuifer air bersih bebas bau dan zat besi.",
    specs: [
      "Sumur Dangkal / Standar Rumah Tangga (20m - 40m)",
      "Deep Well Industri & Pabrik (60m - 150m+)",
      "Survei Titik Geolistrik & Pendeteksi Akuifer Air",
      "Penentuan Diameter Pipa Casing 4\", 5\", 6\", hingga 8\""
    ],
    imageUrl: "/images/services/pengeboran-sumur-tanah.jpg",
    badge: "Layanan Populer",
    order: 1,
    isActive: true
  },
  {
    id: "instalasi-sumur-bor",
    category: "drilling",
    title: "Jasa Instalasi Sumur Bor",
    shortDesc: "Instalasi dan pemasangan sistem sumur bor lengkap berstandar teknis.",
    fullDesc: "Konstruksi sumur bor yang kokoh dan tahan lama meliputi pemasangan pipa casing AW tebal, pembuatan saringan (screen filter) presisi, pengisian sand pack / kerikil penyaring, serta proses pencucian sumur untuk menjamin air keluar jernih dan awet.",
    specs: [
      "Pemasangan Casing PVC Kelas AW / Pipa Besi Galvanis",
      "Pembuatan Saringan Screen Filter Anti Pasir",
      "Pemasangan Gravel / Sand Pack Berkualitas",
      "Pemberian Dudukan Pondasi Head Well Cor Beton"
    ],
    imageUrl: "/images/services/instalasi-sumur-casing.jpg",
    badge: "Standar SNI",
    order: 2,
    isActive: true
  },
  {
    id: "instalasi-perbaikan-pompa",
    category: "pump",
    title: "Jasa Instalasi & Perbaikan Pompa Air",
    shortDesc: "Pemasangan, penggantian, perawatan, dan perbaikan pompa air.",
    fullDesc: "Solusi menyeluruh untuk berbagai jenis pompa air, mulai dari Jet Pump rumah tangga hingga Pompa Submersible (satelit) kapasitas tinggi. Penanganan akurat untuk masalah mesin dengung, debit mengecil, pipa hisap bocor, maupun kerusakan kapasitor/dinamo.",
    specs: [
      "Instalasi Pompa Submersible (Deep Well Pump)",
      "Pemasangan & Servis Jet Pump / Semi Jet",
      "Penggantian Bearing, Seal, Kapasitor & Impeller",
      "Pemasangan Radar Otomatis & Panel Kontrol Pompa"
    ],
    imageUrl: "/images/services/instalasi-pompa-submersible.jpg",
    badge: "Garansi Pasang",
    order: 3,
    isActive: true
  },
  {
    id: "pengeboran-pembuatan-grounding",
    category: "grounding",
    title: "Jasa Pengeboran & Pembuatan Grounding",
    shortDesc: "Pengeboran lubang grounding, pemasangan elektroda dan kabel grounding, pengisian material grounding, hingga pengecoran.",
    fullDesc: "Pembuatan grounding rod proteksi petir dan netralisasi kebocoran arus listrik untuk rumah tinggal, gedung bertingkat, gardu listrik, tower BTS, dan area pabrik. Dikerjakan hingga mencapai nilai resistansi tanah yang aman di bawah standar (< 5 Ohm atau < 2 Ohm).",
    specs: [
      "Pengeboran Lubang Grounding Kedalaman 6m - 30m",
      "Pemasangan Copper Rod (Tembaga Murni) & Kabel BC / NYA",
      "Injeksi Material Bentonite / Semen Konduktif Pengurang Resistansi",
      "Pengecoran Bak Kontrol (Inspection Box) & Uji Earth Tester"
    ],
    imageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    badge: "Target < 5 Ohm",
    order: 4,
    isActive: true
  },
  {
    id: "instalasi-perpipaan-air",
    category: "plumbing",
    title: "Jasa Instalasi Perpipaan Air",
    shortDesc: "Instalasi jaringan pipa dan distribusi air.",
    fullDesc: "Pemasangan jalur perpipaan distribusi air bersih dari sumur bor menuju toren penampungan (water tank) hingga ke kran dan instalasi gedung. Menggunakan sistem penyambungan pipa HDPE, PPR panas-dingin, atau PVC bertekanan tinggi dengan flow air lancar.",
    specs: [
      "Pemasangan Pipa HDPE, PVC AW, & PPR Sanitair",
      "Instalasi Toren Air / Tangki Penampung & Pompa Pendorong (Booster)",
      "Sistem Distribusi Air Gedung & Kompleks Perumahan",
      "Pendeteksian & Perbaikan Kebocoran Pipa Tersembunyi"
    ],
    imageUrl: "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=800&q=80",
    badge: "Rapi & Presisi",
    order: 5,
    isActive: true
  },
  {
    id: "perawatan-sumur-bor",
    category: "maintenance",
    title: "Jasa Perawatan Sumur Bor",
    shortDesc: "Perawatan, pemeriksaan, dan perbaikan sumur bor.",
    fullDesc: "Layanan peremajaan sumur bor lama yang mengalami penurunan debit, air keruh, berpasir, atau bau lumpur. Menggunakan teknik air-jetting, chemical flushing aman, dan pengukuran ulang kedalaman untuk mengembalikan performa sumur seperti baru.",
    specs: [
      "Pengurasan Sumur Bor Metode Air-Jetting Kompresor",
      "Pembersihan Endapan Lumpur & Pasir di Dasar Sumur",
      "Perbaikan Casing Rusak atau Tertimbun",
      "Pengujian Uji Debit (Pumping Test) & Uji Kejernihan Air"
    ],
    imageUrl: "/images/services/perawatan-kuras-sumur.jpg",
    badge: "Performa Maksimal",
    order: 6,
    isActive: true
  }
];
