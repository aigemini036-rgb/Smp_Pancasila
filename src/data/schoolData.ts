import {
  NewsArticle,
  Announcement,
  Facility,
  Achievement,
  Extracurricular,
  GalleryItem,
  PancasilaValue,
  FAQItem,
  PPDBRequirement,
  PPDBJalur
} from '../types';

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    title: 'Mewujudkan Generasi Unggul, Berkarakter & Berwawasan Global',
    subtitle: 'Pendidikan Berkualitas Berbasis Profil Pelajar Pancasila',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1920&auto=format&fit=crop',
    tag: 'SMP PANCASILA JAKARTA'
  },
  {
    id: 'slide-2',
    title: 'Inovasi Pembelajaran Digital & Laboratorium AI Modern',
    subtitle: 'Memfasilitasi Bakat Masa Depan dalam Era Teknologi 5.0',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1920&auto=format&fit=crop',
    tag: 'FASILITAS UNGGULAN'
  },
  {
    id: 'slide-3',
    title: 'Prestasi Juara Tingkat Nasional & Internasional',
    subtitle: 'Wadah Pengembangan Minat, Bakat, dan Potensi Kepemimpinan',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1920&auto=format&fit=crop',
    tag: 'PRESTASI GEMILANG'
  }
];

export const PRINCIPAL_INFO = {
  name: 'Drs. H. Bambang Setyawan, M.Pd.',
  title: 'Kepala Sekolah SMP Pancasila',
  photo: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop',
  quote: 'Pendidikan bukan sekadar mengisi wadah dengan ilmu pengetahuan, melainkan menyalakan api karakter, kreativitas, dan nilai mulia kemanusiaan.',
  speechShort: 'Assalamu’alaikum Warahmatullahi Wabarakatuh. Selamat datang di portal resmi SMP Pancasila. Kami berkomitmen untuk membentuk generasi penerus bangsa yang berbudi pekerti luhur, cerdas secara akademik, unggul dalam berinovasi, serta memiliki jiwa kebangsaan yang kokoh berlandaskan Pancasila.',
  speechFull: `Assalamu’alaikum Warahmatullahi Wabarakatuh,
Salam Sejahtera dan Selamat Datang di Website Resmi SMP Pancasila.

Puji dan syukur kita panjatkan ke hadirat Tuhan Yang Maha Esa atas rahmat dan karunia-Nya sehingga website ini dapat hadir sebagai wadah informasi, komunikasi, serta transparansi publik bagi seluruh civitas akademika, orang tua siswa, dan masyarakat luas.

Di era transformasi digital yang melaju cepat, SMP Pancasila terus beradaptasi tanpa meninggalkan nilai-nilai luhur budaya bangsa. Kami menerapkan Kurikulum Merdeka Terintegrasi dengan penguatan 6 Dimensi Profil Pelajar Pancasila. Setiap siswa tidak hanya didorong untuk meraih keunggulan akademik, tetapi juga dibimbing untuk menjadi pribadi yang mandiri, kritis, kreatif, gotong royong, dan berwawasan global.

Fasilitas modern seperti Laboratorium AI & Coding, Perpustakaan Digital, serta Lapangan Olahraga Internasional hadir mendukung ekosistem belajar yang ramah anak dan inspiratif. Mari bersama-sama bersinergi melahirkan calon pemimpin masa depan Indonesia yang tangguh, berkarakter, dan berdaya saing global.

Wassalamu’alaikum Warahmatullahi Wabarakatuh.`,
  signatureImage: 'https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=400&auto=format&fit=crop'
};

