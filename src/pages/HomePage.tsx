import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, MapPin, Search } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { useAppData } from '../context/DataContext';
import { formatRupiah, SAW_PRESETS } from '../lib/saw';
import type { DestinationCategory } from '../types';

const QUICK_CATEGORIES: ('Non-Pantai' | 'Semua' | DestinationCategory)[] = [
  'Non-Pantai',
  'Sungai, Body Rafting & Ngarai',
  'Hutan, Gua & Wisata Edukasi',
  'Pantai & Kawasan Pesisir',
  'Semua',
];

export function HomePage() {
  const navigate = useNavigate();
  const { destinations, culturalItems, umkmItems, reports } = useAppData();

  const [quickPreset, setQuickPreset] = useState(SAW_PRESETS[0].id);
  const [quickBudget, setQuickBudget] = useState('250000');
  const [activeCategory, setActiveCategory] = useState<
    'Non-Pantai' | 'Semua' | DestinationCategory
  >('Non-Pantai');

  const visibleDestinations = useMemo(() => {
    return destinations
      .filter((d) => {
        if (activeCategory === 'Non-Pantai') return d.is_non_beach;
        if (activeCategory === 'Semua') return true;
        return d.category === activeCategory;
      })
      .slice(0, 6);
  }, [destinations, activeCategory]);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/rekomendasi?preset=${quickPreset}&budget=${quickBudget}`);
  };

  const featuredCulture = culturalItems[0];
  const secondaryCulture = culturalItems.slice(1, 4);

  return (
    <div>
      {/* Full-bleed Photo Hero + Quick Finder Bar */}
      <section className="mx-auto max-w-6xl px-4 pt-6 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="relative overflow-hidden rounded-2xl bg-[#1A2421]"
        >
          <SmartImage
            src="./images/hero-cukang-taneuh.jpg"
            alt="Cukang Taneuh (Green Canyon) Pangandaran"
            className="h-[440px] w-full object-cover sm:h-[480px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/15" />

          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:p-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                Kabupaten Pangandaran, Jawa Barat
              </p>
              <h1 className="mt-2 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
                Jelajahi Pangandaran di luar pantainya.
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
                Temukan sungai karst, hutan cagar alam, wisata edukasi, budaya tradisional, dan UMKM
                warga lokal yang sesuai dengan gaya liburanmu.
              </p>
            </div>

            {/* Intuitive Quick-Finder Bar */}
            <form
              onSubmit={handleQuickSearch}
              className="mt-6 grid gap-2 rounded-xl bg-white p-2 shadow-xl sm:grid-cols-12 sm:items-center"
            >
              <div className="px-3 py-1.5 sm:col-span-5 sm:border-r sm:border-[#EAE8E3]">
                <label
                  htmlFor="quick-preset"
                  className="block text-[11px] font-semibold uppercase tracking-wide text-[#777777]"
                >
                  Gaya Liburan
                </label>
                <select
                  id="quick-preset"
                  value={quickPreset}
                  onChange={(e) => setQuickPreset(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#1A1A1A] focus:outline-none"
                >
                  {SAW_PRESETS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="px-3 py-1.5 sm:col-span-4">
                <label
                  htmlFor="quick-budget"
                  className="block text-[11px] font-semibold uppercase tracking-wide text-[#777777]"
                >
                  Estimasi Budget / Orang
                </label>
                <select
                  id="quick-budget"
                  value={quickBudget}
                  onChange={(e) => setQuickBudget(e.target.value)}
                  className="mt-0.5 w-full bg-transparent text-sm font-semibold text-[#1A1A1A] focus:outline-none"
                >
                  <option value="250000">Semua Budget</option>
                  <option value="50000">Maksimal Rp50.000</option>
                  <option value="100000">Maksimal Rp100.000</option>
                  <option value="150000">Maksimal Rp150.000</option>
                </select>
              </div>

              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#0D5C4B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0A493B]"
                >
                  <Search className="h-4 w-4" />
                  Cari Wisata
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </section>

      {/* Instant Interactive Destination Explorer */}
      <section className="mx-auto max-w-6xl px-4 pt-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#1A1A1A]">Pilihan Destinasi</h2>
            <p className="mt-1 text-sm text-[#666666]">
              Dari sungai &amp; body rafting, hutan cagar alam, hingga kawasan pesisir Pangandaran.
            </p>
          </div>
          <Link
            to="/destinasi"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D5C4B] hover:underline"
          >
            Lihat semua ({destinations.length}) &amp; Peta
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Category Strip */}
        <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-2">
          {QUICK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                activeCategory === cat
                  ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                  : 'border-[#E5E3DD] bg-white text-[#444444] hover:border-[#BDBBB4] hover:text-[#1A1A1A]'
              }`}
            >
              {cat === 'Non-Pantai' ? 'Non-Pantai Populer' : cat}
            </button>
          ))}
        </div>

        {/* Clean Photo-First Grid */}
        <div className="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {visibleDestinations.map((dest) => (
            <Link key={dest.id} to={`/destinasi/${dest.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#F3F2EE]">
                <SmartImage
                  src={dest.image_url}
                  alt={dest.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1A1A1A] shadow-sm">
                  {dest.category}
                </span>
              </div>

              <div className="mt-3">
                <h3 className="text-base font-bold text-[#1A1A1A] group-hover:text-[#0D5C4B]">
                  {dest.name}
                </h3>
                <p className="mt-0.5 flex items-center gap-1 text-xs text-[#666666]">
                  <MapPin className="h-3.5 w-3.5 text-[#888888]" />
                  {dest.district}
                </p>
                <p className="mt-1.5 line-clamp-2 text-sm text-[#555555]">{dest.tagline}</p>
                <p className="mt-2 text-sm font-semibold text-[#1A1A1A]">
                  {formatRupiah(dest.estimated_cost)}{' '}
                  <span className="font-normal text-[#777777]">/ orang</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial Culture Section */}
      <section className="mt-16 border-y border-[#EBEAE6] bg-[#F8F7F4] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-[#1A1A1A]">Budaya &amp; Tradisi Lokal</h2>
              <p className="mt-1 text-sm text-[#666666]">
                Seni pertunjukan khas, akulturasi budaya Sunda–Jawa, hingga ritual adat &amp;
                festival tahunan.
              </p>
            </div>
            <Link
              to="/budaya"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D5C4B] hover:underline"
            >
              Semua ragam budaya ({culturalItems.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-7 grid gap-6 lg:grid-cols-12">
            {featuredCulture && (
              <Link
                to="/budaya"
                className="group relative overflow-hidden rounded-2xl bg-[#1A1A1A] lg:col-span-6"
              >
                <SmartImage
                  src={featuredCulture.image_url}
                  alt={featuredCulture.title}
                  className="h-80 w-full object-cover transition duration-500 group-hover:scale-[1.03] lg:h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/80">
                    {featuredCulture.type} · {featuredCulture.event_month}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold">{featuredCulture.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-white/85">
                    {featuredCulture.description}
                  </p>
                </div>
              </Link>
            )}

            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              {secondaryCulture.map((item) => (
                <Link
                  key={item.id}
                  to="/budaya"
                  className="group flex gap-4 rounded-xl border border-[#E8E6E1] bg-white p-3.5 transition hover:border-[#CFCBC2]"
                >
                  <SmartImage
                    src={item.image_url}
                    alt={item.title}
                    className="h-24 w-28 shrink-0 rounded-lg object-cover"
                  />
                  <div className="flex flex-col justify-center">
                    <span className="text-xs font-semibold text-[#0D5C4B]">
                      {item.type} · {item.event_month}
                    </span>
                    <h3 className="mt-0.5 text-base font-bold text-[#1A1A1A] group-hover:text-[#0D5C4B]">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#666666]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* UMKM & Rasa Lokal */}
      <section className="mx-auto max-w-6xl px-4 pt-14 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#1A1A1A]">Kuliner &amp; UMKM Warga</h2>
            <p className="mt-1 text-sm text-[#666666]">
              Belanja langsung dari pelaku usaha lokal di sekitar destinasi wisata.
            </p>
          </div>
          <Link
            to="/umkm"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D5C4B] hover:underline"
          >
            Buka direktori UMKM
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {umkmItems.slice(0, 4).map((item) => (
            <Link
              key={item.id}
              to="/umkm"
              className="group flex flex-col overflow-hidden rounded-xl border border-[#EBEAE6] bg-white transition hover:border-[#CFCBC2]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F3F2EE]">
                <SmartImage
                  src={item.image_url}
                  alt={item.name}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-4">
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[#777777]">
                  {item.category}
                </span>
                <h3 className="mt-1 text-sm font-bold text-[#1A1A1A] group-hover:text-[#0D5C4B]">
                  {item.name}
                </h3>
                <p className="mt-1 line-clamp-2 flex-1 text-xs text-[#666666]">
                  {item.featured_product}
                </p>
                <p className="mt-3 text-xs font-semibold text-[#1A1A1A]">{item.price_range}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Understated Infrastructure Feedback Callout */}
      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#E6E4DE] bg-[#F8F7F4] p-7 sm:p-10 md:flex-row md:items-center">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#0D5C4B]">
              Masukan Infrastruktur · {reports.length} laporan tercatat
            </span>
            <h2 className="mt-1.5 text-2xl font-bold text-[#1A1A1A]">
              Menemukan jalan rusak atau fasilitas wisata yang kurang memadai?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#555555]">
              Kirim laporan kondisi lapangan beserta foto. Setiap masukan direkap berdasarkan
              lokasi agar menjadi bahan evaluasi prioritas bagi pemerintah daerah.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/lapor"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1A1A1A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#333333]"
            >
              Tulis Laporan
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
