-- ============================================================================
-- SabaDaran — Schema Database Supabase (PostgreSQL + RLS + Storage)
-- Jalankan file ini di Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Tabel Destinasi Wisata (termasuk nilai kriteria SAW C1-C5)
create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  tagline text not null default '',
  category text not null check (
    category in (
      'Pantai & Kawasan Pesisir',
      'Hutan, Gua & Wisata Edukasi',
      'Sungai, Body Rafting & Ngarai'
    )
  ),
  is_non_beach boolean not null default true,
  district text not null,
  latitude double precision not null default -7.68,
  longitude double precision not null default 108.65,
  -- Kriteria SAW:
  -- C1 (Cost): Estimasi biaya kunjungan / paket dasar dalam Rupiah
  estimated_cost integer not null check (estimated_cost > 0),
  price_detail text not null default '',
  -- C2 (Benefit): Nilai budaya & keunikan non-pantai (1.0 - 5.0)
  score_culture numeric(3, 1) not null check (score_culture >= 1 and score_culture <= 5),
  -- C3 (Benefit): Kelengkapan fasilitas wisata (1.0 - 5.0)
  score_facility numeric(3, 1) not null check (score_facility >= 1 and score_facility <= 5),
  -- C4 (Benefit): Kemudahan akses jalan & transportasi (1.0 - 5.0)
  score_access numeric(3, 1) not null check (score_access >= 1 and score_access <= 5),
  -- C5 (Benefit): Potensi kuliner & UMKM warga sekitar (1.0 - 5.0)
  score_umkm numeric(3, 1) not null check (score_umkm >= 1 and score_umkm <= 5),
  open_hours text not null default '07.00 - 17.00 WIB',
  highlights text[] not null default '{}',
  facilities text[] not null default '{}',
  description text not null,
  image_url text not null default '',
  maps_url text not null default '',
  interest_count integer not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Tabel Kebudayaan & Agenda Event Lokal
create table if not exists public.cultural_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null check (
    type in (
      'Seni Tari & Pertunjukan Khas',
      'Akulturasi Budaya Sunda & Jawa',
      'Ritual Adat & Festival Tahunan'
    )
  ),
  schedule_info text not null,
  event_month text not null default 'Sepanjang Tahun',
  location text not null,
  origin_story text not null default '',
  description text not null,
  image_url text not null default '',
  destination_id uuid references public.destinations(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 3. Tabel Direktori UMKM & Kuliner Lokal
create table if not exists public.umkm_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (
    category in ('Kuliner Khas', 'Minuman Tradisional', 'Kriya & Batik', 'Oleh-Oleh', 'Pemandu & Homestay')
  ),
  price_range text not null,
  featured_product text not null default '',
  description text not null,
  whatsapp_number text not null default '',
  address text not null,
  maps_url text not null default '',
  image_url text not null default '',
  destination_id uuid references public.destinations(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 4. Tabel Laporan & Aspirasi Infrastruktur Wisata
create table if not exists public.infrastructure_reports (
  id uuid primary key default gen_random_uuid(),
  ticket_code text not null unique,
  destination_id uuid not null references public.destinations(id) on delete cascade,
  reporter_name text not null,
  reporter_contact text not null default '',
  issue_category text not null check (
    issue_category in (
      'Akses Jalan',
      'Area Parkir',
      'Toilet & Sanitasi',
      'Rambu & Penerangan',
      'Jaringan & Fasilitas Umum',
      'Keamanan & Kebersihan'
    )
  ),
  severity text not null default 'Sedang' check (severity in ('Rendah', 'Sedang', 'Tinggi')),
  description text not null,
  photo_url text not null default '',
  status text not null default 'Baru' check (
    status in ('Baru', 'Ditinjau', 'Diteruskan ke Instansi', 'Selesai')
  ),
  admin_note text not null default '',
  created_at timestamptz not null default now()
);

-- Index untuk performa query
create index if not exists idx_destinations_category on public.destinations(category);
create index if not exists idx_cultural_destination on public.cultural_items(destination_id);
create index if not exists idx_umkm_destination on public.umkm_items(destination_id);
create index if not exists idx_reports_destination on public.infrastructure_reports(destination_id);
create index if not exists idx_reports_status on public.infrastructure_reports(status);

-- ============================================================================
-- Row Level Security (RLS)
-- ============================================================================
alter table public.destinations enable row level security;
alter table public.cultural_items enable row level security;
alter table public.umkm_items enable row level security;
alter table public.infrastructure_reports enable row level security;

-- Public boleh membaca katalog destinasi, budaya, UMKM, dan rekap laporan
create policy "Public read destinations"
  on public.destinations for select using (true);

create policy "Public read cultural_items"
  on public.cultural_items for select using (true);

create policy "Public read umkm_items"
  on public.umkm_items for select using (true);

create policy "Public read infrastructure_reports"
  on public.infrastructure_reports for select using (true);

-- Wisatawan (anon/public) boleh mengirim laporan infrastruktur baru
create policy "Public insert infrastructure_reports"
  on public.infrastructure_reports for insert
  with check (status = 'Baru');

-- Hanya Admin terautentikasi (Supabase Auth) yang boleh mengelola data penuh
create policy "Admin write destinations"
  on public.destinations for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin write cultural_items"
  on public.cultural_items for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin write umkm_items"
  on public.umkm_items for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin update delete infrastructure_reports"
  on public.infrastructure_reports for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

create policy "Admin delete infrastructure_reports"
  on public.infrastructure_reports for delete
  using (auth.role() = 'authenticated');

-- ============================================================================
-- Supabase Storage Bucket untuk Foto Bukti Laporan Infrastruktur
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('report-photos', 'report-photos', true)
on conflict (id) do nothing;

create policy "Public read report photos"
  on storage.objects for select
  using (bucket_id = 'report-photos');

create policy "Public upload report photos"
  on storage.objects for insert
  with check (bucket_id = 'report-photos');
