import type {
  CulturalItem,
  Destination,
  InfrastructureReport,
  UmkmItem,
} from '../types';

export const SEED_DESTINATIONS: Destination[] = [
  // =========================================================================
  // 1. Pantai & Kawasan Pesisir
  // =========================================================================
  {
    id: '11111111-1111-4111-8111-111111111101',
    slug: 'pantai-barat-pangandaran-sunset',
    name: 'Pantai Barat Pangandaran & Pangandaran Sunset',
    tagline:
      'Spot utama menikmati sunset di Samudra Hindia, garis pantai panjang, ramah anak, serta titik naik perahu menuju Pasir Putih.',
    category: 'Pantai & Kawasan Pesisir',
    is_non_beach: false,
    district: 'Pananjung, Kec. Pangandaran',
    latitude: -7.6947,
    longitude: 108.6502,
    estimated_cost: 20000,
    price_detail:
      'Tiket masuk kawasan wisata zonasi ±Rp20.000/orang. Sewa ATV Rp50.000–Rp150.000, banana boat mulai Rp50.000, jet ski ±Rp350.000/15 menit.',
    score_culture: 3.6,
    score_facility: 4.8,
    score_access: 4.9,
    score_umkm: 4.9,
    open_hours: '06.00–17.00 WIB (area taman/sunset 24 jam)',
    highlights: [
      'Spot utama menikmati sunset di Samudra Hindia',
      'Garis pantai panjang & ramah anak',
      'Titik naik perahu menuju Pasir Putih',
      'Sewa ATV, banana boat, & jet ski',
    ],
    facilities: [
      'Parkir Luas',
      'Sewa ATV & Water Sport',
      'Taman Sunset 24 Jam',
      'Dermaga Perahu ke Pasir Putih',
      'Sentra Kuliner & Hotel',
    ],
    description:
      'Berlokasi di Pananjung, Kec. Pangandaran. Kawasan pantai utama yang terkenal sebagai spot terbaik menikmati matahari terbenam di Samudra Hindia dengan garis pantai landai yang ramah keluarga dan anak-anak.',
    image_url: './images/dest-pantai-barat.jpg',
    maps_url: 'https://maps.google.com/?q=Pantai+Barat+Pangandaran',
    interest_count: 490,
  },
  {
    id: '11111111-1111-4111-8111-111111111102',
    slug: 'pantai-timur-pangandaran',
    name: 'Pantai Timur Pangandaran',
    tagline:
      'Sisi teluk yang lebih tenang menghadap sunrise, pusat aktivitas perahu nelayan, kuliner seafood, dan water sport.',
    category: 'Pantai & Kawasan Pesisir',
    is_non_beach: false,
    district: 'Kec. Pangandaran',
    latitude: -7.6939,
    longitude: 108.6596,
    estimated_cost: 20000,
    price_detail:
      'Termasuk dalam tiket masuk kawasan wisata pantai utama Pangandaran (±Rp20.000/orang); wahana water sport & perahu tersedia terpisah.',
    score_culture: 3.9,
    score_facility: 4.7,
    score_access: 4.9,
    score_umkm: 5.0,
    open_hours: '24 jam',
    highlights: [
      'Sisi teluk lebih tenang menghadap arah sunrise',
      'Pusat aktivitas perahu nelayan tradisional',
      'Sentra kuliner seafood segar & pasar ikan',
      'Aneka wahana water sport',
    ],
    facilities: [
      'Pusat Kuliner Seafood',
      'Dermaga Perahu Nelayan',
      'Area Water Sport',
      'Parkir & Toilet',
    ],
    description:
      'Terletak di sisi timur semenanjung Pangandaran yang lebih tenang dan menghadap matahari terbit. Kawasan ini menjadi pusat aktivitas perahu nelayan, tradisi pesisir, wisata kuliner seafood, serta wahana water sport.',
    image_url: './images/dest-pantai-timur.jpg',
    maps_url: 'https://maps.google.com/?q=Pantai+Timur+Pangandaran',
    interest_count: 410,
  },
  {
    id: '11111111-1111-4111-8111-111111111103',
    slug: 'pantai-pasir-putih-pangandaran',
    name: 'Pantai Pasir Putih Pangandaran',
    tagline:
      'Pasir putih bersih, spot snorkeling, dan bangkai kapal karam yang ikonik di kawasan Cagar Alam.',
    category: 'Pantai & Kawasan Pesisir',
    is_non_beach: false,
    district: 'Kawasan Pananjung / Cagar Alam, Kec. Pangandaran',
    latitude: -7.7073,
    longitude: 108.6531,
    estimated_cost: 20000,
    price_detail:
      'Mengikuti tiket kawasan Cagar Alam / pantai utama (Rp10.000–Rp20.000/orang) atau sewa perahu penyeberangan dari Pantai Barat/Timur.',
    score_culture: 4.1,
    score_facility: 4.3,
    score_access: 4.4,
    score_umkm: 4.2,
    open_hours: '06.00–17.00 WIB (beberapa titik pesisir 24 jam)',
    highlights: [
      'Hamparan pasir putih bersih & air jernih',
      'Spot snorkeling terumbu karang',
      'Bangkai kapal karam (FV Viking) yang ikonik',
      'Akses trekking via Cagar Alam atau perahu dari Pantai Barat/Timur',
    ],
    facilities: [
      'Penyewaan Alat Snorkeling',
      'Perahu Wisata',
      'Jalur Trekking Cagar Alam',
      'Warung Minuman & Camilan',
    ],
    description:
      'Terletak di kawasan Pananjung / Cagar Alam Pangandaran. Wisatawan dapat menjangkau pantai berpasir putih ini dengan berjalan kaki menyusuri hutan Cagar Alam atau menaiki perahu dari Pantai Barat maupun Pantai Timur.',
    image_url: './images/dest-pasir-putih.jpg',
    maps_url: 'https://maps.google.com/?q=Pantai+Pasir+Putih+Pangandaran',
    interest_count: 445,
  },
  {
    id: '11111111-1111-4111-8111-111111111104',
    slug: 'pantai-karapyak-pasir-putih',
    name: 'Pantai Karapyak Pasir Putih',
    tagline:
      'Suasana lebih tenang (hidden gem), hamparan karang saat air surut dengan kolam alami kecil, & spot camping/glamping.',
    category: 'Pantai & Kawasan Pesisir',
    is_non_beach: false,
    district: 'Bagolo, Kec. Kalipucang',
    latitude: -7.6844,
    longitude: 108.7547,
    estimated_cost: 6000,
    price_detail:
      'Tiket masuk ±Rp6.000/orang, parkir motor ±Rp5.000, parkir mobil ±Rp10.000.',
    score_culture: 3.5,
    score_facility: 4.0,
    score_access: 4.2,
    score_umkm: 4.1,
    open_hours: '24 jam',
    highlights: [
      'Suasana lebih tenang (hidden gem)',
      'Hamparan karang & kolam alami kecil saat air surut',
      'Spot camping & glamping tepi pantai',
      'Warung makan tepi pantai ramah kantong',
    ],
    facilities: [
      'Parkir Motor & Mobil',
      'Area Camping / Glamping',
      'Warung Makan Tepi Pantai',
      'Gazebo & Spot Foto',
    ],
    description:
      'Berada di Bagolo, Kec. Kalipucang. Menawarkan ketenangan jauh dari keramaian pusat kota dengan hamparan karang yang membentuk kolam-kolam alami saat surut serta tiket masuk yang sangat terjangkau.',
    image_url: './images/dest-karapyak.jpg',
    maps_url: 'https://maps.google.com/?q=Pantai+Karapyak+Pangandaran',
    interest_count: 315,
  },
  {
    id: '11111111-1111-4111-8111-111111111105',
    slug: 'pantai-madasari',
    name: 'Pantai Madasari',
    tagline:
      'Gugusan pulau karang kecil di lepas pantai (Batu Leuit), Goa Kendal, spot camping, dan kuliner lobster bakar.',
    category: 'Pantai & Kawasan Pesisir',
    is_non_beach: false,
    district: 'Masawah, Kec. Cimerak',
    latitude: -7.7819,
    longitude: 108.4978,
    estimated_cost: 15000,
    price_detail: 'Tiket masuk kawasan sekitar Rp15.000–Rp20.000/orang.',
    score_culture: 3.8,
    score_facility: 3.9,
    score_access: 3.8,
    score_umkm: 4.3,
    open_hours: '24 jam',
    highlights: [
      'Gugusan pulau karang kecil seperti Batu Leuit',
      'Eksplorasi Goa Kendal di kawasan pesisir',
      'Spot camping tepi pantai berlatar ombak selatan',
      'Kuliner khas lobster bakar warga sekitar',
    ],
    facilities: [
      'Area Camping Ground',
      'Warung Seafood & Lobster Bakar',
      'Parkir Luas',
      'Toilet & Mushola',
    ],
    description:
      'Terletak di Masawah, Kec. Cimerak. Pantai eksotis dengan gugusan batu karang ikonik seperti Batu Leuit, Goa Kendal, area berkemah tepi pantai, serta sajian lobster bakar segar.',
    image_url: './images/dest-madasari.jpg',
    maps_url: 'https://maps.google.com/?q=Pantai+Madasari+Pangandaran',
    interest_count: 330,
  },
  {
    id: '11111111-1111-4111-8111-111111111106',
    slug: 'pantai-batu-hiu-karang-nini',
    name: 'Pantai Batu Hiu & Pantai Karang Nini',
    tagline:
      'Panorama tebing laut lepas dari ketinggian di Batu Hiu serta nuansa perbukitan pinus & camping di Karang Nini.',
    category: 'Pantai & Kawasan Pesisir',
    is_non_beach: false,
    district: 'Ciliang (Parigi) & Emplak (Kalipucang)',
    latitude: -7.6946,
    longitude: 108.5364,
    estimated_cost: 20000,
    price_detail: 'Tiket masuk kawasan wisata pesisir ±Rp15.000–Rp20.000/orang.',
    score_culture: 4.4,
    score_facility: 4.2,
    score_access: 4.5,
    score_umkm: 4.3,
    open_hours: 'Batu Hiu 24 jam · Karang Nini 07.00–17.00 WIB',
    highlights: [
      'Panorama tebing hijau & laut lepas di Batu Hiu',
      'Lokasi festival budaya tahunan Babarit di Ciliang/Batuhiu',
      'Nuansa perbukitan hutan pinus di Karang Nini',
      'Spot foto ketinggian & area camping',
    ],
    facilities: [
      'Taman Tebing & Pendopo',
      'Area Hutan Pinus & Camping',
      'Kios Kuliner & Oleh-Oleh',
      'Parkir & Mushola',
    ],
    description:
      'Batu Hiu di Ciliang, Kec. Parigi menyuguhkan panorama tebing dan laut lepas dari ketinggian sekaligus menjadi tuan rumah festival budaya Babarit; sedangkan Karang Nini di Emplak, Kec. Kalipucang memadukan hutan pinus, spot foto, dan area camping.',
    image_url: './images/dest-batu-hiu.jpg',
    maps_url: 'https://maps.google.com/?q=Pantai+Batu+Hiu+Pangandaran',
    interest_count: 350,
  },

  // =========================================================================
  // 2. Hutan, Gua & Wisata Edukasi
  // =========================================================================
  {
    id: '11111111-1111-4111-8111-111111111107',
    slug: 'cagar-alam-pangandaran',
    name: 'Cagar Alam Pangandaran (Goa Parat & Goa Panggung)',
    tagline:
      'Trekking hutan tropis semenanjung, satwa liar (rusa timor, lutung, banteng jawa), gua alam, dan situs sejarah.',
    category: 'Hutan, Gua & Wisata Edukasi',
    is_non_beach: true,
    district: 'Pananjung, Kec. Pangandaran',
    latitude: -7.7052,
    longitude: 108.6562,
    estimated_cost: 15000,
    price_detail:
      'Tiket masuk domestik ±Rp10.000 (hari kerja) dan Rp15.000 (akhir pekan). Jasa pemandu lokal ±Rp100.000 dan sewa senter ±Rp10.000 untuk menelusuri gua.',
    score_culture: 4.9,
    score_facility: 4.4,
    score_access: 4.9,
    score_umkm: 4.7,
    open_hours: '07.00–17.00 WIB',
    highlights: [
      'Trekking hutan tropis semenanjung Pananjung',
      'Satwa liar: rusa timor, monyet ekor panjang, lutung, & banteng jawa',
      'Eksplorasi Goa Parat & Goa Panggung',
      'Situs sejarah & peninggalan masa lalu (Batu Kalde)',
    ],
    facilities: [
      'Loket Resmi KSDA',
      'Jalur Trekking Terpelihara',
      'Jasa Pemandu Lokal & Sewa Senter',
      'Area Pengamatan Satwa',
    ],
    description:
      'Terletak di Pananjung, Kec. Pangandaran. Kawasan hutan konservasi non-pantai yang kaya keanekaragaman hayati (rusa timor, lutung, monyet ekor panjang, hingga penangkaran banteng jawa), gua alam bersejarah seperti Goa Parat dan Goa Panggung, serta situs peninggalan masa lalu.',
    image_url: './images/dest-pananjung.jpg',
    maps_url: 'https://maps.google.com/?q=Cagar+Alam+Pangandaran',
    interest_count: 420,
  },
  {
    id: '11111111-1111-4111-8111-111111111108',
    slug: 'aquarium-indonesia-pangandaran',
    name: 'Aquarium Indonesia Pangandaran',
    tagline:
      'Wisata edukasi bahari dalam ruangan yang modern, interaktif, dan ramah keluarga maupun anak-anak.',
    category: 'Hutan, Gua & Wisata Edukasi',
    is_non_beach: true,
    district: 'Komplek PPI Cikidang, Desa Babakan, Kec. Pangandaran',
    latitude: -7.6857,
    longitude: 108.6691,
    estimated_cost: 50000,
    price_detail: 'Tiket masuk dewasa sekitar Rp50.000/orang.',
    score_culture: 4.0,
    score_facility: 5.0,
    score_access: 4.8,
    score_umkm: 4.4,
    open_hours: 'Senin–Jumat 09.00–16.00 WIB · Sabtu–Minggu 08.30–16.30 WIB',
    highlights: [
      'Wisata edukasi bahari dalam ruangan (indoor)',
      'Terowongan akuarium & kolam sentuh interaktif',
      'Ramah keluarga, anak-anak, & rombongan sekolah',
      'Nyaman dikunjungi saat cuaca panas maupun hujan',
    ],
    facilities: [
      'Gedung Ber-AC & Akses Ramah Anak',
      'Parkir Luas Komplek PPI Cikidang',
      'Toilet & Mushola Bersih',
      'Kantin & Toko Suvenir',
    ],
    description:
      'Berlokasi di Komplek PPI Cikidang, Desa Babakan, Kec. Pangandaran. Destinasi edukasi modern dalam ruangan yang memperkenalkan kekayaan biota laut nusantara secara interaktif untuk keluarga dan pelajar.',
    image_url: './images/dest-aquarium.jpg',
    maps_url: 'https://maps.google.com/?q=Aquarium+Indonesia+Pangandaran',
    interest_count: 390,
  },

  // =========================================================================
  // 3. Sungai, Body Rafting & Ngarai
  // =========================================================================
  {
    id: '11111111-1111-4111-8111-111111111109',
    slug: 'green-canyon-cukang-taneuh',
    name: 'Green Canyon Pangandaran (Cukang Taneuh)',
    tagline:
      'Ngarai hijau dengan tebing batu kapur, fenomena tetesan air "Hujan Abadi" di mulut gua, perahu dayung, & body rafting.',
    category: 'Sungai, Body Rafting & Ngarai',
    is_non_beach: true,
    district: 'Jl. Raya Cijulang, Kertayasa, Kec. Cijulang',
    latitude: -7.7347,
    longitude: 108.4582,
    estimated_cost: 65000,
    price_detail:
      'Sewa perahu susur sungai Rp50.000–Rp70.000/orang (Rp150.000–Rp200.000/perahu isi 5–6 orang). Paket body rafting Rp125.000–Rp275.000+/orang tergantung jarak trek & makan.',
    score_culture: 4.5,
    score_facility: 4.8,
    score_access: 4.6,
    score_umkm: 4.7,
    open_hours: 'Sen–Kam 08.00–16.00 · Jum 13.00–16.00 · Sab–Min 07.30–16.00 WIB',
    highlights: [
      'Ngarai hijau dengan tebing batu kapur menjulang',
      'Fenomena tetesan air "Hujan Abadi" di mulut gua',
      'Susur sungai dengan perahu dayung/ketinting',
      'Paket body rafting trek pendek & panjang',
    ],
    facilities: [
      'Dermaga Perahu Resmi',
      'Parkir Bus & Mobil Luas',
      'Pusat Informasi & Perlengkapan Safety',
      'Sentra Kuliner & Oleh-Oleh Ciseureuh',
    ],
    description:
      'Berlokasi di Jl. Raya Cijulang, Kertayasa, Kec. Cijulang. Ikon ngarai sungai purba Pangandaran dengan tebing karst berlumut hijau, fenomena tetesan air "Hujan Abadi", perahu tradisional, dan petualangan body rafting.',
    image_url: './images/dest-green-canyon.jpg',
    maps_url: 'https://maps.google.com/?q=Green+Canyon+Cukang+Taneuh+Pangandaran',
    interest_count: 480,
  },
  {
    id: '11111111-1111-4111-8111-111111111110',
    slug: 'citumang-body-rafting',
    name: 'Citumang Body Rafting (Sungai Citumang)',
    tagline:
      'Aliran sungai jernih di tengah hutan rindang, melintasi gua alami, serta spot lompat tebing.',
    category: 'Sungai, Body Rafting & Ngarai',
    is_non_beach: true,
    district: 'Bojong, Kec. Parigi',
    latitude: -7.6579,
    longitude: 108.5673,
    estimated_cost: 85000,
    price_detail:
      'Paket body rafting berkisar Rp70.000–Rp150.000/orang tergantung jumlah rombongan dan paket.',
    score_culture: 4.3,
    score_facility: 4.6,
    score_access: 4.5,
    score_umkm: 4.6,
    open_hours: 'Pagi hingga sore (beberapa layanan/agen buka 24 jam)',
    highlights: [
      'Aliran sungai jernih berwarna hijau toska di tengah hutan rindang',
      'Melintasi gua alami Sungai Citumang',
      'Spot lompat tebing & terapi ikan alami',
      'Cocok untuk pemula maupun rombongan keluarga',
    ],
    facilities: [
      'Area Parkir & Basecamp Pemandu',
      'Toilet & Kamar Bilas',
      'Mushola',
      'Warung Nasi Liwet & Kuliner Warga',
    ],
    description:
      'Terletak di Desa Bojong, Kec. Parigi. Destinasi body rafting favorit yang menyuguhkan aliran sungai jernih di tengah hutan jati rindang, lorong gua, dan spot lompat tebing yang aman didampingi pemandu lokal.',
    image_url: './images/dest-citumang.jpg',
    maps_url: 'https://maps.google.com/?q=Citumang+Body+Rafting+Pangandaran',
    interest_count: 460,
  },
  {
    id: '11111111-1111-4111-8111-111111111111',
    slug: 'santirah-body-rafting',
    name: 'Santirah Body Rafting',
    tagline:
      'Kombinasi body rafting dan river tubing menyusuri aliran sungai, gua, dan air terjun berdurasi ±2 jam.',
    category: 'Sungai, Body Rafting & Ngarai',
    is_non_beach: true,
    district: 'Karangmukti, Selasari, Kec. Parigi',
    latitude: -7.6512,
    longitude: 108.5324,
    estimated_cost: 100000,
    price_detail:
      'Paket body rafting & river tubing sekitar Rp100.000–Rp150.000/orang (termasuk pelampung, ban tubing, pemandu, & dokumentasi dasar).',
    score_culture: 4.8,
    score_facility: 4.1,
    score_access: 3.7,
    score_umkm: 4.5,
    open_hours: 'Layanan/reservasi 24 jam · Pengarungan pagi hingga sore',
    highlights: [
      'Kombinasi body rafting & river tubing ±2 jam',
      'Menyusuri 4 lorong gua alami & tebing air terjun',
      'Terintegrasi dengan desa wisata & seni lokal Selasari',
      'Suasana pedesaan yang asri & ramah',
    ],
    facilities: [
      'Basecamp Pokdarwis & Pemandu',
      'Peralatan Tubing & Pelampung',
      'Homestay Warga Desa Selasari',
      'Kamar Bilas & Warung Desa',
    ],
    description:
      'Berada di Karangmukti, Desa Wisata Selasari, Kec. Parigi. Menghadirkan kombinasi body rafting dan river tubing menyusuri aliran sungai asri, gua berstalaktit, dan air terjun tersembunyi selama kurang lebih 2 jam.',
    image_url: './images/dest-selasari-santirah.jpg',
    maps_url: 'https://maps.google.com/?q=Santirah+River+Tubing+Pangandaran',
    interest_count: 340,
  },
  {
    id: '11111111-1111-4111-8111-111111111112',
    slug: 'ciwayang-batu-lumpang',
    name: 'Ciwayang Bodyrafting & Batu Lumpang Pangandaran',
    tagline:
      'Alternatif body rafting dengan tebing batu, arus sungai bervariasi, dan suasana alam yang lebih sepi.',
    category: 'Sungai, Body Rafting & Ngarai',
    is_non_beach: true,
    district: 'Cimindi (Cigugur) & Parakanmanggu (Parigi)',
    latitude: -7.6418,
    longitude: 108.4819,
    estimated_cost: 115000,
    price_detail:
      'Paket pengarungan body rafting sekitar Rp100.000–Rp150.000/orang tergantung rute & perlengkapan.',
    score_culture: 4.5,
    score_facility: 3.7,
    score_access: 3.4,
    score_umkm: 4.0,
    open_hours: 'Ciwayang 08.00–17.00 WIB · Batu Lumpang 06.30 WIB hingga malam',
    highlights: [
      'Tebing batu alami & formasi karst unik',
      'Arus sungai bervariasi yang menantang',
      'Suasana alam lebih tenang & tidak terlalu padat',
      'Cocok untuk pencinta petualangan alam bebas',
    ],
    facilities: [
      'Basecamp Pemandu Lokal',
      'Peralatan Safety Body Rafting',
      'Parkir & Kamar Ganti Sederhana',
      'Warung Warga',
    ],
    description:
      'Ciwayang berada di Cimindi, Kec. Cigugur sementara Batu Lumpang di Parakanmanggu, Kec. Parigi. Keduanya menjadi alternatif body rafting dengan formasi tebing batu menawan, arus sungai bervariasi, serta suasana alam yang lebih sunyi.',
    image_url: './images/dest-ciwayang.jpg',
    maps_url: 'https://maps.google.com/?q=Ciwayang+Body+Rafting+Pangandaran',
    interest_count: 265,
  },
];