export const PANCASILA_VALUES: PancasilaValue[] = [
  {
    id: 'v1',
    title: 'Beriman & Bertaqwa',
    subtitle: 'Berakhlak Mulia',
    description: 'Menanamkan pondasi spritualitas yang kokoh, saling menghormati keberagaman agama, serta menerapkan toleransi dan akhlak luhur dalam keseharian.',
    icon: 'Heart',
    color: '#729144'
  },
  {
    id: 'v2',
    title: 'Berkebinekaan Global',
    subtitle: 'Cinta Budaya & Berwawasan Luas',
    description: 'Menghargai warisan budaya nusantara sembari membuka diri terhadap wawasan sains dan budaya global yang positif.',
    icon: 'Globe',
    color: '#4F8CC9'
  },
  {
    id: 'v3',
    title: 'Gotong Royong',
    subtitle: 'Kolaborasi & Kepedulian',
    description: 'Membiasakan sikap saling membantu, tanggap terhadap lingkungan sosial, serta aktif berpartisipasi dalam proyek kebaikan bersama.',
    icon: 'Users',
    color: '#F9CF00'
  },
  {
    id: 'v4',
    title: 'Mandiri',
    subtitle: 'Tanggung Jawab & Disiplin',
    description: 'Mendorong siswa mampu mengelola waktu, bertanggung jawab atas proses belajar pribadi, dan tangguh menghadapi tantangan.',
    icon: 'Target',
    color: '#729144'
  },
  {
    id: 'v5',
    title: 'Bernalar Kritis',
    subtitle: 'Inovasi & Literasi Digital',
    description: 'Melatih kemampuan menganalisis informasi secara objektif, memecahkan masalah kompleks, dan berpikir ilmiah.',
    icon: 'Brain',
    color: '#4F8CC9'
  },
  {
    id: 'v6',
    title: 'Kreatif',
    subtitle: 'Karya & Gagasan Baru',
    description: 'Menyalakan ide-ide orisinal dalam karya seni, sains, teknologi, dan kewirausahaan murid.',
    icon: 'Sparkles',
    color: '#F9CF00'
  }
];

export const SCHOOL_STATS = [
  { label: 'Siswa Aktif', count: 850, suffix: '+', icon: 'GraduationCap' },
  { label: 'Tenaga Pendidik & Staf', count: 62, suffix: '', icon: 'UserCheck' },
  { label: 'Prestasi 3 Tahun Terakhir', count: 145, suffix: '+', icon: 'Trophy' },
  { label: 'Ekstrakulikuler Pilihan', count: 24, suffix: '', icon: 'Activity' },
  { label: 'Tingkat Kelulusan & PTN/SMAN', count: 100, suffix: '%', icon: 'Award' },
];

export const WHY_CHOOSE_US = [
  {
    id: 'w1',
    title: 'Kurikulum Berbasis Karakter & STEAM',
    description: 'Mengintegrasikan pembelajaran Sains, Teknologi, Teknik, Seni, dan Matematika yang berakar pada nilai Pancasila.',
    icon: 'BookOpen'
  },
  {
    id: 'w2',
    title: 'Smart Classroom & Lab AI Modern',
    description: 'Ruang kelas ber-AC lengkap dengan papan tulis interaktif, tablet pembelajaran, dan akses internet berkecepatan tinggi.',
    icon: 'Cpu'
  },
  {
    id: 'w3',
    title: 'Guru Berpengalaman & Tersertifikasi',
    description: 'Tim pengajar lulusan universitas ternama yang berdedikasi tinggi dan bersertifikasi pendidik nasional.',
    icon: 'Award'
  },
  {
    id: 'w4',
    title: 'Lingkungan Asri & Green School',
    description: 'Kampus seluas 2.5 hektar bertema eco-friendly dengan ruang terbuka hijau, hidroponik, dan zona bebas plastik.',
    icon: 'Trees'
  },
  {
    id: 'w5',
    title: 'Program Pertukaran & Kelas Internasional',
    description: 'Kerjasama dengan sekolah mitra mancanegara untuk mengasah kemampuan bahasa Inggris dan wawasan global.',
    icon: 'Compass'
  },
  {
    id: 'w6',
    title: 'Pembinaan Prestasi Terpadu',
    description: 'Klub olimpiade sains, olahraga, dan seni yang dibimbing intensif oleh pelatih profesional bersertifikat.',
    icon: 'Zap'
  }
];

