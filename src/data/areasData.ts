import { MainRegionCard, ProvinceItem, LocalSeoAreaContent, ServiceArea } from '../types';

/**
 * 1. Data 5 Wilayah Utama untuk Homepage
 * Menampilkan ringkasan minimalis tanpa daftar desa
 */
export const mainRegionCards: MainRegionCard[] = [
  {
    id: "reg-bogor",
    name: "Bogor",
    tier: "Area Utama",
    slug: "bogor",
    description: "Basis operasional utama DEDI BOR mencakup Kabupaten dan Kota Bogor dengan respons cepat setiap hari."
  },
  {
    id: "reg-bekasi",
    name: "Bekasi",
    tier: "Area Jangkauan",
    slug: "bekasi",
    description: "Melayani kawasan perumahan, ruko, hingga zona industri di Kota dan Kabupaten Bekasi."
  },
  {
    id: "reg-depok",
    name: "Depok",
    tier: "Area Jangkauan",
    slug: "depok",
    description: "Pengeboran sumur rumah tinggal, kost-kostan, dan instalasi pompa di seluruh kecamatan Depok."
  },
  {
    id: "reg-jaktim",
    name: "Jakarta Timur",
    tier: "Area Jangkauan",
    slug: "cibubur",
    description: "Jangkauan wilayah Ciracas, Cipayung, Pasar Rebo, dan sekitarnya untuk sumur bor & grounding."
  },
  {
    id: "reg-cibubur",
    name: "Cibubur dan sekitarnya",
    tier: "Area Jangkauan",
    slug: "cibubur",
    description: "Layanan prioritas untuk kawasan perumahan kluster Cibubur, Cikeas, dan Transyogi."
  }
];

/**
 * 2. Data Wilayah Berjenjang (Provinsi -> Kabupaten/Kota -> Kecamatan -> Desa/Kelurahan)
 * Digunakan untuk Halaman Khusus `/area-layanan` dengan sistem accordion/expandable list
 */