export const SEED_CULTURAL_ITEMS: CulturalItem[] = [
  // =========================================================================
  // 1. Seni Tari & Pertunjukan Khas (Ikonik)
  // =========================================================================
  {
    id: '22222222-2222-4222-8222-222222222201',
    title: 'Ronggeng Gunung & Ronggeng Amen',
    type: 'Seni Tari & Pertunjukan Khas',
    schedule_info: 'Acara Adat Sakral & Pentas Interaktif Wisatawan',
    event_month: 'Sepanjang Tahun & Festival',
    location: 'Desa Wisata & Sanggar Seni Pangandaran',
    origin_story:
      'Seni tari dan nyanyian legendaris asli Pangandaran yang menceritakan kisah Patih Kidang Pananjung dan Dewi Siti Samoja.',
    description:
      'Ronggeng Gunung umumnya tampil pada acara adat sakral, sedangkan Ronggeng Amen adalah versi pengembangannya yang lebih merakyat dan interaktif, di mana wisatawan maupun warga boleh ikut menari bersama diiringi alat musik tradisional.',
    image_url: './images/culture-ronggeng-gunung.jpg',
    destination_id: '11111111-1111-4111-8111-111111111107',
  },
  {
    id: '22222222-2222-4222-8222-222222222202',
    title: 'Seni Badud',
    type: 'Seni Tari & Pertunjukan Khas',
    schedule_info: 'Perayaan Panen & Agenda Budaya Daerah',
    event_month: 'Agustus - Oktober',
    location: 'Wilayah Cijulang, Kab. Pangandaran',
    origin_story:
      'Kesenian buhun (kuno) dari wilayah Cijulang yang awalnya digunakan untuk mengiringi prosesi panen padi.',
    description:
      'Pertunjukan seni rakyat yang menggabungkan musik angklung, dogdog, serta penari yang mengenakan topeng karakter hewan (seperti harimau atau monyet) yang menghibur penonton dengan gerak jenaka.',
    image_url: './images/culture-badud.jpg',
    destination_id: '11111111-1111-4111-8111-111111111109',
  },
  {
    id: '22222222-2222-4222-8222-222222222203',
    title: 'Seni Lebon',
    type: 'Seni Tari & Pertunjukan Khas',
    schedule_info: 'Paket Hiburan Desa Wisata Selasari',
    event_month: 'Sepanjang Tahun (Reservasi & Acara Desa)',
    location: 'Desa Selasari, Kec. Parigi',
    origin_story:
      'Dahulu digunakan sebagai sarana penyelesaian sengketa adat di masyarakat Desa Selasari.',
    description:
      'Atraksi bela diri tradisional khas Desa Selasari yang memadukan ketangkasan fisik jawara dengan iringan musik pencak silat—kini dikemas menjadi hiburan budaya yang atraktif bagi wisatawan.',
    image_url: './images/culture-lebon.jpg',
    destination_id: '11111111-1111-4111-8111-111111111111',
  },

  // =========================================================================
  // 2. Akulturasi Budaya Sunda & Jawa
  // =========================================================================
  {
    id: '22222222-2222-4222-8222-222222222204',
    title: 'Kuda Lumping (Ebeg)',
    type: 'Akulturasi Budaya Sunda & Jawa',
    schedule_info: 'Hajatan Warga & Milangkala Kab. Pangandaran',
    event_month: 'Oktober & Hari Besar',
    location: 'Tersebar di Kecamatan se-Pangandaran',
    origin_story:
      'Akulturasi budaya Jawa Tengah dan Sunda di perbatasan yang sangat mengakar di masyarakat Pangandaran.',
    description:
      'Sangat populer di Pangandaran sebagai hiburan rakyat, baik saat hajatan warga maupun festival daerah seperti Milangkala Kabupaten yang melibatkan ratusan penari kuda kepang, atraksi kekebalan (trance), dan unsur komedi.',
    image_url: './images/culture-kuda-lumping.jpg',
    destination_id: '11111111-1111-4111-8111-111111111110',
  },
  {
    id: '22222222-2222-4222-8222-222222222205',
    title: 'Wayang Golek & Wayang Kulit',
    type: 'Akulturasi Budaya Sunda & Jawa',
    schedule_info: 'Pentas Semalam Suntuk di Panggung Terbuka',
    event_month: 'Perayaan Besar & Ruwatan',
    location: 'Panggung Terbuka Pantai Barat & Desa-Desa',
    origin_story:
      'Bukti hidup berdampingannya tradisi pewayangan Sunda (Wayang Golek) dan Jawa (Wayang Kulit) di Pangandaran.',
    description:
      'Keduanya sama-sama eksis dan memiliki basis penggemar kuat di Pangandaran, sering dipentaskan semalam suntuk di panggung terbuka kawasan Pantai Barat maupun di desa-desa saat perayaan besar.',
    image_url: './images/culture-batik-workshop.jpg',
    destination_id: '11111111-1111-4111-8111-111111111101',
  },
  {
    id: '22222222-2222-4222-8222-222222222206',
    title: 'Seni Kentongan & Sintren',
    type: 'Akulturasi Budaya Sunda & Jawa',
    schedule_info: 'Pentas Pesisir & Acara Kemasyarakatan',
    event_month: 'Berkala Sepanjang Tahun',
    location: 'Kawasan Pesisir Pangandaran',
    origin_story:
      'Perpaduan seni musik bambu tradisional dengan tarian mistis-klasik asal Banyumas yang tumbuh subur di pesisir.',
    description:
      'Kentongan memadukan alat musik bambu dengan gamelan dan kendang yang ritmis, sementara Sintren merupakan kesenian tari bernuansa magis asal Banyumas yang turut berkembang di wilayah pesisir Pangandaran.',
    image_url: './images/culture-sintren.jpg',
    destination_id: '11111111-1111-4111-8111-111111111102',
  },

  // =========================================================================
  // 3. Ritual Adat & Festival Tahunan
  // =========================================================================
  {
    id: '22222222-2222-4222-8222-222222222207',
    title: 'Tradisi Hajat Laut',
    type: 'Ritual Adat & Festival Tahunan',
    schedule_info: 'Bulan Muharam atau Maulud (Tahunan)',
    event_month: 'Muharam / Maulud',
    location: 'Pantai Barat & Pantai Timur Pangandaran',
    origin_story:
      'Pesta rakyat tahunan masyarakat nelayan Pangandaran sebagai ungkapan syukur atas hasil laut dan keselamatan.',
    description:
      'Rangkaian hiburannya meliputi arak-arakan perahu hias, kirab dongdang (sesaji), makan bersama masyarakat dan wisatawan, hingga pentas seni tradisional semalaman (kemitan).',
    image_url: './images/culture-hajat-laut.jpg',
    destination_id: '11111111-1111-4111-8111-111111111102',
  },
  {
    id: '22222222-2222-4222-8222-222222222208',
    title: 'Batuhiu Culture Festival (Babarit)',
    type: 'Ritual Adat & Festival Tahunan',
    schedule_info: 'Menjelang Tahun Baru Islam (Tahunan)',
    event_month: 'Muharam',
    location: 'Desa Ciliang / Kawasan Pantai Batu Hiu',
    origin_story:
      'Ritual syukuran desa pesisir selatan Pangandaran yang dikemas menjadi festival budaya daerah.',
    description:
      'Festival budaya tahunan di kawasan Desa Ciliang/Batuhiu menjelang Tahun Baru Islam yang menyuguhkan doa bersama, lomba permainan rakyat (seperti layang-layang sasawangan), rebana, dan pentas Ronggeng Amen.',
    image_url: './images/dest-batu-hiu.jpg',
    destination_id: '11111111-1111-4111-8111-111111111106',
  },
  {
    id: '22222222-2222-4222-8222-222222222209',
    title: 'Pangandaran Icon Carnival & Milangkala',
    type: 'Ritual Adat & Festival Tahunan',
    schedule_info: 'Setiap Bulan Oktober (Hari Jadi Kabupaten)',
    event_month: 'Oktober',
    location: 'Pusat Kabupaten & Kawasan Wisata Pangandaran',
    origin_story:
      'Perayaan hari jadi Kabupaten Pangandaran yang memadukan potensi seni, budaya, dan kuliner daerah.',
    description:
      'Diramaikan dengan karnaval kostum bertema kearifan lokal, festival kuliner tradisional (seperti Pindang Gunung), serta pagelaran seni kolosal dari berbagai kecamatan.',
    image_url: './images/umkm-pindang-gunung.jpg',
    destination_id: '11111111-1111-4111-8111-111111111101',
  },
];