export const FACILITIES: Facility[] = [
  {
    id: 'fac-1',
    name: 'Laboratorium Komputer & AI Center',
    category: 'Teknologi',
    description: 'Fasilitas 40 unit iMac & PC spesifikasi tinggi dilengkapi perangkat lunak pemrograman, AI modeling, dan desain grafis.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: ['40 PC High Spec', 'Fiber Optic 1 Gbps', 'Interactive Smart Board', 'Robotik Starter Kit'],
    panoramaUrl: '360-lab-ai'
  },
  {
    id: 'fac-2',
    name: 'Perpustakaan Digital "Cahaya Literasi"',
    category: 'Akademik',
    description: 'Koleksi 15.000+ buku fisik, e-book reader, ruang baca privat, cafe belajar, serta garuda portal jurnal ilmiah.',
    image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: ['Kapasitas 150 Orang', '15.000+ Judul Buku', 'Quiet Zone Audio', 'E-Catalog Touchscreen']
  },
  {
    id: 'fac-3',
    name: 'Auditorium Utama & Hall Seni',
    category: 'Seni',
    description: 'Gedung pertunjukan berkapasitas 800 kursi dengan tata suara profesional, pencahayaan panggung, dan sistem pendingin terpusat.',
    image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: ['Kapasitas 800 Seat', 'Lighting System 50kW', 'Acoustic Wall Treatment', 'Ruang Rias Artis']
  },
  {
    id: 'fac-4',
    name: 'GOR & Gelanggang Olahraga Interaktif',
    category: 'Olahraga',
    description: 'Lapangan serbaguna indoor bersertifikat untuk Basket, Futsal, Bulutangkis, dan Voli lengkap dengan tribun penonton.',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: ['Lantai Vinyl Interlocking', 'Tribun 500 Penonton', 'Papan Skor Digital', 'Ruang Ganti Lockers']
  },
  {
    id: 'fac-5',
    name: 'Laboratorium IPA & Bioteknologi',
    category: 'Akademik',
    description: 'Ruang eksperimen Fisika, Kimia, dan Biologi lengkap dengan mikroskop stereo digital, fume hood, dan perlengkapan pengujian.',
    image: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: ['Mikroskop Digital 4K', 'Peralatan Kimia Terstandar', 'Sistem Keselamatan Darurat', 'Kebun Uji Biologi']
  },
  {
    id: 'fac-6',
    name: 'Kantin Sehat & Green Eco Garden',
    category: 'Fasilitas Umum',
    description: 'Kantin higienis bebas pengawet dengan transaksi nontunai (cashless), dikelilingi taman hidroponik asri.',
    image: 'https://images.unsplash.com/photo-1567521464027-f127ff144326?q=80&w=1000&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1567521464027-f127ff144326?q=80&w=1000&auto=format&fit=crop'
    ],
    specs: ['Cashless Tap Card', 'Menu Teruji Ahli Gizi', 'Pengolahan Kompos Mandiri', 'Area Outdoor Gazebo']
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    title: 'Juara 1 Olimpiade Sains Nasional (OSN) Matematika 2025',
    category: 'Sains & Robotik',
    level: 'Nasional',
    year: '2025',
    winner: 'Muhammad Rizky Pratama (Kelas 9A)',
    description: 'Meraih medali emas OSN bidang Matematika setelah mengalahkan 500 peserta dari seluruh provinsi Indonesia.',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=800&auto=format&fit=crop',
    badge: 'Medali Emas OSN'
  },
  {
    id: 'ach-2',
    title: 'Medali Emas Asian Junior Robotics Championship Singapore',
    category: 'Sains & Robotik',
    level: 'Internasional',
    year: '2025',
    winner: 'Tim Robotik SMP Pancasila',
    description: 'Berhasil merancang robot pemilah sampah otomatis berbasis AI dan memenangkan kategori Innovation Design.',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop',
    badge: 'Gold Award Asian Robotics'
  },
  {
    id: 'ach-3',
    title: 'Juara Umum Kejuaraan Futsal Pelajar DKI Jakarta',
    category: 'Olahraga',
    level: 'Provinsi',
    year: '2024',
    winner: 'Tim Futsal Utama SMP Pancasila',
    description: 'Meraih trofi bergilir Gubernur DKI Jakarta setelah tidak terkalahkan dalam 8 pertandingan berturut-turut.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=800&auto=format&fit=crop',
    badge: 'Trofi Gubernur'
  },
  {
    id: 'ach-4',
    title: 'Juara 1 Festival & Lomba Seni Siswa Nasional (FLS2N) Tari Tradisional',
    category: 'Seni',
    level: 'Nasional',
    year: '2024',
    winner: 'Sanggar Tari Pancasila',
    description: 'Menampilkan tarian kreasi khas Nusantara bertema "Harmoni Kebinekaan" yang memukau dewan juri.',
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=800&auto=format&fit=crop',
    badge: 'Juara 1 FLS2N'
  },
  {
    id: 'ach-5',
    title: 'Best Speaker National Junior English Debate Championship',
    category: 'Akademik',
    level: 'Nasional',
    year: '2024',
    winner: 'Anindya Putri Hapsari (Kelas 8B)',
    description: 'Menyabet predikat Pembicara Terbaik dalam debat Bahasa Inggris tingkat nasional mengenai isu iklim.',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=800&auto=format&fit=crop',
    badge: 'Best Speaker'
  }
];

