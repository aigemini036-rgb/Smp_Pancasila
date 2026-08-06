export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: 'Akademik' | 'Prestasi' | 'Kegiatan' | 'Pengumuman' | 'Inovasi';
  date: string;
  author: string;
  readTime: string;
  image: string;
  featured?: boolean;
  tags: string[];
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  category: 'Penting' | 'PPDB' | 'Akademik' | 'Kegiatan';
  urgent?: boolean;
  content: string;
  downloadUrl?: string;
  fileName?: string;
}

export interface Facility {
  id: string;
  name: string;
  category: 'Akademik' | 'Teknologi' | 'Olahraga' | 'Seni' | 'Fasilitas Umum';
  description: string;
  image: string;
  gallery: string[];
  specs: string[];
  panoramaUrl?: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: 'Akademik' | 'Seni' | 'Olahraga' | 'Sains & Robotik';
  level: 'Internasional' | 'Nasional' | 'Provinsi' | 'Kota/Kabupaten';
  year: string;
  winner: string;
  description: string;
  image: string;
  badge: string;
}

export interface Extracurricular {
  id: string;
  name: string;
  category: 'Wajib' | 'Olahraga' | 'Seni & Budaya' | 'Sains & Teknologi' | 'Bahasa' | 'Bela Negara';
  mentor: string;
  schedule: string;
  description: string;
  highlights: string[];
  image: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Kegiatan' | 'Fasilitas' | 'Prestasi' | 'Seni & Seni Budaya' | 'Ekskul';
  type: 'image' | 'video';
  url: string;
  caption: string;
  date: string;
}

export interface PancasilaValue {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Umum' | 'PPDB' | 'Kurikulum' | 'Fasilitas';
}

export interface PPDBRequirement {
  id: string;
  title: string;
  description: string;
  requiredFor: string[];
}

export interface PPDBJalur {
  id: string;
  name: string;
  quota: string;
  description: string;
  criteria: string[];
  color: string;
}

export interface SearchResultItem {
  id: string;
  title: string;
  type: 'News' | 'Announcement' | 'Facility' | 'Achievement' | 'Ekskul';
  description: string;
  urlAction: () => void;
}