export const SEED_UMKM_ITEMS: UmkmItem[] = [
  {
    id: '33333333-3333-4333-8333-333333333301',
    name: 'Saung Pindang Gunung Bu Nining',
    category: 'Kuliner Khas',
    price_range: 'Rp25.000 - Rp55.000',
    featured_product: 'Pindang Gunung Ikan Kakap & Nasi Liwet',
    description:
      'Menyajikan Pindang Gunung otentik khas Pangandaran dengan kuah gurih-asam segar dari buah kedondong hutan dan kecombrang (honje). Cocok disantap hangat setelah body rafting di Citumang.',
    whatsapp_number: '6281234567801',
    address: 'Jl. Raya Bojong menuju Citumang, Kec. Parigi',
    maps_url: 'https://maps.google.com/?q=Citumang+Pangandaran',
    image_url: './images/umkm-pindang-gunung.jpg',
    destination_id: '11111111-1111-4111-8111-111111111110',
  },
  {
    id: '33333333-3333-4333-8333-333333333302',
    name: 'Rumah Jus Honje & Jamu Tradisional',
    category: 'Minuman Tradisional',
    price_range: 'Rp12.000 - Rp35.000',
    featured_product: 'Jus Honje Laka & Sirup Kecombrang Botol',
    description:
      'UMKM olahan bunga kecombrang (honje) khas Pangandaran dekat Dermaga Green Canyon. Segar dinikmati dingin maupun dibawa sebagai oleh-oleh sirup herbal alami.',
    whatsapp_number: '6281234567802',
    address: 'Desa Kertayasa, dekat Dermaga Green Canyon, Cijulang',
    maps_url: 'https://maps.google.com/?q=Green+Canyon+Pangandaran',
    image_url: './images/umkm-jus-honje.jpg',
    destination_id: '11111111-1111-4111-8111-111111111109',
  },
  {
    id: '33333333-3333-4333-8333-333333333303',
    name: 'Galeri Batik Dahon Cijulang',
    category: 'Kriya & Batik',
    price_range: 'Rp85.000 - Rp450.000',
    featured_product: 'Kain Batik Ecoprint Buah Dahon & Tote Bag Alami',
    description:
      'Kriya tekstil ramah lingkungan kebanggaan UMKM Pangandaran dengan pewarna alami buah dahon (nipah) dan dedaunan pesisir.',
    whatsapp_number: '6281234567803',
    address: 'Jl. Raya Cijulang, Kec. Cijulang, Pangandaran',
    maps_url: 'https://maps.google.com/?q=Cijulang+Pangandaran',
    image_url: './images/umkm-batik-dahon.jpg',
    destination_id: '11111111-1111-4111-8111-111111111109',
  },
  {
    id: '33333333-3333-4333-8333-333333333304',
    name: 'Sentra Terasi Rebon & Jambal Roti Pananjung',
    category: 'Oleh-Oleh',
    price_range: 'Rp20.000 - Rp120.000',
    featured_product: 'Terasi Udang Rebon Asli & Ikan Jambal Roti',
    description:
      'Diproduksi langsung oleh kelompok pengolahan ikan warga sekitar Pantai Timur & Cagar Alam Pananjung secara higienis dan alami.',
    whatsapp_number: '6281234567804',
    address: 'Kawasan Pasar Wisata Pananjung, Kec. Pangandaran',
    maps_url: 'https://maps.google.com/?q=Pananjung+Pangandaran',
    image_url: './images/umkm-ikan-asin.jpg',
    destination_id: '11111111-1111-4111-8111-111111111102',
  },
  {
    id: '33333333-3333-4333-8333-333333333305',
    name: 'Pokdarwis & Homestay Desa Wisata Selasari',
    category: 'Pemandu & Homestay',
    price_range: 'Rp100.000 - Rp250.000',
    featured_product: 'Paket River Tubing Santirah + Homestay & Nasi Liwet',
    description:
      'Dikelola langsung oleh Pokdarwis Desa Selasari. Wisatawan mendapat pemandu Santirah Body Rafting, homestay warga, hingga pertunjukan Seni Lebon.',
    whatsapp_number: '6281234567805',
    address: 'Karangmukti, Desa Selasari, Kec. Parigi',
    maps_url: 'https://maps.google.com/?q=Desa+Selasari+Pangandaran',
    image_url: './images/umkm-homestay-liwet.jpg',
    destination_id: '11111111-1111-4111-8111-111111111111',
  },
];

