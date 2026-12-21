import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { useAppData } from '../context/DataContext';
import type { CulturalType } from '../types';

const CULTURE_TYPES: ('Semua' | CulturalType)[] = [
  'Semua',
  'Seni Tari & Pertunjukan Khas',
  'Akulturasi Budaya Sunda & Jawa',
  'Ritual Adat & Festival Tahunan',
];

export function CulturePage() {
  const { culturalItems, destinations } = useAppData();
  const [selectedType, setSelectedType] = useState<'Semua' | CulturalType>('Semua');

  const filtered = useMemo(() => {
    return culturalItems.filter((item) =>
      selectedType === 'Semua' ? true : item.type === selectedType
    );
  }, [culturalItems, selectedType]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
          Budaya &amp; Keragaman Tradisi Pangandaran
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#666666] sm:text-base">
          Mulai dari seni tari &amp; pertunjukan ikonik, akulturasi budaya Sunda–Jawa, hingga
          ritual adat dan festival tahunan masyarakat Pangandaran.
        </p>
      </div>

      <div className="no-scrollbar mt-6 flex gap-2 overflow-x-auto pb-1">
        {CULTURE_TYPES.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setSelectedType(type)}
            className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
              selectedType === type
                ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                : 'border-[#E5E3DD] bg-white text-[#555555] hover:border-[#BDBBB4]'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-[#DCDAD4] p-12 text-center">
          <p className="text-sm font-semibold text-[#1A1A1A]">
            Belum ada agenda budaya untuk kategori ini.
          </p>
          <button
            type="button"
            onClick={() => setSelectedType('Semua')}
            className="mt-2 text-sm font-semibold text-[#0D5C4B] underline"
          >
            Tampilkan semua budaya
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => {
            const linkedDest = destinations.find((d) => d.id === item.destination_id);
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-[#E8E6E1] bg-white"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F3F2EE]">
                  <SmartImage
                    src={item.image_url}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#1A1A1A] shadow-sm">
                    {item.event_month}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-wide text-[#0D5C4B]">
                    {item.type}
                  </span>
                  <h2 className="mt-1 text-lg font-bold text-[#1A1A1A]">{item.title}</h2>
                  <div className="mt-2 space-y-1 text-xs text-[#666666]">
                    <p className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-[#888888]" />
                      {item.schedule_info}
                    </p>
                    <p className="flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-[#888888]" />
                      {item.location}
                    </p>
                  </div>

                  {item.origin_story && (
                    <p className="mt-3 border-l-2 border-[#0D5C4B] pl-3 text-xs leading-relaxed text-[#555555]">
                      {item.origin_story}
                    </p>
                  )}

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-[#444444]">
                    {item.description}
                  </p>

                  {linkedDest && (
                    <div className="mt-4 flex items-center justify-between border-t border-[#F0EFEA] pt-3 text-xs">
                      <span className="text-[#777777]">Kawasan terkait</span>
                      <Link
                        to={`/destinasi/${linkedDest.slug}`}
                        className="font-semibold text-[#0D5C4B] hover:underline"
                      >
                        {linkedDest.name} →
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
