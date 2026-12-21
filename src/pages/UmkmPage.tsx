import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, MessageCircle, Search } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { useAppData } from '../context/DataContext';
import type { UmkmCategory } from '../types';

const UMKM_CATEGORIES: ('Semua' | UmkmCategory)[] = [
  'Semua',
  'Kuliner Khas',
  'Minuman Tradisional',
  'Kriya & Batik',
  'Oleh-Oleh',
  'Pemandu & Homestay',
];

export function UmkmPage() {
  const { umkmItems, destinations } = useAppData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'Semua' | UmkmCategory>('Semua');
  const [destinationFilter, setDestinationFilter] = useState<string>('Semua');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return umkmItems
      .filter((u) => (category === 'Semua' ? true : u.category === category))
      .filter((u) =>
        destinationFilter === 'Semua' ? true : u.destination_id === destinationFilter
      )
      .filter(
        (u) =>
          !q ||
          u.name.toLowerCase().includes(q) ||
          u.featured_product.toLowerCase().includes(q) ||
          u.description.toLowerCase().includes(q)
      );
  }, [umkmItems, search, category, destinationFilter]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
          UMKM &amp; Kuliner Lokal
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#666666] sm:text-base">
          Temukan kuliner khas, oleh-oleh, batik ecoprint, dan pemandu wisata milik warga sekitar
          destinasi Pangandaran.
        </p>
      </div>

      {/* Filters */}
      <div className="mt-7 flex flex-col gap-3 rounded-xl border border-[#E8E6E1] bg-[#F8F7F4] p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888888]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari Pindang Gunung, Jus Honje, Batik Dahon..."
            className="w-full rounded-lg border border-[#E2E0DA] bg-white py-2 pl-9 pr-3 text-sm focus:border-[#0D5C4B] focus:outline-none"
          />
        </div>
        <select
          value={destinationFilter}
          onChange={(e) => setDestinationFilter(e.target.value)}
          className="rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none sm:w-64"
        >
          <option value="Semua">Semua Kawasan Destinasi</option>
          {destinations.map((d) => (
            <option key={d.id} value={d.id}>
              Dekat {d.name}
            </option>
          ))}
        </select>
      </div>

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
        {UMKM_CATEGORIES.map((cat) => (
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
            Belum ada UMKM yang cocok dengan filter ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategory('Semua');
              setDestinationFilter('Semua');
            }}
            className="mt-2 text-sm font-semibold text-[#0D5C4B] underline"
          >
            Reset filter
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const linkedDest = destinations.find((d) => d.id === item.destination_id);
            return (
              <div
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E8E6E1] bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#F3F2EE]">
                  <SmartImage
                    src={item.image_url}
                    alt={item.name}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1A1A1A] shadow-sm">
                    {item.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-base font-bold text-[#1A1A1A]">{item.name}</h2>
                  </div>
                  <p className="mt-1 text-xs font-semibold text-[#0D5C4B]">{item.price_range}</p>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#555555]">
                    {item.description}
                  </p>

                  <div className="mt-4 space-y-1.5 border-t border-[#F0EFEA] pt-3 text-xs text-[#666666]">
                    <p className="flex items-start gap-1.5">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#888888]" />
                      {item.address}
                    </p>
                    {linkedDest && (
                      <p>
                        Dekat:{' '}
                        <Link
                          to={`/destinasi/${linkedDest.slug}`}
                          className="font-semibold text-[#0D5C4B] hover:underline"
                        >
                          {linkedDest.name}
                        </Link>
                      </p>
                    )}
                  </div>

                  <div className="mt-4 flex gap-2">
                    {item.whatsapp_number && (
                      <a
                        href={`https://wa.me/${item.whatsapp_number}?text=${encodeURIComponent(
                          `Halo ${item.name}, saya melihat info UMKM Anda di SabaDaran.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0D5C4B] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#0A493B]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Hubungi WhatsApp
                      </a>
                    )}
                    {item.maps_url && (
                      <a
                        href={item.maps_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#E2E0DA] px-3 py-2 text-xs font-semibold text-[#333333] hover:bg-[#F5F5F2]"
                      >
                        Maps
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