export const EXTRACURRICULARS: Extracurricular[] = [
  {
    id: 'ek-1',
    name: 'Pramuka Garuda (Gugus Depan 04.112)',
    category: 'Wajib',
    mentor: 'Kak Ahmad Sofyan, S.Pd.',
    schedule: 'Jumat, 14.30 - 16.30 WIB',
    description: 'Membentuk kedisiplinan, kepemimpinan, kemandirian, serta kecintaan pada alam dan tanah air melalui giat kepramukaan.',
    highlights: ['Kemah Nusa Pancasila', 'Pramuka Garuda Champion', 'Teknik Survival & Navigasi'],
    image: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=800&auto=format&fit=crop',
    iconName: 'Compass'
  },
  {
    id: 'ek-2',
    name: 'Coding & Robotik Club',
    category: 'Sains & Teknologi',
    mentor: 'Ir. Hendra Wijaya, M.T.',
    schedule: 'Selasa, 15.00 - 17.00 WIB',
    description: 'Mengajarkan dasar pemrograman Python, Scratch, logika mikrokorntroler Arduino, dan perakitan robot AI.',
    highlights: ['Kompetisi Robotik Internasional', 'Projek Smart Home', 'Pelatihan AI dasar'],
    image: 'https://images.unsplash.com/photo-1561557944-6e7860d1a7eb?q=80&w=800&auto=format&fit=crop',
    iconName: 'Cpu'
  },
  {
    id: 'ek-3',
    name: 'Paskibra "Satria Pancasila"',
    category: 'Bela Negara',
    mentor: 'Pelda Triyono',
    schedule: 'Rabu & Sabtu, 15.30 - 17.00 WIB',
    description: 'Melatih PBB, ketahanan fisik, konsentrasi, serta kehormatan pengibar bendera pada upacara nasional.',
    highlights: ['Pengibar Bendera Kota Jakarta', 'Juara 1 LKBB Jabodetabek', 'Latihan Kedisiplinan'],
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop',
    iconName: 'Flag'
  },
  {
    id: 'ek-4',
    name: 'Klub Basket "Pancasila Eagles"',
    category: 'Olahraga',
    mentor: 'Coach Anton Kurniawan',
    schedule: 'Senin & Kamis, 15.30 - 17.30 WIB',
    description: 'Pelatihan teknik dribble, shooting, strategi bertanding, dan pembentukan kerja sama tim yang solid.',
    highlights: ['Juara DBL Junior', 'Fasilitas Indoor Court Standard FIBA', 'Tryout Rutin Antarsekolah'],
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=800&auto=format&fit=crop',
    iconName: 'Activity'
  },
  {
    id: 'ek-5',
    name: 'English Debating & Public Speaking',
    category: 'Bahasa',
    mentor: 'Ms. Clara Santoso, M.A.',
    schedule: 'Rabu, 15.00 - 16.30 WIB',
    description: 'Melatih kemampuan berargumen dalam Bahasa Inggris, pemikiran kritis, orator, dan kepercayaan diri.',
    highlights: ['Model United Nations (MUN) Junior', 'Sertifikasi Public Speaking', 'National Debating League'],
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop',
    iconName: 'MessageSquare'
  },
  {
    id: 'ek-6',
    name: 'Sanggar Tari Nusantara & Modern',
    category: 'Seni & Budaya',
    mentor: 'Ibu Ratna Dewi, S.Sn.',
    schedule: 'Sabtu, 09.00 - 11.00 WIB',
    description: 'Latihan tarian tradisional khas Nusantara serta tarian kreasi modern untuk mengasah keluwesan dan apresiasi seni.',
    highlights: ['Tampil di Misi Kebudayaan', 'Pentas Seni Tahunan', 'Kostum & Rias Profesional'],
    image: 'https://images.unsplash.com/photo-1518834107812-67b0b7c58434?q=80&w=800&auto=format&fit=crop',
    iconName: 'Music'
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'SMP Pancasila Resmi Meluncurkan Program Kelas Cerdas Berbasis AI & Kemitraan Global',
    slug: 'peluncuran-kelas-cerdas-ai-2026',
    excerpt: 'Langkah nyata dalam mendukung Kurikulum Merdeka Terintegrasi dengan menghadirkan modul pembelajaran kecerdasan buatan terapan.',
    content: `Jakarta — SMP Pancasila kembali mengukuhkan posisinya sebagai pelopor pendidikan berbasis teknologi dengan meresmikan Program Kelas Cerdas Berbasis AI pada awal semester ajaran ini.

Peluncuran ini dihadiri oleh Kepala Dinas Pendidikan, juri teknologi, serta jajaran pengurus yayasan. Dalam sambutannya, Kepala Sekolah Drs. H. Bambang Setyawan, M.Pd. menyampaikan bahwa keberadaan teknologi AI dalam kelas bukan untuk menggantikan peran guru, melainkan menjadi mitra yang memperkaya daya analisis siswa.

"Kami ingin para siswa tidak sekadar menjadi konsumen teknologi, melainkan pencipta solusi masa depan yang berlandaskan etika dan karakter Pancasila," tegas beliau.

Siswa akan mempelajari dasar logika algoritma, etika kecerdasan buatan, hingga aplikasi praktis untuk memecahkan masalah lingkungan di sekitar sekolah.`,
    category: 'Inovasi',
    date: '3 Agustus 2026',
    author: 'Tim Humas SMP Pancasila',
    readTime: '4 menit baca',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1000&auto=format&fit=crop',
    featured: true,
    tags: ['Inovasi', 'AI Education', 'Kurikulum Merdeka']
  },
  {
    id: 'news-2',
    title: 'Siswa SMP Pancasila Raih Medali Emas Olimpiade Sains Nasional 2025',
    slug: 'siswa-raih-medali-emas-osn-2025',
    excerpt: 'Muhammad Rizky Pratama berhasil menyumbangkan medali emas bidang Matematika dalam ajang OSN tingkat nasional.',
    content: `Prestasi membanggakan kembali diukir oleh murid SMP Pancasila. Muhammad Rizky Pratama, siswa kelas 9A, meraih Medali Emas dalam Olimpiade Sains Nasional (OSN) Matematika yang diselenggarakan Kementerian Pendidikan.

Rizky berhasil melalui persaingan ketat mulai dari tingkat kabupaten, provinsi, hingga puncaknya di babak final nasional. Persiapan intensif bersama Tim Pembina Olimpiade Sekolah selama 6 bulan membuah hasil yang luar biasa.`,
    category: 'Prestasi',
    date: '28 Juli 2026',
    author: 'Redaksi Prestasi',
    readTime: '3 menit baca',
    image: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?q=80&w=1000&auto=format&fit=crop',
    featured: false,
    tags: ['OSN', 'Matematika', 'Juara Nasional']
  },
  {
    id: 'news-3',
    title: 'Peringatan Hari Kemerdekaan & Pentas Seni Kebudayaan Nusantara',
    slug: 'peringatan-hari-kemerdekaan-2026',
    excerpt: 'Rangkaian lomba tradisional, pameran karya siswa, dan pertunjukan wayang kontemporer memeriahkan kampus SMP Pancasila.',
    content: `Semangat kebangsaan membara di seluruh pelosok kampus SMP Pancasila saat peringatan Hari Kemerdekaan RI. Acara diisi dengan Pawai Budaya Baju Adat, pameran hasil projek Profil Pelajar Pancasila, serta bazaar makanan tradisional sehat karya OSIS.`,
    category: 'Kegiatan',
    date: '17 Agustus 2026',
    author: 'Panitia Pensi',
    readTime: '3 menit baca',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000&auto=format&fit=crop',
    featured: false,
    tags: ['Pensi', 'Kebudayaan', 'Pancasila']
  }
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Pendaftaran PPDB Gelombang 1 Tahun Ajaran 2026/2027 Telah Resmi Dibuka',
    date: '1 November 2026',
    category: 'PPDB',
    urgent: true,
    content: 'Pendaftaran Peserta Didik Baru (PPDB) Jalur Pre-Registration Gelombang 1 dapat diakses secara online mulai hari ini hingga 28 Februari 2027. Dapatkan potongan biaya pendaftaran awal dan beasiswa prestasi!',
    downloadUrl: '#',
    fileName: 'Brosur_PPDB_2026_SMP_Pancasila.pdf'
  },
  {
    id: 'ann-2',
    title: 'Jadwal Penilaian Tengah Semester (PTS) Ganjil Tahun Ajaran 2026/2027',
    date: '20 September 2026',
    category: 'Akademik',
    urgent: false,
    content: 'Diberitahukan kepada seluruh siswa kelas VII, VIII, dan IX bahwa PTS Ganjil akan dilaksanakan secara berbasis CBT mulai tanggal 28 September hingga 3 Oktober 2026.',
    downloadUrl: '#',
    fileName: 'Jadwal_PTS_Ganjil_2026.pdf'
  },
  {
    id: 'ann-3',
    title: 'Undangan Pertemuan Orang Tua Murid Baru & Sosialisasi Kurikulum Merdeka',
    date: '10 Juli 2026',
    category: 'Penting',
    urgent: false,
    content: 'Bapak/Ibu Orang Tua / Wali Siswa Baru diundang hadir pada Sabtu, 15 Juli 2026 Pukul 08.00 WIB di Auditorium Utama untuk silaturahmi dan sosialisasi tata tertib.',
    downloadUrl: '#',
    fileName: 'Undangan_Orangtua_2026.pdf'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Upacara Bendera Peringatan Hari Kesaktian Pancasila',
    category: 'Kegiatan',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
    caption: 'Seluruh siswa dan staf pengajar mengenakan seragam kebanggaan dalam upacara khidmat di lapangan utama.',
    date: 'Oktober 2025'
  },
  {
    id: 'gal-2',
    title: 'Pameran Karya Projek Penguatan Profil Pelajar Pancasila (P5)',
    category: 'Seni & Seni Budaya',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?q=80&w=1200&auto=format&fit=crop',
    caption: 'Siswa menampilkan prototipe daur ulang sampah dan karya instalasi seni bertema kearifan lokal.',
    date: 'Desember 2025'
  },
  {
    id: 'gal-3',
    title: 'Praktikum Robotik & Pemrograman Microcontroller',
    category: 'Fasilitas',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop',
    caption: 'Pembelajaran interaktif di Laboratorium AI Center menggunakan komponen kit robotik terpadu.',
    date: 'Januari 2026'
  },
  {
    id: 'gal-4',
    title: 'Kemenangan Tim Basket Eagles di DBL Junior Jabodetabek',
    category: 'Prestasi',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop',
    caption: 'Selebrasi kegembiraan tim dan suporter setelah memenangkan laga final.',
    date: 'Maret 2026'
  },
  {
    id: 'gal-5',
    title: 'Kegiatan Kemah Bakti Pramuka Garuda di Bumi Perkemahan',
    category: 'Ekskul',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=1200&auto=format&fit=crop',
    caption: 'Pramuka Penggalang mengasah keterampilan pioneering dan api unggun keakraban.',
    date: 'Mei 2026'
  },
  {
    id: 'gal-6',
    title: 'Pentas Musik Ansambel & Paduan Suara Harmoni',
    category: 'Seni & Seni Budaya',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200&auto=format&fit=crop',
    caption: 'Pertunjukan musik tahunan menghadirkan kolaborasi instrumen tradisional dan barat.',
    date: 'Juni 2026'
  }
];

