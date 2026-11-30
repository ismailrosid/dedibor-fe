import { GalleryItem } from '../types';

export const galleryData: GalleryItem[] = [
  {
    id: "gal-1",
    title: "Proses Pengeboran Sumur Bor Rumah Tinggal",
    category: "drilling",
    categoryName: "Pengeboran Sumur",
    location: "Cibubur, Jawa Barat",
    imageUrl: "/images/services/pengeboran-sumur-tanah.jpg",
    desc: "Pengeboran sumur sedalam 35 meter menggunakan mesin bor hidrolik untuk mendapatkan sumber air bersih jernih.",
    order: 1,
    featured: true
  },
  {
    id: "gal-2",
    title: "Instalasi Casing & Pompa Submersible",
    category: "pump",
    categoryName: "Pompa Air",
    location: "Gunung Putri, Bogor",
    imageUrl: "/images/services/instalasi-pompa-submersible.jpg",
    desc: "Pemasangan pompa satelit 1.5 HP dan pipa casing AW 4 inci dengan sambungan kabel kedap air anti bocor.",
    order: 2,
    featured: true
  },
  {
    id: "gal-3",
    title: "Pengeboran Lubang Grounding Listrik Gedung",
    category: "grounding",
    categoryName: "Grounding System",
    location: "Kawasan Industri Bekasi",
    imageUrl: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80",
    desc: "Pengeboran grounding 12 meter dan penanaman copper rod dengan pengisian bentonite untuk proteksi panel pabrik.",
    order: 3,
    featured: true
  },
  {
    id: "gal-4",
    title: "Instalasi Casing & Konstruksi Sumur Bor",
    category: "drilling",
    categoryName: "Konstruksi Sumur",
    location: "Depok, Jawa Barat",
    imageUrl: "/images/services/instalasi-sumur-casing.jpg",
    desc: "Pemasangan dan penyambungan pipa casing sumur bor AW tebal dengan konstruksi head well siap pakai.",
    order: 4,
    featured: false
  },
  {
    id: "gal-5",
    title: "Pengurasan & Perawatan Debit Sumur Bor",
    category: "drilling",
    categoryName: "Perawatan Sumur",
    location: "Bogor Timur, Jawa Barat",
    imageUrl: "/images/services/perawatan-kuras-sumur.jpg",
    desc: "Proyek sumur dalam kapasitas debit tinggi untuk operasional pergudangan dan fasilitas pendingin.",
    order: 5,
    featured: true
  },
  {
    id: "gal-6",
    title: "Uji Hambatan Resistansi Grounding (Earth Tester)",
    category: "grounding",
    categoryName: "Grounding System",
    location: "Cileungsi, Bogor",
    imageUrl: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80",
    desc: "Pengukuran nilai tahanan tanah pasca-pengecoran bak kontrol grounding berhasil memperoleh nilai di bawah 2.5 Ohm.",
    order: 6,
    featured: false
  }
];