export const SEED_REPORTS: InfrastructureReport[] = [
  {
    id: '44444444-4444-4444-8444-444444444401',
    ticket_code: 'SBD-2026-001',
    destination_id: '11111111-1111-4111-8111-111111111112',
    reporter_name: 'Raka Pratama',
    reporter_contact: 'raka@example.com',
    issue_category: 'Akses Jalan',
    severity: 'Tinggi',
    description:
      'Akses jalan menuju titik kumpul Ciwayang Bodyrafting sebagian masih sempit dan berlubang saat hujan, padahal peminat di akhir pekan terus bertambah.',
    photo_url: '',
    status: 'Diteruskan ke Instansi',
    admin_note:
      'Sudah direkap dan diteruskan ke Dinas PUPR & Disparbud sebagai prioritas akses desa wisata.',
    created_at: '2026-12-01T09:15:00Z',
  },
  {
    id: '44444444-4444-4444-8444-444444444402',
    ticket_code: 'SBD-2026-002',
    destination_id: '11111111-1111-4111-8111-111111111111',
    reporter_name: 'Nadia Putri',
    reporter_contact: '0813xxxx9901',
    issue_category: 'Rambu & Penerangan',
    severity: 'Sedang',
    description:
      'Petunjuk arah dari jalan utama Parigi menuju basecamp Santirah Body Rafting kurang terlihat di sore hari, perlu tambahan papan penunjuk reflektif.',
    photo_url: '',
    status: 'Ditinjau',
    admin_note:
      'Sedang dikoordinasikan dengan Pokdarwis Selasari untuk titik pemasangan rambu.',
    created_at: '2026-12-05T14:40:00Z',
  },
  {
    id: '44444444-4444-4444-8444-444444444403',
    ticket_code: 'SBD-2026-003',
    destination_id: '11111111-1111-4111-8111-111111111105',
    reporter_name: 'Dimas Saputra',
    reporter_contact: 'dimas@example.com',
    issue_category: 'Toilet & Sanitasi',
    severity: 'Tinggi',
    description:
      'Ketersediaan kamar bilas dan toilet di area camping Pantai Madasari perlu ditambah saat akhir pekan agar pengunjung tidak mengantre.',
    photo_url: '',
    status: 'Baru',
    admin_note: '',
    created_at: '2026-12-10T11:20:00Z',
  },
  {
    id: '44444444-4444-4444-8444-444444444404',
    ticket_code: 'SBD-2026-004',
    destination_id: '11111111-1111-4111-8111-111111111110',
    reporter_name: 'Siti Rahma',
    reporter_contact: '0852xxxx4412',
    issue_category: 'Area Parkir',
    severity: 'Sedang',
    description:
      'Saat libur panjang area parkir bus di pintu masuk Citumang padat, perlu penataan jalur keluar-masuk agar tidak macet.',
    photo_url: '',
    status: 'Ditinjau',
    admin_note: 'Masuk evaluasi penataan parkir akhir pekan.',
    created_at: '2026-12-15T08:05:00Z',
  },
];