export const PPDB_JALUR: PPDBJalur[] = [
  {
    id: 'j-1',
    name: 'Jalur Zonasi & Kebijakan Wilayah',
    quota: '50% Kuota Total',
    description: 'Diperuntukkan bagi calon peserta didik yang berdomisili di dalam wilayah radius zona yang telah ditetapkan pemerintah daerah.',
    criteria: ['Kartu Keluarga berdomisili setempat min. 1 tahun', 'Usia maksimal 15 tahun pada 1 Juli 2026', 'Ijazah / SKL SD/MI sederajat'],
    color: '#729144'
  },
  {
    id: 'j-2',
    name: 'Jalur Prestasi (Akademik & Non-Akademik)',
    quota: '30% Kuota Total',
    description: 'Bagi siswa dengan capaian kejuaraan sains, olahraga, seni, hafiz Al-Qur’an, atau rerata nilai rapor SD/MI yang tinggi.',
    criteria: ['Rerata nilai rapor SD kelas IV-VI min. 85.0', 'Sertifikat/Piagam Kejuaraan min. Tingkat Kota/Kabupaten', 'Bebas Biaya Formulir Pendaftaran'],
    color: '#F9CF00'
  },
  {
    id: 'j-3',
    name: 'Jalur Afirmasi & Kemitraan',
    quota: '15% Kuota Total',
    description: 'Ditujukan bagi calon peserta didik dari keluarga ekonomi tidak mampu serta anak penyandang disabilitas ringan.',
    criteria: ['Kartu KIP / KKS / PKH resmi', 'Verifikasi faktual tim tempat tinggal', 'Dukungan Beasiswa Penuh Yayasan'],
    color: '#4F8CC9'
  },
  {
    id: 'j-4',
    name: 'Jalur Perpindahan Tugas Orang Tua (PTO)',
    quota: '5% Kuota Total',
    description: 'Bagi anak dari orang tua/wali yang mengalami perpindahan tugas dinas resmi dari instansi pemerintah/swasta.',
    criteria: ['Surat Penugasan Resmi dari Instansi/Perusahaan', 'Surat keterangan pindah domisili', 'Verifikasi dokumen mutasi'],
    color: '#8A8B86'
  }
];

