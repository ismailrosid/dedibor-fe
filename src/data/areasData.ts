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
            slug: "klapanunggal",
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
            slug: "cibinong",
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
            slug: "babakan-madang",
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
            slug: "citeureup",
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
    title: "Jasa Sumur Bor, Service Pompa & Grounding Gunung Putri Terdekat - DEDI BOR",
    metaDescription: "Layanan jasa pengeboran air tanah, sumur bor, service pompa air satelit/jet pump, dan grounding system terdekat di Gunung Putri, Cikeas, Bogor. Workshop resmi di Gunung Putri dengan respon tercepat.",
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
    title: "Jasa Pengeboran Sumur Bor & Service Pompa Cileungsi Terdekat - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor air bersih, service pompa air terdekat, dan instalasi grounding di Cileungsi, Bogor. Melayani area Pasir Angin, Limusnunggal, Dayeuh, dan sekitarnya.",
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
    title: "Jasa Pengeboran Air Tanah, Sumur Bor & Service Pompa Jonggol - DEDI BOR",
    metaDescription: "Penyedia jasa bor air tanah sumur dalam, service pompa air terdekat, dan grounding penangkal petir di Jonggol, Citra Indah, dan Bogor Timur.",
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
  },
  "cikeas": {
    slug: "cikeas",
    name: "Cikeas & Sekitarnya",
    type: "Kecamatan",
    parentRegion: "Gunung Putri, Kabupaten Bogor",
    tier: "Area Utama",
    title: "Jasa Pengeboran Sumur Bor & Service Pompa Cikeas Terdekat - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor, service pompa air, dan kuras sumur terdekat di Cikeas Udik, Cikeas Hilir, Nagrak, Kota Wisata, dan Gunung Putri. Workshop resmi berada di Cikeas Udik.",
    h1: "Jasa Pengeboran Air Tanah & Service Pompa Cikeas Terdekat",
    leadText: "Workshop utama DEDI BOR berlokasi langsung di Kp. Pabuaran, Cikeas Udik, Gunung Putri. Untuk kebutuhan sumur bor baru, service pompa jet pump/submersible, hingga kuras sumur di kawasan Cikeas, Nagrak, Kota Wisata, dan Legenda Wisata, tim kami bisa tiba paling cepat di lokasi.",
    soilCharacteristics: "Kawasan Cikeas dan Nagrak umumnya memiliki lapisan tanah merah dan lempung liat dengan sumber air bersih stabil pada kedalaman 28 hingga 45 meter. Pengeboran menembus lapisan akuifer dalam mencegah air keruh atau bau besi saat musim kemarau.",
    typicalDepth: "28 - 45 Meter (Rumah Tinggal & Ruko) / 50 - 80 Meter (Komersial)",
    recommendedPump: "Pompa Jet Pump 250W - 375W atau Pompa Satelit Submersible 0.75 - 1 HP",
    keyHighlights: [
      "Lokasi workshop langsung di Cikeas Udik — teknisi terdekat & respon paling cepat",
      "Servis pompa air mati, ganti kapasitor/impeller, dan gulung dinamo",
      "Pengeboran sumur bersih untuk perumahan kluster, ruko, dan rumah tinggal",
      "Gratis survei lokasi dan konsultasi estimasi kedalaman area Cikeas"
    ],
    coveredDistrictsOrVillages: [
      "Cikeas Udik",
      "Cikeas Hilir",
      "Nagrak",
      "Kota Wisata",
      "Legenda Wisata",
      "Bojong Kulur",
      "Ciangsana",
      "Kranggan"
    ]
  },
  "citeureup": {
    slug: "citeureup",
    name: "Citeureup",
    type: "Kecamatan",
    parentRegion: "Kabupaten Bogor",
    tier: "Area Jangkauan",
    title: "Jasa Sumur Bor, Service Pompa & Grounding Citeureup Terdekat - DEDI BOR",
    metaDescription: "Layanan jasa pengeboran sumur bor air bersih, service pompa air satelit/jet pump, dan grounding system terdekat di Citeureup, Puspasari, Karang Asem, Tarikolot, dan Leuwinutug.",
    h1: "Jasa Pengeboran Sumur Bor & Service Pompa Citeureup Bogor",
    leadText: "Berbatasan langsung dengan Gunung Putri, Kecamatan Citeureup menjadi area layanan harian DEDI BOR untuk rumah tangga, kos-kosan, ruko, serta pabrik dan gudang industri di koridor Jagorawi.",
    soilCharacteristics: "Struktur tanah Citeureup didominasi lempung liat dan lapisan batuan kapur/padas di beberapa titik perbukitan. Penggunaan mesin bor hidrolik dan pipa casing SNI tebal menjaga sumur tetap kokoh dan air tetap jernih.",
    typicalDepth: "30 - 45 Meter (Rumah Tinggal) / 60 - 120 Meter (Industri & Pabrik)",
    recommendedPump: "Pompa Satelit Submersible 1 - 2 HP atau Jet Pump 375W - 500W",
    keyHighlights: [
      "Jarak dekat dari workshop Gunung Putri (10-20 menit ke lokasi Citeureup)",
      "Servis & pemasangan pompa submersible maupun jet pump segala merek",
      "Pembuatan grounding system penangkal petir untuk pabrik dan gudang Citeureup",
      "Penanganan air berkapur/berbau dan kuras sumur bor"
    ],
    coveredDistrictsOrVillages: [
      "Citeureup",
      "Puspasari",
      "Karang Asem Barat",
      "Karang Asem Timur",
      "Sanja",
      "Tarikolot",
      "Leuwinutug",
      "Gunung Sari",
      "Tajur"
    ]
  },
  "cibinong": {
    slug: "cibinong",
    name: "Cibinong",
    type: "Kecamatan",
    parentRegion: "Kabupaten Bogor",
    tier: "Area Jangkauan",
    title: "Jasa Sumur Bor & Service Pompa Air Cibinong Terdekat - DEDI BOR",
    metaDescription: "Jasa pengeboran air tanah, sumur bor rumah & ruko, serta service pompa air terdekat di Cibinong, Pakansari, Karadenan, Pabuaran, Nanggewer, dan Cirimekar.",
    h1: "Jasa Pengeboran Sumur Bor & Service Pompa Cibinong Bogor",
    leadText: "Sebagai pusat pemerintahan dan kawasan hunian padat di Kabupaten Bogor, Cibinong membutuhkan sumber air bersih yang stabil sepanjang tahun. DEDI BOR melayani pengeboran baru, servis pompa, dan perawatan sumur di seluruh kelurahan Cibinong.",
    soilCharacteristics: "Tanah di wilayah Cibinong umumnya berupa tanah merah lempung dengan lapisan pasir pembawa air di kedalaman menengah. Pengeboran standar 30-45 meter efektif menghasilkan air jernih bebas bau.",
    typicalDepth: "28 - 45 Meter (Rumah & Kontrakan) / 50 - 80 Meter (Ruko & Kantor)",
    recommendedPump: "Pompa Jet Pump 250W - 375W atau Submersible 0.75 - 1 HP",
    keyHighlights: [
      "Akses cepat dari workshop Gunung Putri via Jl. Raya Bogor / Tol Jagorawi",
      "Service pompa air terdekat untuk perumahan Pakansari, Karadenan, dan Pabuaran",
      "Instalasi perpipaan toren otomatis & pompa pendorong booster",
      "Garansi pengerjaan rapi dan konsultasi teknis gratis"
    ],
    coveredDistrictsOrVillages: [
      "Cibinong",
      "Pakansari",
      "Karadenan",
      "Pabuaran",
      "Cirimekar",
      "Ciriung",
      "Harapan Jaya",
      "Nanggewer",
      "Sukahati",
      "Tengah"
    ]
  },
  "klapanunggal": {
    slug: "klapanunggal",
    name: "Klapanunggal",
    type: "Kecamatan",
    parentRegion: "Kabupaten Bogor",
    tier: "Area Jangkauan",
    title: "Jasa Pengeboran Sumur Bor & Service Pompa Klapanunggal - DEDI BOR",
    metaDescription: "Jasa sumur bor air tanah dalam, tembus batu padas, dan service pompa air terdekat di Klapanunggal, Kembang Kuning, Nambo, Bantar Jati, dan Bojong.",
    h1: "Jasa Pengeboran Air Tanah & Service Pompa Klapanunggal",
    leadText: "DEDI BOR melayani pengeboran air tanah untuk perumahan subsidi/komersial, pabrik, dan rumah tinggal di Kecamatan Klapanunggal yang berbatasan langsung dengan Gunung Putri dan Cileungsi.",
    soilCharacteristics: "Wilayah Klapanunggal memiliki kontur tanah liat keras hingga batuan kapur di beberapa titik. Mesin bor bertorsi tinggi dan konstruksi casing SNI diperlukan agar sumur tidak mudah kering atau menyempit.",
    typicalDepth: "32 - 50 Meter (Residensial) / 60 - 100 Meter (Kawasan Industri)",
    recommendedPump: "Pompa Submersible Satelit 0.75 - 1.5 HP",
    keyHighlights: [
      "Lokasi sangat dekat dari workshop Gunung Putri & koridor Narogong",
      "Mesin bor siap menembus lapisan padas dan kapur Klapanunggal",
      "Servis pompa satelit, ganti pipa hisap, dan kuras sumur berlumpur",
      "Pengerjaan grounding system untuk fasilitas pabrik dan gudang"
    ],
    coveredDistrictsOrVillages: [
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
  "babakan-madang": {
    slug: "babakan-madang",
    name: "Sentul & Babakan Madang",
    type: "Kecamatan",
    parentRegion: "Kabupaten Bogor",
    tier: "Area Jangkauan",
    title: "Jasa Sumur Bor & Service Pompa Sentul Babakan Madang - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor dalam, service pompa submersible, dan grounding petir di Sentul City, Babakan Madang, Cijayanti, Kadumangu, dan Cipambuan.",
    h1: "Jasa Pengeboran Sumur Bor & Service Pompa Sentul – Babakan Madang",
    leadText: "Kawasan Sentul City dan Kecamatan Babakan Madang memiliki kontur berbukit yang memerlukan teknik pengeboran khusus. DEDI BOR melayani kluster hunian, vila, kafe, hingga perkantoran di area Sentul dan sekitarnya.",
    soilCharacteristics: "Tanah perbukitan Sentul dan Babakan Madang memiliki variasi tanah vulkanik dan batuan andesit/padas pada kedalaman tertentu. Penentuan titik dan kedalaman bor yang tepat menjamin debit air tetap lancar.",
    typicalDepth: "35 - 60 Meter (Kluster & Vila) / 70 - 120 Meter (Komersial)",
    recommendedPump: "Pompa Submersible Satelit Multi-Stage 1 - 2 HP",
    keyHighlights: [
      "Teknisi berpengalaman di kontur berbukit Sentul City & Babakan Madang",
      "Pengerjaan rapi dan bersih untuk area hunian kluster dan vila",
      "Servis pompa submersible, panel kontrol, dan instalasi booster pump",
      "Pengeboran grounding penangkal petir untuk bangunan bertingkat"
    ],
    coveredDistrictsOrVillages: [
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
  "wanaherang": {
    slug: "wanaherang",
    name: "Wanaherang",
    type: "Kecamatan",
    parentRegion: "Gunung Putri, Kabupaten Bogor",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Service Pompa Air Wanaherang Gunung Putri - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor air bersih, deep well pabrik, dan service pompa air terdekat di Wanaherang, Gunung Putri. Teknisi cepat datang dari workshop Cikeas Udik.",
    h1: "Jasa Pengeboran Sumur Bor & Service Pompa Wanaherang",
    leadText: "Wanaherang adalah salah satu kawasan industri dan pemukiman paling padat di Gunung Putri. DEDI BOR melayani pengeboran sumur rumah tinggal, kontrakan, ruko, serta sumur dalam dan grounding system untuk pabrik di koridor Jl. Raya Mercedes-Benz dan sekitarnya.",
    soilCharacteristics: "Lapisan tanah di Wanaherang didominasi tanah liat padat dengan beberapa titik batuan keras di kedalaman 20 meter ke bawah. Pengeboran menembus lapisan akuifer bersih menghasilkan air jernih dan tidak berbau.",
    typicalDepth: "28 - 45 Meter (Rumah & Kontrakan) / 60 - 100+ Meter (Pabrik & Gudang)",
    recommendedPump: "Pompa Jet Pump 250W - 375W atau Submersible 1 - 2 HP",
    keyHighlights: [
      "Hanya 10 menit dari workshop DEDI BOR di Cikeas Udik, Gunung Putri",
      "Servis pompa air mati, pompa mendengung, dan penggantian pipa hisap bocor",
      "Pengeboran grounding penangkal petir untuk area pabrik & gudang Wanaherang",
      "Survey lokasi gratis dengan jadwal pengerjaan cepat"
    ],
    coveredDistrictsOrVillages: [
      "Wanaherang",
      "Cicadas",
      "Tlajung Udik",
      "Jl. Raya Mercedes-Benz",
      "Kawasan Industri Wanaherang",
      "Bojong Nangka"
    ]
  },
  "bojong-kulur": {
    slug: "bojong-kulur",
    name: "Bojong Kulur",
    type: "Kecamatan",
    parentRegion: "Gunung Putri, Kabupaten Bogor",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Service Pompa Bojong Kulur Villa Nusa Indah - DEDI BOR",
    metaDescription: "Jasa sumur bor air jernih bebas bau, kuras sumur, dan service pompa air terdekat di Bojong Kulur, Villa Nusa Indah, dan Bumi Mutiara Gunung Putri.",
    h1: "Jasa Sumur Bor & Service Pompa Bojong Kulur (Villa Nusa Indah)",
    leadText: "Kawasan Bojong Kulur seperti Villa Nusa Indah 1–5 dan Bumi Mutiara berdekatan dengan aliran sungai sehingga sumur dangkal sering bermasalah dengan air keruh atau berbau. DEDI BOR menyediakan pengeboran sumur dalam dengan isolasi casing SNI rapat agar air tetap bersih dan aman.",
    soilCharacteristics: "Struktur tanah Bojong Kulur memiliki lapisan aluvial dan lempung di bagian atas. Pemasangan pipa casing AW yang rapat serta pengeboran hingga lapisan pasir bersih di bawah 30 meter sangat penting untuk mencegah rembesan air permukaan.",
    typicalDepth: "30 - 45 Meter (Kluster & Perumahan)",
    recommendedPump: "Pompa Jet Pump 375W atau Pompa Satelit Submersible 0.75 HP",
    keyHighlights: [
      "Spesialis atasi air sumur keruh, kuning, atau bau di Villa Nusa Indah & Bumi Mutiara",
      "Service pompa air terendam/rusak dan instalasi ulang toren otomatis",
      "Pemasangan casing PVC SNI rapat agar air permukaan tidak merembes",
      "Respon cepat dari tim terdekat di Gunung Putri"
    ],
    coveredDistrictsOrVillages: [
      "Bojong Kulur",
      "Villa Nusa Indah 1 - 5",
      "Bumi Mutiara",
      "Cikeas Hilir",
      "Ciangsana",
      "Jatiasih (Perbatasan)"
    ]
  },
  "tlajung-udik": {
    slug: "tlajung-udik",
    name: "Tlajung Udik",
    type: "Kecamatan",
    parentRegion: "Gunung Putri, Kabupaten Bogor",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Service Pompa Tlajung Udik Gunung Putri - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor, service pompa jet pump/submersible, dan kuras sumur terdekat di Tlajung Udik, Griya Bukit Jaya, dan Gunung Putri.",
    h1: "Jasa Pengeboran Sumur Bor & Service Pompa Tlajung Udik",
    leadText: "Melayani kebutuhan pengeboran air tanah, pemasangan pompa satelit, hingga perawatan sumur bor untuk perumahan Griya Bukit Jaya, pemukiman warga, dan kawasan industri di Desa Tlajung Udik, Gunung Putri.",
    soilCharacteristics: "Area Tlajung Udik memiliki kontur tanah merah berbukit hingga lapisan padas di kedalaman tertentu. Penentuan kedalaman bor yang tepat memastikan debit air tetap stabil meski saat musim kemarau panjang.",
    typicalDepth: "30 - 50 Meter (Rumah Tinggal) / 60 - 100 Meter (Industri)",
    recommendedPump: "Pompa Satelit Submersible 0.75 - 1.5 HP",
    keyHighlights: [
      "Berpengalaman menangani kontur tanah perbukitan Griya Bukit Jaya & Tlajung Udik",
      "Servis pompa submersible macet, ganti kabel celup, dan kuras lumpur sumur",
      "Jarak dekat dari workshop Cikeas Udik untuk survei cepat",
      "Pengerjaan rapi dan bergaransi"
    ],
    coveredDistrictsOrVillages: [
      "Tlajung Udik",
      "Griya Bukit Jaya",
      "Cicadas",
      "Wanaherang",
      "Gunung Putri",
      "Kedep"
    ]
  },
  "karanggan": {
    slug: "karanggan",
    name: "Karanggan",
    type: "Kecamatan",
    parentRegion: "Gunung Putri, Kabupaten Bogor",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Service Pompa Karanggan Gunung Putri - DEDI BOR",
    metaDescription: "Jasa pengeboran air tanah, sumur bor rumah & kosan, dan service pompa air terdekat di Karanggan Muda, Karanggan Tua, Puspasari, dan Gunung Putri.",
    h1: "Jasa Pengeboran Air Tanah & Service Pompa Karanggan",
    leadText: "Kawasan Karanggan (Karanggan Muda, Karanggan Tua, hingga perbatasan Puspasari Citeureup) merupakan wilayah layanan rutin DEDI BOR. Kami siap membantu pembuatan sumur bor baru, kuras sumur debit kecil, dan servis pompa air segala merek.",
    soilCharacteristics: "Tanah di Karanggan umumnya berupa tanah liat kemerahan dengan lapisan padas di kedalaman menengah. Pengeboran dengan mesin hidrolik memastikan lubang bor lurus dan konstruksi pipa casing kuat.",
    typicalDepth: "28 - 45 Meter (Rumah & Kosan)",
    recommendedPump: "Pompa Jet Pump 250W - 375W atau Submersible 0.75 HP",
    keyHighlights: [
      "Lokasi sangat dekat dari workshop DEDI BOR (akses cepat via Jl. Karanggan)",
      "Solusi sumur kering saat kemarau dengan perdalam lubang atau kuras sumur",
      "Service pompa air panggilan ke rumah dan tempat usaha di Karanggan",
      "Konsultasi dan survei titik bor gratis"
    ],
    coveredDistrictsOrVillages: [
      "Karanggan",
      "Karanggan Muda",
      "Karanggan Tua",
      "Puspasari",
      "Gunung Putri",
      "Kranggan"
    ]
  },
  "kota-wisata": {
    slug: "kota-wisata",
    name: "Kota Wisata & Legenda Wisata",
    type: "Kecamatan",
    parentRegion: "Gunung Putri – Cibubur",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Service Pompa Kota Wisata Cibubur - DEDI BOR",
    metaDescription: "Jasa sumur bor bersih, service pompa submersible & booster pump, serta grounding petir di Kota Wisata, Legenda Wisata, dan Nagrak Gunung Putri.",
    h1: "Jasa Pengeboran Sumur Bor & Service Pompa Kota Wisata",
    leadText: "Berlokasi tepat di sebelah workshop kami di Cikeas Udik, DEDI BOR melayani seluruh kluster di Kota Wisata dan Legenda Wisata dengan standar pengerjaan bersih, minim lumpur berceceran, dan pompa submersible yang hening serta hemat listrik.",
    soilCharacteristics: "Kawasan Kota Wisata dan Nagrak memiliki lapisan tanah liat merah dengan kualitas air tanah bersih pada kedalaman 30–45 meter, bebas bau karat dan aman untuk kebutuhan rumah tangga modern.",
    typicalDepth: "30 - 45 Meter (Rumah Kluster & Ruko)",
    recommendedPump: "Pompa Satelit Submersible 0.75 - 1 HP (Hening & Tahan Lama)",
    keyHighlights: [
      "Workshop hanya berjarak 5-10 menit dari gerbang Kota Wisata & Legenda Wisata",
      "Pengerjaan bersih dan rapi sesuai standar lingkungan kluster perumahan",
      "Ahli instalasi pompa dorong (booster pump), water heater pipe, dan filter air",
      "Pengeboran grounding system untuk rumah bertingkat dan ruko komersial"
    ],
    coveredDistrictsOrVillages: [
      "Kota Wisata",
      "Legenda Wisata",
      "Nagrak",
      "Cikeas Udik",
      "Ciangsana",
      "Cibubur"
    ]
  },
  "metland-cileungsi": {
    slug: "metland-cileungsi",
    name: "Metland Cileungsi & Transyogi",
    type: "Kecamatan",
    parentRegion: "Cileungsi, Kabupaten Bogor",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Service Pompa Metland Cileungsi Transyogi - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor air jernih, service pompa submersible & jet pump, dan kuras sumur terdekat di Metland Cileungsi, Metland Transyogi, dan Harvest City.",
    h1: "Jasa Sumur Bor & Service Pompa Metland Cileungsi & Transyogi",
    leadText: "Melayani seluruh kluster hunian dan ruko di Metland Cileungsi, Metland Transyogi, hingga Harvest City. DEDI BOR menyediakan pengeboran air tanah jernih bebas bau besi, servis pompa air panggilan, dan instalasi booster pump dengan pengerjaan rapi.",
    soilCharacteristics: "Kawasan Metland Cileungsi dan koridor Transyogi memiliki lapisan lempung kemerahan dan lapisan padas di beberapa titik. Pengeboran pada kedalaman 30–45 meter menjaga air tetap jernih dan debit stabil sepanjang tahun.",
    typicalDepth: "30 - 45 Meter (Rumah Kluster & Ruko)",
    recommendedPump: "Pompa Jet Pump 375W atau Pompa Satelit Submersible 0.75 - 1 HP",
    keyHighlights: [
      "Hanya 10-15 menit dari workshop DEDI BOR di Gunung Putri",
      "Pengerjaan bersih dan rapi sesuai aturan lingkungan kluster Metland",
      "Service pompa air mati, pemasangan filter air, dan instalasi toren otomatis",
      "Gratis survei lokasi dan konsultasi estimasi biaya"
    ],
    coveredDistrictsOrVillages: [
      "Metland Cileungsi",
      "Metland Transyogi",
      "Harvest City",
      "Pasir Angin",
      "Limusnunggal",
      "Cipicung",
      "Cileungsi Kidul"
    ]
  },
  "citra-indah": {
    slug: "citra-indah",
    name: "Citra Indah City",
    type: "Kecamatan",
    parentRegion: "Jonggol, Kabupaten Bogor",
    tier: "Area Jangkauan",
    title: "Jasa Sumur Bor & Service Pompa Citra Indah City Jonggol - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor tembus padas, instalasi pompa submersible, dan service pompa air terdekat di Citra Indah City Jonggol dan sekitarnya.",
    h1: "Jasa Sumur Bor & Service Pompa Citra Indah City Jonggol",
    leadText: "Kawasan perumahan Citra Indah City Jonggol memiliki kontur tanah berbukit yang sering membutuhkan pengeboran lebih dalam untuk mendapatkan sumber air bersih yang stabil. DEDI BOR siap melayani pembuatan sumur bor baru maupun servis pompa di seluruh bukit/kluster Citra Indah.",
    soilCharacteristics: "Kontur perbukitan Citra Indah City memiliki lapisan tanah liat padat hingga batuan padas keras di kedalaman 15 meter ke bawah. Penggunaan mesin bor hidrolik bertorsi tinggi dan casing AW SNI mencegah lubang sumur longsor.",
    typicalDepth: "35 - 55 Meter (Kluster Perumahan Bukit Citra Indah)",
    recommendedPump: "Pompa Submersible Satelit 0.75 - 1.5 HP (Multi-stage)",
    keyHighlights: [
      "Berpengalaman mengebor lapisan tanah padas keras di area perbukitan Citra Indah",
      "Service pompa satelit terbakar, ganti kabel submersible, dan kuras sumur",
      "Pemasangan pipa casing AW tebal berstandar SNI",
      "Konsultasi dan survei titik pengeboran ke seluruh kluster Citra Indah City"
    ],
    coveredDistrictsOrVillages: [
      "Citra Indah City",
      "Sukamaju",
      "Singajaya",
      "Sirnagalih",
      "Jonggol",
      "Sukasirna"
    ]
  },
  "citragrand-cibubur": {
    slug: "citragrand-cibubur",
    name: "CitraGrand & CitraGran CBD",
    type: "Kecamatan",
    parentRegion: "Cibubur – Bekasi / Bogor",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Service Pompa CitraGrand CBD Cibubur - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor bersih, service pompa submersible & booster pump, dan kuras sumur terdekat di CitraGrand Cibubur, CitraGran CBD, dan Jatikarya.",
    h1: "Jasa Sumur Bor & Service Pompa CitraGrand & CitraGran CBD",
    leadText: "Melayani seluruh kluster hunian dan area komersial CitraGrand Cibubur serta CitraGran CBD di koridor Transyogi. DEDI BOR mengerjakan pengeboran air tanah bersih, instalasi pompa satelit hening, dan servis pompa panggilan dengan standar kebersihan kluster modern.",
    soilCharacteristics: "Koridor Cibubur – Jatikarya memiliki lapisan tanah merah liat dengan sumber air bersih pada kedalaman 30–45 meter. Isolasi pipa casing rapat menjaga air tetap jernih tanpa bau karat.",
    typicalDepth: "30 - 45 Meter (Rumah Kluster & Ruko CBD)",
    recommendedPump: "Pompa Satelit Submersible 0.75 - 1 HP (Hening & Hemat Listrik)",
    keyHighlights: [
      "Lokasi dekat dari workshop DEDI BOR di Cikeas Udik (akses cepat via Alternatif Cibubur)",
      "Pengerjaan rapi dan bersih sesuai standar keamanan & kebersihan kluster",
      "Ahli servis pompa booster, pompa submersible, dan instalasi pipa toren",
      "Survey lokasi dan konsultasi estimasi teknis gratis"
    ],
    coveredDistrictsOrVillages: [
      "CitraGrand Cibubur",
      "CitraGran CBD",
      "Jatikarya",
      "Jatisampurna",
      "Kranggan",
      "Cibubur"
    ]
  },
  "raffles-hills": {
    slug: "raffles-hills",
    name: "Raffles Hills Cibubur",
    type: "Kecamatan",
    parentRegion: "Cibubur – Depok",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Service Pompa Raffles Hills Cibubur - DEDI BOR",
    metaDescription: "Jasa sumur bor air jernih, service pompa air, instalasi booster pump, dan grounding petir terdekat di Raffles Hills Cibubur dan Harjamukti.",
    h1: "Jasa Sumur Bor & Service Pompa Raffles Hills Cibubur",
    leadText: "DEDI BOR siap melayani kebutuhan air bersih rumah tangga, renovasi instalasi pompa, dan perawatan sumur bor di seluruh kluster Raffles Hills Cibubur. Teknisi berpengalaman kami menjaga area halaman rumah tetap bersih selama pengerjaan.",
    soilCharacteristics: "Area Raffles Hills dan Harjamukti memiliki lapisan tanah lempung liat dengan akuifer stabil di kedalaman menengah. Pengeboran terukur menghasilkan debit air yang kuat untuk rumah bertingkat.",
    typicalDepth: "30 - 45 Meter (Rumah Tinggal Kluster)",
    recommendedPump: "Pompa Satelit Submersible 0.75 - 1 HP + Booster Pump Otomatis",
    keyHighlights: [
      "Pengerjaan higienis dan minim lumpur di area perumahan kluster Raffles Hills",
      "Servis pompa dorong (booster pump), ganti pressure switch/tabung, dan pompa satelit",
      "Pengeboran grounding system untuk proteksi petir rumah bertingkat",
      "Respon teknisi cepat ke kawasan Alternatif Cibubur"
    ],
    coveredDistrictsOrVillages: [
      "Raffles Hills",
      "Harjamukti",
      "Cimanggis",
      "Cibubur",
      "Tapos",
      "Leuwinanggung"
    ]
  },
  "cibubur-country": {
    slug: "cibubur-country",
    name: "Cibubur Country",
    type: "Kecamatan",
    parentRegion: "Cikeas Udik, Gunung Putri",
    tier: "Area Utama",
    title: "Jasa Sumur Bor & Service Pompa Cibubur Country Cikeas - DEDI BOR",
    metaDescription: "Jasa pengeboran sumur bor, service pompa air jet pump/submersible, dan kuras sumur terdekat di Cibubur Country, Cikeas Udik, Gunung Putri.",
    h1: "Jasa Sumur Bor & Service Pompa Cibubur Country Cikeas",
    leadText: "Berada di wilayah yang sama dengan workshop kami di Cikeas Udik, Gunung Putri, Cibubur Country adalah area dengan respon teknisi tercepat DEDI BOR. Kami melayani pembuatan sumur bor baru, kuras sumur berpasir/keruh, hingga servis pompa panggilan.",
    soilCharacteristics: "Kawasan Cibubur Country dan Cikeas Udik memiliki lapisan tanah merah dengan potensi air bersih baik pada kedalaman 28–45 meter. Pemasangan filter screen dan casing SNI mencegah pasir halus masuk ke pompa.",
    typicalDepth: "28 - 45 Meter (Rumah Kluster & Ruko)",
    recommendedPump: "Pompa Jet Pump 250W - 375W atau Submersible 0.75 HP",
    keyHighlights: [
      "Jarak sangat dekat dari workshop Cikeas Udik — teknisi bisa langsung meluncur",
      "Servis pompa air mati, suara kasar, atau sedotan lemah di Cibubur Country",
      "Solusi tuntas air kuning/keruh dengan perdalam sumur atau kuras kompresor",
      "Gratis survei titik bor dan konsultasi langsung"
    ],
    coveredDistrictsOrVillages: [
      "Cibubur Country",
      "Cikeas Udik",
      "Nagrak",
      "Pabuaran",
      "Kota Wisata",
      "Gunung Putri"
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