export const hierarchicalAreas: ProvinceItem[] = [
  {
    id: "prov-jabar",
    name: "Jawa Barat",
    regencies: [
      {
        id: "kab-bogor",
        name: "Kabupaten Bogor",
        slug: "bogor",
        tier: "Area Utama",
        districts: [
          {
            id: "kec-gunung-putri",
            name: "Kecamatan Gunung Putri",
            slug: "gunung-putri",
            tier: "Area Utama",
            villages: [
              "Cicadas",
              "Wanaherang",
              "Tlajung Udik",
              "Bojong Kulur",
              "Gunung Putri",
              "Cikeas Udik",
              "Nagrak",
              "Bojong Nangka",
              "Karanggan",
              "Kawasan Industri Gunung Putri"
            ]
          },
          {
            id: "kec-cileungsi",
            name: "Kecamatan Cileungsi",
            slug: "cileungsi",
            tier: "Area Jangkauan",
            villages: [
              "Cileungsi",
              "Pasir Angin",
              "Limusnunggal",
              "Dayeuh",
              "Mampir",
              "Cipeucang",
              "Gandoang",
              "Cileungsi Kidul",
              "Mekarsari",
              "Jatisari"
            ]
          },
          {
            id: "kec-jonggol",
            name: "Kecamatan Jonggol",
            slug: "jonggol",
            tier: "Area Jangkauan",
            villages: [
              "Jonggol",
              "Singajaya",
              "Sirnagalih",
              "Sukasirna",
              "Sukajaya",
              "Sukagalih",
              "Weninggalih",
              "Bendungan",
              "Cibodas",
              "Balekambang"
            ]
          },
          {
            id: "kec-klapanunggal",
            name: "Kecamatan Klapanunggal",
            tier: "Area Jangkauan",
            villages: [
              "Klapanunggal",
              "Nambo",
              "Kembang Kuning",
              "Bantar Jati",
              "Lulut",
              "Cikahuripan",
              "Bojong",
              "Leuwikaret"
            ]
          },
          {
            id: "kec-cibinong",
            name: "Kecamatan Cibinong",
            tier: "Area Jangkauan",
            villages: [
              "Cibinong",
              "Cirimekar",
              "Ciriung",
              "Harapan Jaya",
              "Karadenan",
              "Nanggewer",
              "Pakansari",
              "Pabuaran",
              "Sukahati",
              "Tengah"
            ]
          },
          {
            id: "kec-sentul",
            name: "Kecamatan Babakan Madang (Sentul)",
            tier: "Area Jangkauan",
            villages: [
              "Sentul",
              "Babakan Madang",
              "Cipambuan",
              "Kadumangu",
              "Cijayanti",
              "Bojong Koneng",
              "Sumur Batu",
              "Citaringgul"
            ]
          },
          {
            id: "kec-citeureup",
            name: "Kecamatan Citeureup",
            tier: "Area Jangkauan",
            villages: [
              "Citeureup",
              "Puspasari",
              "Karang Asem Barat",
              "Karang Asem Timur",
              "Sanja",
              "Gunung Sari",
              "Leuwinutug",
              "Tajur"
            ]
          }
        ]
      },
      {
        id: "kota-bogor",
        name: "Kota Bogor",
        slug: "bogor",
        tier: "Area Jangkauan",
        districts: [
          {
            id: "kec-bogor-timur",
            name: "Kecamatan Bogor Timur",
            tier: "Area Jangkauan",
            villages: [
              "Baranangsiang",
              "Katulampa",
              "Sindangrasa",
              "Sindangsari",
              "Sukasari",
              "Tajur"
            ]
          },
          {
            id: "kec-bogor-utara",
            name: "Kecamatan Bogor Utara",
            tier: "Area Jangkauan",
            villages: [
              "Bantarjati",
              "Cibuluh",
              "Ciluar",
              "Cimahpar",
              "Kedunghalang",
              "Tanah Baru",
              "Tegalgundil"
            ]
          },
          {
            id: "kec-tanah-sareal",
            name: "Kecamatan Tanah Sareal",
            tier: "Area Jangkauan",
            villages: [
              "Tanah Sareal",
              "Kebon Pedes",
              "Kedung Badak",
              "Kedung Jaya",
              "Kedung Waringin",
              "Sukadamai",
              "Sukaresmi"
            ]
          }
        ]
      },
      {
        id: "kota-bekasi",
        name: "Kota & Kabupaten Bekasi",
        slug: "bekasi",
        tier: "Area Jangkauan",
        districts: [
          {
            id: "kec-jatiasih",
            name: "Kecamatan Jatiasih",
            tier: "Area Jangkauan",
            villages: [
              "Jatiasih",
              "Jatikramat",
              "Jatiluhur",
              "Jatirasa",
              "Jatisari",
              "Jatimekar"
            ]
          },
          {
            id: "kec-pondok-gede",
            name: "Kecamatan Pondok Gede",
            tier: "Area Jangkauan",
            villages: [
              "Jatibening",
              "Jatibening Baru",
              "Jaticempaka",
              "Jatimakmur",
              "Jatiwaringin"
            ]
          },
          {
            id: "kec-rawalumbu",
            name: "Kecamatan Rawalumbu",
            tier: "Area Jangkauan",
            villages: [
              "Bojong Menteng",
              "Bojong Rawalumbu",
              "Pengasinan",
              "Sepanjang Jaya"
            ]
          },
          {
            id: "kec-bantargebang",
            name: "Kecamatan Bantargebang",
            tier: "Area Jangkauan",
            villages: [
              "Bantargebang",
              "Ciketing Udik",
              "Cikiwul",
              "Sumur Batu"
            ]
          },
          {
            id: "kec-cikarang",
            name: "Cikarang (Kawasan Industri)",
            tier: "By Request",
            villages: [
              "Cikarang Pusat",
              "Cikarang Barat",
              "Cikarang Selatan",
              "Jababeka",
              "Delta Silicon",
              "MM2100"
            ]
          }
        ]
      },
      {
        id: "kota-depok",
        name: "Kota Depok",
        slug: "depok",
        tier: "Area Jangkauan",
        districts: [
          {
            id: "kec-cimanggis",
            name: "Kecamatan Cimanggis",
            tier: "Area Jangkauan",
            villages: [
              "Harjamukti",
              "Cisalak Pasar",
              "Curug",
              "Mekarsari",
              "Pasir Gunung Selatan",
              "Tugu"
            ]
          },
          {
            id: "kec-tapos",
            name: "Kecamatan Tapos",
            tier: "Area Jangkauan",
            villages: [
              "Tapos",
              "Cilangkap",
              "Cimpaeun",
              "Jatijajar",
              "Leuwinanggung",
              "Sukamaju Baru",
              "Sukatani"
            ]
          },
          {
            id: "kec-sukmajaya",
            name: "Kecamatan Sukmajaya",
            tier: "Area Jangkauan",
            villages: [
              "Sukmajaya",
              "Abadijaya",
              "Baktijaya",
              "Cisalak",
              "Mekarjaya",
              "Tirtajaya"
            ]
          }
        ]
      }
    ]
  },
  {
    id: "prov-dki",
    name: "DKI Jakarta",
    regencies: [
      {
        id: "kota-jaktim",
        name: "Jakarta Timur",
        slug: "cibubur",
        tier: "Area Jangkauan",
        districts: [
          {
            id: "kec-cibubur-ciracas",
            name: "Kawasan Cibubur & Ciracas",
            slug: "cibubur",
            tier: "Area Jangkauan",
            villages: [
              "Cibubur",
              "Ciracas",
              "Kelapa Dua Wetan",
              "Rambutan",
              "Susukan",
              "Kawasan Perumahan Kota Wisata (Koridor)"
            ]
          },
          {
            id: "kec-cipayung",
            name: "Kecamatan Cipayung",
            tier: "Area Jangkauan",
            villages: [
              "Cipayung",
              "Bambu Apus",
              "Ceger",
              "Cilangkap",
              "Lubang Buaya",
              "Munjul",
              "Pondok Ranggon",
              "Setu"
            ]
          },
          {
            id: "kec-pasar-rebo",
            name: "Kecamatan Pasar Rebo",
            tier: "Area Jangkauan",
            villages: [
              "Baru",
              "Cijantung",
              "Gedong",
              "Kalisari",
              "Pekayon"
            ]
          }
        ]
      }
    ]
  }
];

