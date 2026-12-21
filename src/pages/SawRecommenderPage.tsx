import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import {
  ArrowRight,
  Calculator,
  ChevronDown,
  ChevronUp,
  MapPin,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { SawMatrixTable } from '../components/SawMatrixTable';
import { SmartImage } from '../components/SmartImage';
import { useAppData } from '../context/DataContext';
import {
  calculateSaw,
  formatRupiah,
  SAW_CRITERIA_META,
  SAW_PRESETS,
} from '../lib/saw';
import type { SawWeights } from '../types';

const BUDGET_OPTIONS = [
  { label: 'Semua Budget', value: 250000 },
  { label: '≤ Rp25rb', value: 25000 },
  { label: '≤ Rp75rb', value: 75000 },
  { label: '≤ Rp120rb', value: 120000 },
];

export function SawRecommenderPage() {
  const [searchParams] = useSearchParams();
  const { destinations } = useAppData();

  const paramPreset = searchParams.get('preset');
  const initialPreset =
    SAW_PRESETS.find((p) => p.id === paramPreset) || SAW_PRESETS[0];
  const initialBudget = Number(searchParams.get('budget')) || 250000;

  const [activePreset, setActivePreset] = useState<string>(initialPreset.id);
  const [weights, setWeights] = useState<SawWeights>(initialPreset.weights);
  const [onlyNonBeach, setOnlyNonBeach] = useState<boolean>(initialPreset.onlyNonBeach);
  const [maxBudget, setMaxBudget] = useState<number>(initialBudget);
  const [showSliders, setShowSliders] = useState<boolean>(false);
  const [showMatrix, setShowMatrix] = useState<boolean>(false);

  const candidateDestinations = useMemo(() => {
    return destinations
      .filter((d) => (onlyNonBeach ? d.is_non_beach : true))
      .filter((d) => d.estimated_cost <= maxBudget);
  }, [destinations, onlyNonBeach, maxBudget]);

  const sawSummary = useMemo(
    () => calculateSaw(candidateDestinations, weights),
    [candidateDestinations, weights]
  );

  const applyPreset = (presetId: string, notify = false) => {
    const preset = SAW_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePreset(preset.id);
    setWeights(preset.weights);
    setOnlyNonBeach(preset.onlyNonBeach);
    if (notify) toast.success(`Bobot direset ke "${preset.label}"`);
  };

  const handleSliderChange = (key: keyof SawWeights, value: number) => {
    setActivePreset('custom');
    setWeights((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Clean Editorial Header */}
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
          Cari Wisata yang Cocok
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#666666] sm:text-base">
          Pilih gaya liburan dan batas budget. Sistem otomatis mengurutkan destinasi terbaik
          menggunakan metode Simple Additive Weighting (SAW).
        </p>
      </div>

      {/* Simple Horizontal Preference Bar */}
      <div className="mt-7 rounded-2xl border border-[#E6E4DE] bg-[#F8F7F4] p-5">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
            1. Pilih gaya liburan
          </span>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {SAW_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.id)}
                className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                  activePreset === preset.id
                    ? 'border-[#0D5C4B] bg-[#0D5C4B] text-white'
                    : 'border-[#E2E0DA] bg-white text-[#333333] hover:border-[#BDBBB4]'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6E4DE] pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-semibold uppercase tracking-wider text-[#777777]">
              2. Budget:
            </span>
            {BUDGET_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setMaxBudget(opt.value)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  maxBudget === opt.value
                    ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                    : 'border-[#DFDDD7] bg-white text-[#444444] hover:border-[#AAAAAA]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[#333333]">
            <input
              type="checkbox"
              checked={onlyNonBeach}
              onChange={(e) => setOnlyNonBeach(e.target.checked)}
              className="h-4 w-4 rounded accent-[#0D5C4B]"
            />
            Hanya destinasi non-pantai
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E6E4DE] pt-4">
          <button
            type="button"
            onClick={() => setShowSliders((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0D5C4B] hover:underline"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {showSliders ? 'Tutup pengaturan bobot' : 'Sesuaikan bobot kriteria'}
            {showSliders ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          <span className="text-[#D4D2CC]">|</span>

          <button
            type="button"
            onClick={() => setShowMatrix((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#555555] hover:text-[#1A1A1A] hover:underline"
          >
            <Calculator className="h-3.5 w-3.5" />
            {showMatrix ? 'Sembunyikan perhitungan SAW' : 'Lihat detail perhitungan SAW'}
          </button>
        </div>

        {showSliders && (
          <div className="mt-4 rounded-xl border border-[#E6E4DE] bg-white p-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-xs text-[#666666]">
                Geser prioritas di bawah ini. Total bobot otomatis dinormalisasi menjadi 100%.
              </p>
              <button
                type="button"
                onClick={() => applyPreset(SAW_PRESETS[0].id, true)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#666666] hover:text-[#1A1A1A]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {SAW_CRITERIA_META.map((c) => {
                const pct = Math.round(sawSummary.normalizedWeights[c.key] * 100);
                return (
                  <div key={c.code} className="rounded-lg bg-[#F8F7F4] p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#1A1A1A]">{c.code}</span>
                      <span className="font-bold text-[#0D5C4B]">{pct}%</span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-[#666666]">{c.label}</p>
                    <input
                      type="range"
                      min={0}
                      max={50}
                      step={5}
                      value={weights[c.key]}
                      onChange={(e) => handleSliderChange(c.key, Number(e.target.value))}
                      className="saw-slider mt-2 w-full cursor-pointer"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Results Header */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-[#555555]">
          Menampilkan <strong className="text-[#1A1A1A]">{sawSummary.results.length}</strong>{' '}
          rekomendasi terurut dari yang paling sesuai
        </p>
      </div>

      {/* Ranked Results */}
      {sawSummary.results.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-[#DCDAD4] p-12 text-center">
          <p className="text-sm font-semibold text-[#1A1A1A]">
            Tidak ada destinasi dalam batas budget {formatRupiah(maxBudget)}.
          </p>
          <button
            type="button"
            onClick={() => setMaxBudget(250000)}
            className="mt-2 text-sm font-semibold text-[#0D5C4B] underline"
          >
            Tampilkan semua budget
          </button>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {sawSummary.results.map((item) => (
            <div
              key={item.destination.id}
              className="group overflow-hidden rounded-2xl border border-[#E8E6E1] bg-white transition hover:border-[#CFCBC2]"
            >
              <div className="grid sm:grid-cols-12">
                <Link
                  to={`/destinasi/${item.destination.slug}`}
                  className="relative h-52 overflow-hidden bg-[#F3F2EE] sm:col-span-4 sm:h-auto"
                >
                  <SmartImage
                    src={item.destination.image_url}
                    alt={item.destination.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-md px-2.5 py-1 text-xs font-bold shadow-sm ${
                      item.rank === 1
                        ? 'bg-[#0D5C4B] text-white'
                        : 'bg-white/95 text-[#1A1A1A]'
                    }`}
                  >
                    #{item.rank} · {item.percentage}% Cocok
                  </span>
                </Link>

                <div className="flex flex-col justify-between p-5 sm:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#666666]">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#888888]" />
                        {item.destination.district} · {item.destination.category}
                      </span>
                      <span className="font-semibold text-[#1A1A1A]">
                        Mulai {formatRupiah(item.destination.estimated_cost)} / orang
                      </span>
                    </div>

                    <h2 className="mt-1.5 text-xl font-bold text-[#1A1A1A]">
                      <Link
                        to={`/destinasi/${item.destination.slug}`}
                        className="hover:text-[#0D5C4B]"
                      >
                        {item.destination.name}
                      </Link>
                    </h2>

                    <p className="mt-1.5 text-sm leading-relaxed text-[#555555]">
                      {item.destination.tagline}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {item.matchReasons.slice(0, 2).map((reason) => (
                        <span
                          key={reason}
                          className="rounded-md bg-[#F4F6F5] px-2.5 py-1 text-xs font-medium text-[#2F4F47]"
                        >
                          {reason}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#F0EFEA] pt-3.5">
                    <span className="text-xs text-[#777777]">
                      Skor SAW:{' '}
                      <strong className="font-mono text-[#333333]">
                        {item.finalScore.toFixed(4)}
                      </strong>
                    </span>
                    <Link
                      to={`/destinasi/${item.destination.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-[#0D5C4B] hover:underline"
                    >
                      Lihat detail
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Collapsible TanStack SAW Matrix Table */}
      {showMatrix && sawSummary.results.length > 0 && (
        <div className="mt-8 rounded-2xl border border-[#E6E4DE] bg-[#F8F7F4] p-6">
          <h3 className="text-base font-bold text-[#1A1A1A]">
            Detail Matriks Normalisasi &amp; Skor SAW (Klik header kolom untuk urutkan)
          </h3>
          <p className="mt-1 text-xs text-[#666666]">
            Min Biaya (C1): {formatRupiah(sawSummary.extremes.minCost)} · Max C2:{' '}
            {sawSummary.extremes.maxCulture} · Max C3: {sawSummary.extremes.maxFacility} · Max C4:{' '}
            {sawSummary.extremes.maxAccess} · Max C5: {sawSummary.extremes.maxUmkm}
          </p>

          <SawMatrixTable results={sawSummary.results} />
        </div>
      )}
    </div>
  );
}
