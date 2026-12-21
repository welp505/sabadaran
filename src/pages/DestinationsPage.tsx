import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutGrid, Map as MapIcon, MapPin, Search } from 'lucide-react';
import { PangandaranMap } from '../components/PangandaranMap';
import { SmartImage } from '../components/SmartImage';
import { useAppData } from '../context/DataContext';
import { formatRupiah } from '../lib/saw';
import type { DestinationCategory } from '../types';

const CATEGORIES: ('Semua' | DestinationCategory)[] = [
  'Semua',
  'Sungai, Body Rafting & Ngarai',
  'Hutan, Gua & Wisata Edukasi',
  'Pantai & Kawasan Pesisir',
];

export function DestinationsPage() {
  const navigate = useNavigate();
  const { destinations } = useAppData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'Semua' | DestinationCategory>('Semua');
  const [onlyNonBeach, setOnlyNonBeach] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'cheapest' | 'culture' | 'umkm'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return destinations
      .filter((d) => (onlyNonBeach ? d.is_non_beach : true))
      .filter((d) => (category === 'Semua' ? true : d.category === category))
      .filter(
        (d) =>
          !q ||
          d.name.toLowerCase().includes(q) ||
          d.district.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q)
      )
      .sort((a, b) => {
        if (sortBy === 'cheapest') return a.estimated_cost - b.estimated_cost;
        if (sortBy === 'culture') return b.score_culture - a.score_culture;
        if (sortBy === 'umkm') return b.score_umkm - a.score_umkm;
        return b.interest_count - a.interest_count;
      });
  }, [destinations, search, category, onlyNonBeach, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-xl">
          <h1 className="text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
            Destinasi Pangandaran
          </h1>
          <p className="mt-2 text-sm text-[#666666]">
            {destinations.length} destinasi lengkap mulai dari kawasan pesisir, hutan cagar alam &amp;
            wisata edukasi, hingga sungai body rafting.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-[#E2E0DA] bg-[#F8F7F4] p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'grid'
                  ? 'bg-white text-[#1A1A1A] shadow-sm'
                  : 'text-[#666666] hover:text-[#1A1A1A]'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Daftar
            </button>
            <button
              type="button"
              onClick={() => setViewMode('map')}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                viewMode === 'map'
                  ? 'bg-white text-[#1A1A1A] shadow-sm'
                  : 'text-[#666666] hover:text-[#1A1A1A]'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" />
              Peta Lokasi
            </button>
          </div>

          <Link
            to="/rekomendasi"
            className="rounded-lg border border-[#0D5C4B] px-4 py-2 text-xs font-semibold text-[#0D5C4B] transition hover:bg-[#0D5C4B] hover:text-white sm:text-sm"
          >
            Pakai Rekomendasi SAW
          </Link>
        </div>
      </div>

      {/* Clean Search & Filter Bar */}
      <div className="mt-7 flex flex-col gap-3 rounded-xl border border-[#E8E6E1] bg-[#F8F7F4] p-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888888]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari destinasi atau kecamatan..."
            className="w-full rounded-lg border border-[#E2E0DA] bg-white py-2 pl-9 pr-3 text-sm focus:border-[#0D5C4B] focus:outline-none"
          />
        </div>

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value as 'popular' | 'cheapest' | 'culture' | 'umkm')
          }
          className="rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none"
        >
          <option value="popular">Urutkan: Terpopuler</option>
          <option value="cheapest">Urutkan: Biaya Termurah</option>
          <option value="culture">Urutkan: Budaya Tertinggi</option>
          <option value="umkm">Urutkan: UMKM Terlengkap</option>
        </select>

        <label className="flex cursor-pointer items-center gap-2 whitespace-nowrap px-1 text-xs font-semibold text-[#333333]">
          <input
            type="checkbox"
            checked={onlyNonBeach}
            onChange={(e) => setOnlyNonBeach(e.target.checked)}
            className="h-4 w-4 accent-[#0D5C4B]"
          />
          Hanya non-pantai
        </label>
      </div>

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              category === cat
                ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                : 'border-[#E5E3DD] bg-white text-[#555555] hover:border-[#BDBBB4]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-[#DCDAD4] p-12 text-center">
          <p className="text-sm font-semibold text-[#1A1A1A]">
            Tidak ada destinasi yang sesuai dengan pencarianmu.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('Semua');
              setOnlyNonBeach(false);
            }}
            className="mt-2 text-sm font-semibold text-[#0D5C4B] underline"
          >
            Reset filter
          </button>
        </div>
      ) : viewMode === 'map' ? (
        <div className="mt-6">
          <PangandaranMap
            destinations={filtered}
            heightClass="h-[500px]"
            onSelectDestination={(slug) => navigate(`/destinasi/${slug}`)}
          />
        </div>
      ) : (
        <div className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((dest) => (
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
                <h2 className="text-base font-bold text-[#1A1A1A] group-hover:text-[#0D5C4B]">
                  {dest.name}
                </h2>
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
      )}
    </div>
  );
}