/**
 * 3. Data Konten Unik Halaman SEO Lokal (/area-layanan/:slug)
 * Mencegah duplikasi konten dengan analisis karakteristik tanah, geologi,
 * dan estimasi kedalaman yang spesifik per wilayah.
 */
export const localSeoAreas: Record<string, LocalSeoAreaContent> = {
  "gunung-putri": {
    slug: "gunung-putri",
    name: "Gunung Putri",
    type: "Kecamatan",
    parentRegion: "Kabupaten Bogor",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Grounding System Gunung Putri Bogor - DEDI BOR",
    metaDescription: "Layanan jasa pengeboran air tanah, sumur bor, instalasi pompa air satelit, dan pembuatan grounding system terbaik di Gunung Putri, Bogor. Workshop resmi berlokasi di Gunung Putri dengan respon tercepat.",
    h1: "Jasa Pengeboran Air Tanah & Grounding System Gunung Putri Bogor",
    leadText: "Kecamatan Gunung Putri merupakan basis operasional dan workshop utama DEDI BOR (berlokasi di Kp. Pabuaran, Cikeas Udik). Kami melayani pengeboran sumur bor untuk perumahan, ruko, restoran, hingga pabrik manufaktur dan pergudangan di seluruh desa di Gunung Putri dengan armada mesin hidrolik yang siap jalan kapan saja.",
    soilCharacteristics: "Wilayah Gunung Putri umumnya memiliki lapisan tanah lempung liat di bagian atas, diselingi lapisan pasir dan lapisan batuan konglomerat/vulkanik di kedalaman tertentu. Kandungan zat besi sering ditemui pada sumur dangkal di bawah 20 meter, sehingga kami merekomendasikan pengeboran menembus lapisan akuifer bersih.",
    typicalDepth: "28 - 45 Meter (Rumah Tinggal) / 60 - 120+ Meter (Deep Well Industri)",
    recommendedPump: "Pompa Jet Pump 250W - 500W atau Pompa Satelit Submersible 0.75 - 2 HP",
    keyHighlights: [
      "Basis Workshop di Kp. Pabuaran, Cikeas Udik, Gunung Putri: Teknisi dapat tiba di lokasi dalam hitungan menit",
      "Survei lokasi dan konsultasi teknis gratis di seluruh desa Gunung Putri",
      "Pengeboran lubang grounding untuk proteksi petir pabrik & gardu listrik industri Gunung Putri",
      "Peralatan mesin bor hidrolik siap menembus formasi tanah keras"
    ],
    coveredDistrictsOrVillages: [
      "Cicadas",
      "Wanaherang",
      "Tlajung Udik",
      "Bojong Kulur",
      "Gunung Putri",
      "Cikeas Udik",
      "Nagrak",
      "Bojong Nangka",
      "Karanggan",
      "Kawasan Industri Gunung Putri"
    ]
  },
  "bogor": {
    slug: "bogor",
    name: "Bogor (Kota & Kabupaten)",
    type: "Kabupaten/Kota",
    parentRegion: "Jawa Barat",
    tier: "Area Utama",
    title: "Jasa Pengeboran Air Tanah & Grounding Bogor - DEDI BOR",
    metaDescription: "Spesialis jasa sumur bor air tanah, perbaikan pompa air, dan grounding system profesional di seluruh wilayah Bogor Kota dan Kabupaten Bogor. Berpengalaman dan bergaransi.",
    h1: "Jasa Pengeboran Air Tanah, Pompa & Grounding Bogor",
    leadText: "DEDI BOR telah melayani ratusan titik pengeboran air tanah dan pemasangan grounding di Kabupaten Bogor dan Kota Bogor. Dari kawasan padat pemukiman Cibinong, Sentul, Cileungsi, hingga perbukitan Bojong Koneng, tim kami memahami kontur tanah Bogor yang kaya akan sumber air pegunungan.",
    soilCharacteristics: "Struktur geologi wilayah Bogor didominasi oleh formasi batuan vulkanik endapan Gunung Salak dan Gunung Pangrango. Potensi debit air sangat melimpah, namun memerlukan mata bor tungsten dan teknik rotary untuk menembus lapisan batuan andesit keras.",
    typicalDepth: "25 - 40 Meter (Residensial) / 60 - 150 Meter (Komersial & Deep Well)",
    recommendedPump: "Submersible Deep Well Pump (Pompa Satelit) untuk debit air maksimal dan bebas bising",
    keyHighlights: [
      "Pemahaman mendalam kontur geologi tanah bebatuan Bogor",
      "Air hasil pengeboran terjamin jernih dan higienis",
      "Jasa grounding system proteksi petir bangunan di wilayah berintensitas petir tinggi seperti Bogor",
      "Garansi pengerjaan dan layanan purna jual responsif"
    ],
    coveredDistrictsOrVillages: [
      "Gunung Putri",
      "Cileungsi",
      "Cibinong",
      "Jonggol",
      "Klapanunggal",
      "Babakan Madang (Sentul)",
      "Citeureup",
      "Bogor Timur",
      "Bogor Utara",
      "Tanah Sareal"
    ]
  },
  "cileungsi": {
    slug: "cileungsi",
    name: "Cileungsi",
    type: "Kecamatan",
    parentRegion: "Kabupaten Bogor",
    tier: "Area Jangkauan",
    title: "Jasa Pengeboran Air & Servis Pompa Cileungsi Bogor - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor air bersih, instalasi pompa air, dan instalasi grounding di Cileungsi, Bogor. Melayani area Pasir Angin, Limusnunggal, Dayeuh, dan sekitarnya.",
    h1: "Jasa Sumur Bor & Pengeboran Air Bersih Cileungsi Bogor",
    leadText: "Sebagai kecamatan yang berbatasan langsung dengan Gunung Putri, wilayah Cileungsi merupakan area dengan aktivitas proyek harian DEDI BOR. Kami melayani kebutuhan air bersih untuk perumahan baru, ruko koridor Narogong, hingga fasilitas pergudangan di Cileungsi.",
    soilCharacteristics: "Kawasan Cileungsi memiliki variasi lapisan tanah lempung kemerahan dan lapisan padas kapur di beberapa spot perbukitan. Kedalaman yang tepat sangat krusial agar sumur tidak mengalami kekeringan saat kemarau panjang.",
    typicalDepth: "30 - 45 Meter (Perumahan) / 50 - 90 Meter (Komersial)",
    recommendedPump: "Pompa Jet Pump 375W atau Pompa Satelit Submersible 1 HP",
    keyHighlights: [
      "Jarak hanya 10-15 menit dari pool workshop DEDI BOR",
      "Solusi tuntas air kuning berpasir menjadi air jernih segar",
      "Instalasi pipa distribusi toren dan pompa pendorong booster",
      "Pengeboran grounding untuk perumahan dan gardu industri"
    ],
    coveredDistrictsOrVillages: [
      "Cileungsi",
      "Pasir Angin",
      "Limusnunggal",
      "Dayeuh",
      "Mampir",
      "Cipeucang",
      "Gandoang",
      "Cileungsi Kidul",
      "Mekarsari",
      "Jatisari"
    ]
  },
  "jonggol": {
    slug: "jonggol",
    name: "Jonggol",
    type: "Kecamatan",
    parentRegion: "Kabupaten Bogor",
    tier: "Area Jangkauan",
    title: "Jasa Pengeboran Air Tanah & Deep Well Jonggol - DEDI BOR",
    metaDescription: "Penyedia jasa bor air tanah sumur dalam dan grounding penangkal petir di Jonggol, Bogor. Siap menembus lapisan tanah keras dan bebatuan padas.",
    h1: "Jasa Pengeboran Air Tanah & Pembuatan Grounding Jonggol",
    leadText: "Kecamatan Jonggol memiliki kontur perbukitan yang luas dengan pertumbuhan perumahan dan perkebunan yang pesat. DEDI BOR siap melayani proyek sumur bor dangkal, sumur dalam, maupun grounding system untuk fasilitas peternakan, perkebunan, dan pemukiman di Jonggol.",
    soilCharacteristics: "Karakteristik tanah di Jonggol banyak ditemui lapisan lempung tebal dan batuan padas keras di kedalaman 15 meter ke bawah. Pengeboran membutuhkan mesin berkekuatan torsi tinggi agar pipa casing dapat tertanam kokoh tanpa risiko longsor.",
    typicalDepth: "35 - 50 Meter (Residensial) / 70 - 120 Meter (Peternakan / Perkebunan)",
    recommendedPump: "Pompa Submersible Satelit 1 HP - 2 HP bertingkat banyak (multi-stage)",
    keyHighlights: [
      "Armada mesin bor hidrolik kapasitas besar mampu menembus padas keras",
      "Pemasangan pipa casing tebal kelas AW berstandar SNI",
      "Pekerjaan grounding penangkal petir di area perbukitan terbuka Jonggol",
      "Dukungan survei debit air (pumping test)"
    ],
    coveredDistrictsOrVillages: [
      "Jonggol",
      "Singajaya",
      "Sirnagalih",
      "Sukasirna",
      "Sukajaya",
      "Sukagalih",
      "Weninggalih",
      "Bendungan",
      "Cibodas",
      "Balekambang"
    ]
  },
  "bekasi": {
    slug: "bekasi",
    name: "Bekasi (Kota & Kabupaten)",
    type: "Kabupaten/Kota",
    parentRegion: "Jawa Barat",
    tier: "Area Jangkauan",
    title: "Jasa Sumur Bor & Instalasi Grounding Listrik Bekasi - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur air tanah bersih bebas bau dan pembuatan grounding system listrik di wilayah Bekasi. Melayani Jatiasih, Pondok Gede, Rawalumbu, hingga Cikarang.",
    h1: "Jasa Pengeboran Air Tanah & Grounding Bekasi",
    leadText: "Wilayah Bekasi dikenal dengan tantangan air tanah yang kerap berbau, berwarna keruh, atau mengandung zat besi tinggi jika hanya dibor dangkal. DEDI BOR menghadirkan solusi pengeboran sumur bor air bersih dengan kedalaman terukur untuk mencapai lapisan akuifer murni.",
    soilCharacteristics: "Formasi aluvium dataran rendah dengan lapisan pasir halus dan lempung lanau. Pemasangan saringan screen filter anti-pasir dan gravel pack sangat esensial agar pompa submersible awet dan air tidak cepat keruh.",
    typicalDepth: "30 - 45 Meter (Rumah Tinggal) / 60 - 100+ Meter (Pabrik / Ruko)",
    recommendedPump: "Pompa Submersible Satelit Stainless Steel Anti-Karat",
    keyHighlights: [
      "Solusi mengatasi air bau besi dan karat khas wilayah dataran rendah",
      "Pengeboran grounding gedung ruko dan kawasan industri Bekasi",
      "Teknisi siap datang untuk survei kondisi air dan tanah",
      "Pemasangan radar otomatis dan instalasi pipa bebas bocor"
    ],
    coveredDistrictsOrVillages: [
      "Jatiasih",
      "Pondok Gede",
      "Rawalumbu",
      "Bantargebang",
      "Bekasi Barat",
      "Bekasi Selatan",
      "Cikarang"
    ]
  },
  "depok": {
    slug: "depok",
    name: "Depok",
    type: "Kabupaten/Kota",
    parentRegion: "Jawa Barat",
    tier: "Area Jangkauan",
    title: "Jasa Pengeboran Air & Pompa Satelit Submersible Depok - DEDI BOR",
    metaDescription: "Jasa sumur bor air tanah, perbaikan pompa air macet, dan instalasi grounding di Depok. Melayani Cimanggis, Tapos, Sukmajaya, Margonda, dan sekitarnya.",
    h1: "Jasa Pengeboran Sumur Bor & Grounding Depok",
    leadText: "Kebutuhan air bersih di Kota Depok sangat tinggi seiring padatnya kluster perumahan dan kos-kosan mahasiswa. DEDI BOR menyediakan jasa pengeboran sumur bor efisien, cepat, dan rapi tanpa mengotori halaman rumah Anda.",
    soilCharacteristics: "Tanah vulkanik muda berpasir dan lempung cokelat. Pada beberapa area dekat aliran sungai terdapat lapisan batu kerikil berpori yang memiliki debit air tinggi.",
    typicalDepth: "25 - 40 Meter (Rumah Tinggal & Kost)",
    recommendedPump: "Jet Pump 250W - 375W atau Submersible Pump 0.5 - 1 HP",
    keyHighlights: [
      "Pengerjaan bersih dan rapi cocok untuk perumahan kluster padat",
      "Pergantian pompa submersible rusak / macet di hari yang sama",
      "Pembuatan grounding listrik pengaman panel gedung & ruko",
      "Konsultasi penentuan titik bor bebas kontaminasi septic tank"
    ],
    coveredDistrictsOrVillages: [
      "Cimanggis",
      "Tapos",
      "Sukmajaya",
      "Beji",
      "Pancoran Mas",
      "Sawangan",
      "Cilodong"
    ]
  },
  "cibubur": {
    slug: "cibubur",
    name: "Cibubur dan Sekitarnya",
    type: "Kecamatan",
    parentRegion: "Jakarta Timur / Bogor",
    tier: "Area Jangkauan",
    title: "Jasa Pengeboran Sumur Bor Rumah & Ruko Cibubur - DEDI BOR",
    metaDescription: "Layanan profesional jasa sumur bor air tanah jernih, instalasi pipa toren, dan grounding penangkal petir di kawasan Cibubur, Cikeas, dan Kota Wisata.",
    h1: "Jasa Pengeboran Air Tanah & Grounding Cibubur",
    leadText: "Kawasan Cibubur dan koridor Transyogi merupakan salah satu wilayah dengan jumlah pelanggan residensial terbesar DEDI BOR. Kami memahami standar kerapian kerja di perumahan kluster modern seperti Kota Wisata, Legenda Wisata, Raffles Hills, dan sekitarnya.",
    soilCharacteristics: "Tanah lempung liat merah dengan potensi air tanah baik pada kedalaman di atas 30 meter. Lapisan air pada kedalaman ini bebas dari pengaruh resapan permukaan dan bebas bau karat.",
    typicalDepth: "30 - 45 Meter (Standar Kluster Residensial)",
    recommendedPump: "Pompa Satelit Submersible 0.75 HP (Hening, hemat listrik, debit stabil)",
    keyHighlights: [
      "Pengerjaan higienis dengan proteksi area kerja di perumahan kluster",
      "Teknisi berpengalaman menangani instalasi pipa toren & booster pump otomatis",
      "Instalasi grounding penangkal petir untuk rumah bertingkat",
      "Waktu tempuh sangat singkat dari workshop Gunung Putri"
    ],
    coveredDistrictsOrVillages: [
      "Cibubur",
      "Cikeas",
      "Nagrak",
      "Kota Wisata",
      "Legenda Wisata",
      "Ciracas",
      "Cipayung"
    ]
  }
};