export const PPDB_REQUIREMENTS: PPDBRequirement[] = [
  {
    id: 'req-1',
    title: 'Dokumen Identitas Diri',
    description: 'Fotokopi / Scan Akta Kelahiran, Kartu Keluarga (KK), dan KTP Orang Tua/Wali.',
    requiredFor: ['Semua Jalur']
  },
  {
    id: 'req-2',
    title: 'Surat Keterangan Lulus (SKL) / Ijazah',
    description: 'Ijazah SD/MI asli atau SKL resmi dengan NISN terverifikasi di Verval PD.',
    requiredFor: ['Semua Jalur']
  },
  {
    id: 'req-3',
    title: 'Rapor SD / MI',
    description: 'Fotokopi Rapor Kelas IV (Semester 1-2), Kelas V (Semester 1-2), dan Kelas VI (Semester 1) yang disahkan Kepala Sekolah.',
    requiredFor: ['Jalur Prestasi', 'Jalur Zonasi']
  },
  {
    id: 'req-4',
    title: 'Piagam / Sertifikat Kejuaraan',
    description: 'Sertifikat asli/legalisir kejuaraan minimal tingkat kota/kabupaten yang diperoleh 3 tahun terakhir.',
    requiredFor: ['Jalur Prestasi']
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Kapan pendaftaran PPDB SMP Pancasila dibuka?',
    answer: 'Pendaftaran PPDB Gelombang 1 (Jalur Inden & Early Bird) dibuka mulai 1 November 2026 hingga 28 Februari 2027. Gelombang 2 dibuka mulai 1 Maret hingga 30 Mei 2027 apabila kuota belum terpenuhi.',
    category: 'PPDB'
  },
  {
    id: 'faq-2',
    question: 'Apakah SMP Pancasila menyediakan beasiswa bagi siswa berprestasi?',
    answer: 'Ya, SMP Pancasila memiliki Program Beasiswa Garuda Pancasila berupa pembebasan Uang Pangkal hingga 100% dan beasiswa SPP bagi peraih medali olimpiade nasional/internasional serta Hafiz Qur’an minimal 3 Juz.',
    category: 'PPDB'
  },
  {
    id: 'faq-3',
    question: 'Kurikulum apa yang diterapkan di SMP Pancasila?',
    answer: 'SMP Pancasila mengimplementasikan Kurikulum Merdeka yang diperkaya dengan Penguatan Profil Pelajar Pancasila, pembelajaran berbasis STEAM (Science, Tech, Engineering, Art, Math), serta penguatan Bahasa Inggris & Coding.',
    category: 'Kurikulum'
  },
  {
    id: 'faq-4',
    question: 'Bagaimana fasilitas keamanan dan keselamatan di area sekolah?',
    answer: 'Kampus SMP Pancasila dilengkapi dengan CCTV 24 jam di seluruh area umum, sistem keamanan pintu kartu akses (RFID), petugas keamanan profesional, serta protokol keselamatan dan kesehatan yang ketat.',
    category: 'Fasilitas'
  },
  {
    id: 'faq-5',
    question: 'Apakah ada fasilitas jemputan dan kantin sekolah?',
    answer: 'Ya, tersedia armada jemputan sekolah ber-AC dengan rute mencakup area Jakarta Selatan dan Depok, serta Kantin Sehat Nontunai yang menyajikan makanan bernutrisi tinggi teruji higienis.',
    category: 'Fasilitas'
  }
];

export const CONTACT_INFO = {
  address: 'Jl. Pancasila No. 45, Kompleks Pendidikan, Cilandak, Jakarta Selatan, 12430',
  phone: '(021) 7890-1234',
  whatsapp: '0812-3456-7890',
  email: 'info@smppancasila.sch.id',
  ppdbEmail: 'ppdb@smppancasila.sch.id',
  officeHours: 'Senin - Jumat: 07.00 - 16.00 WIB | Sabtu: 08.00 - 12.00 WIB',
  socialMedia: {
    instagram: 'https://instagram.com/smppancasila_official',
    youtube: 'https://youtube.com/@smppancasila_tv',
    facebook: 'https://facebook.com/smppancasila',
    tiktok: 'https://tiktok.com/@smppancasila_stories'
  }
};
