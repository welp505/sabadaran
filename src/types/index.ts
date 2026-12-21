export type DestinationCategory =
  | 'Pantai & Kawasan Pesisir'
  | 'Hutan, Gua & Wisata Edukasi'
  | 'Sungai, Body Rafting & Ngarai';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: DestinationCategory;
  is_non_beach: boolean;
  district: string;
  /** Koordinat lokasi untuk peta interaktif Leaflet */
  latitude: number;
  longitude: number;
  /** C1 (Cost) - estimasi biaya tiket / paket dasar dalam Rupiah */
  estimated_cost: number;
  /** Ringkasan detail harga dari referensi wisata */
  price_detail: string;
  /** C2 (Benefit) - nilai budaya & keunikan non-pantai (1 - 5) */
  score_culture: number;
  /** C3 (Benefit) - kelengkapan fasilitas (1 - 5) */
  score_facility: number;
  /** C4 (Benefit) - kemudahan akses jalan (1 - 5) */
  score_access: number;
  /** C5 (Benefit) - potensi kuliner & UMKM sekitar (1 - 5) */
  score_umkm: number;
  open_hours: string;
  highlights: string[];
  facilities: string[];
  description: string;
  image_url: string;
  maps_url: string;
  interest_count: number;
  created_at?: string;
}

export type CulturalType =
  | 'Seni Tari & Pertunjukan Khas'
  | 'Akulturasi Budaya Sunda & Jawa'
  | 'Ritual Adat & Festival Tahunan';

export interface CulturalItem {
  id: string;
  title: string;
  type: CulturalType;
  schedule_info: string;
  event_month: string;
  location: string;
  origin_story: string;
  description: string;
  image_url: string;
  destination_id: string | null;
  created_at?: string;
}

export type UmkmCategory =
  | 'Kuliner Khas'
  | 'Minuman Tradisional'
  | 'Kriya & Batik'
  | 'Oleh-Oleh'
  | 'Pemandu & Homestay';

export interface UmkmItem {
  id: string;
  name: string;
  category: UmkmCategory;
  price_range: string;
  featured_product: string;
  description: string;
  whatsapp_number: string;
  address: string;
  maps_url: string;
  image_url: string;
  destination_id: string | null;
  created_at?: string;
}

export type IssueCategory =
  | 'Akses Jalan'
  | 'Area Parkir'
  | 'Toilet & Sanitasi'
  | 'Rambu & Penerangan'
  | 'Jaringan & Fasilitas Umum'
  | 'Keamanan & Kebersihan';

export type ReportSeverity = 'Rendah' | 'Sedang' | 'Tinggi';

export type ReportStatus =
  | 'Baru'
  | 'Ditinjau'
  | 'Diteruskan ke Instansi'
  | 'Selesai';

export interface InfrastructureReport {
  id: string;
  ticket_code: string;
  destination_id: string;
  reporter_name: string;
  reporter_contact: string;
  issue_category: IssueCategory;
  severity: ReportSeverity;
  description: string;
  photo_url: string;
  status: ReportStatus;
  admin_note: string;
  created_at: string;
}

export interface SawWeights {
  cost: number;
  culture: number;
  facility: number;
  access: number;
  umkm: number;
}

export interface SawResultItem {
  rank: number;
  destination: Destination;
  normalized: {
    c1_cost: number;
    c2_culture: number;
    c3_facility: number;
    c4_access: number;
    c5_umkm: number;
  };
  weighted: {
    c1_cost: number;
    c2_culture: number;
    c3_facility: number;
    c4_access: number;
    c5_umkm: number;
  };
  finalScore: number;
  percentage: number;
  matchReasons: string[];
}

export interface SawCalculationSummary {
  normalizedWeights: SawWeights;
  extremes: {
    minCost: number;
    maxCulture: number;
    maxFacility: number;
    maxAccess: number;
    maxUmkm: number;
  };
  results: SawResultItem[];
}