/**
 * 4. Backward compatibility data untuk ServiceArea format lama jika masih dibutuhkan
 */
export const areasData: ServiceArea[] = [
  { name: "Gunung Putri", region: "Bogor", status: "Area Utama / Kantor", badge: "Respons Cepat" },
  { name: "Bogor (Kota & Kabupaten)", region: "Jawa Barat", status: "Area Layanan Penuh", badge: "Setiap Hari" },
  { name: "Cibubur & Cikeas", region: "Jakarta Timur / Bogor", status: "Area Layanan Penuh", badge: "Setiap Hari" },
  { name: "Bekasi (Kota & Kabupaten)", region: "Jawa Barat", status: "Area Layanan Penuh", badge: "Setiap Hari" },
  { name: "Depok & Cimanggis", region: "Jawa Barat", status: "Area Layanan Penuh", badge: "Setiap Hari" },
  { name: "Cileungsi & Jonggol", region: "Bogor", status: "Area Layanan Penuh", badge: "Setiap Hari" },
  { name: "Sentul & Babakan Madang", region: "Bogor", status: "Area Layanan Penuh", badge: "Setiap Hari" },
  { name: "Wilayah Jabodetabek Lainnya", region: "Skala Tertentu", status: "Konfirmasi Jadwal", badge: "By Request" }
];
