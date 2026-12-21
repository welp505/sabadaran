# SabaDaran — Jelajah Alam, Budaya, & Rasa Pangandaran

**SabaDaran** adalah aplikasi web pendamping pariwisata Kabupaten Pangandaran (Proyek PKL RPL) yang dibangun dengan **Vite + React + TypeScript + Tailwind CSS**, **Supabase**, dan siap di-hosting gratis ke **GitHub Pages**.

## Fitur Utama
1. **Rekomendasi Wisata Berbasis SAW (Simple Additive Weighting)**
   - 5 kriteria: `C1` Estimasi Biaya (*Cost*), `C2` Nilai Budaya & Non-Pantai (*Benefit*), `C3` Fasilitas (*Benefit*), `C4` Aksesibilitas Jalan (*Benefit*), dan `C5` Ekosistem UMKM (*Benefit*).
   - Dilengkapi preset liburan, slider bobot dinamis, filter non-pantai/budget, dan **Panel Transparansi Matriks Perhitungan SAW** untuk presentasi/sidang.
2. **Etalase Kebudayaan & Agenda Lokal**
   - Memperkenalkan kekayaan budaya Pangandaran (*Ronggeng Gunung*, *Badud*, *Hajat Laut*, *Workshop Batik Dahon*) yang terhubung ke destinasi.
3. **Direktori UMKM & Kuliner Terintegrasi Destinasi**
   - Menghubungkan wisatawan langsung ke UMKM lokal (*Pindang Gunung*, *Jus Honje*, *Batik Dahon*, *Terasi Rebon*, *Homestay Desa Wisata*) via WhatsApp & Google Maps.
4. **Aspirasi & Laporan Infrastruktur + Dashboard Admin Prioritas**
   - Wisatawan dapat mengirim laporan kendala infrastruktur beserta foto dan memantau status menggunakan kode tiket (`SBD-YYYY-XXX`).
   - Admin melihat grafik prioritas destinasi (indeks minat vs jumlah keluhan), memperbarui status/catatan, mengelola data Destinasi/Budaya/UMKM, dan **Export CSV** untuk masukan ke pemerintah.

---

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Tanpa file `.env`, SabaDaran otomatis berjalan dalam **Mode Demo Lokal** menggunakan data nyata Pangandaran (disimpan di `localStorage`).
- Akun Demo Admin: `admin@sabadaran.id` / `sabadaran2026`

---

## Menghubungkan ke Supabase (Database Live)

1. Buat project gratis di [supabase.com](https://supabase.com).
2. Buka menu **SQL Editor → New Query**, jalankan isi file `supabase/schema.sql`.
3. Buat query baru lagi, jalankan isi file `supabase/seed.sql` untuk mengisi data awal Pangandaran.
4. Buka **Authentication → Users → Add User** untuk membuat akun Admin.
5. Salin `.env.example` menjadi `.env`, lalu isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dari **Project Settings → API**.

---

## Hosting Gratis ke GitHub Pages

Repository ini sudah dilengkapi workflow `.github/workflows/deploy.yml` dan konfigurasi `HashRouter` + `base: './'`.

1. Push project ini ke repository GitHub (branch `main`).
2. Di GitHub repository, buka **Settings → Secrets and variables → Actions → New repository secret**, tambahkan:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. Buka **Settings → Pages → Build and deployment → Source**, pilih **GitHub Actions**.
4. Setiap push ke `main`, GitHub Actions otomatis menjalankan `npm run build` dan menerbitkan web ke `https://<username>.github.io/<nama-repo>/`.


demo akun :
admin@sabadaran.id
sabadaran2026
