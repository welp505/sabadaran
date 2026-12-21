import type {
  Destination,
  SawCalculationSummary,
  SawResultItem,
  SawWeights,
} from '../types';

export interface SawPreset {
  id: string;
  label: string;
  description: string;
  onlyNonBeach: boolean;
  weights: SawWeights;
}

export const SAW_PRESETS: SawPreset[] = [
  {
    id: 'non_pantai',
    label: 'Jelajah Non-Pantai & Budaya',
    description: 'Fokus ke destinasi selain pantai yang kaya unsur budaya & UMKM lokal.',
    onlyNonBeach: true,
    weights: { cost: 15, culture: 35, facility: 15, access: 15, umkm: 20 },
  },
  {
    id: 'hemat',
    label: 'Liburan Hemat & Terjangkau',
    description: 'Memprioritaskan estimasi biaya paling rendah dengan akses tetap nyaman.',
    onlyNonBeach: true,
    weights: { cost: 40, culture: 15, facility: 15, access: 15, umkm: 15 },
  },
  {
    id: 'budaya_umkm',
    label: 'Budaya & Kuliner UMKM',
    description: 'Cocok untuk wisatawan yang ingin merasakan tradisi, kriya, dan kuliner khas.',
    onlyNonBeach: true,
    weights: { cost: 10, culture: 35, facility: 10, access: 10, umkm: 35 },
  },
  {
    id: 'keluarga',
    label: 'Nyaman untuk Keluarga',
    description: 'Mengutamakan fasilitas lengkap dan kemudahan akses kendaraan.',
    onlyNonBeach: false,
    weights: { cost: 15, culture: 15, facility: 35, access: 25, umkm: 10 },
  },
];

export const SAW_CRITERIA_META = [
  {
    code: 'C1',
    key: 'cost' as const,
    label: 'Estimasi Biaya',
    type: 'Cost' as const,
    note: 'Makin murah makin tinggi skornya',
  },
  {
    code: 'C2',
    key: 'culture' as const,
    label: 'Budaya & Keunikan Non-Pantai',
    type: 'Benefit' as const,
    note: 'Skala 1–5 (nilai sejarah, alam non-pantai & budaya)',
  },
  {
    code: 'C3',
    key: 'facility' as const,
    label: 'Kelengkapan Fasilitas',
    type: 'Benefit' as const,
    note: 'Skala 1–5 (parkir, toilet, pemandu, mushola)',
  },
  {
    code: 'C4',
    key: 'access' as const,
    label: 'Aksesibilitas Jalan',
    type: 'Benefit' as const,
    note: 'Skala 1–5 (kemudahan rute & kondisi jalan)',
  },
  {
    code: 'C5',
    key: 'umkm' as const,
    label: 'Ekosistem UMKM & Kuliner',
    type: 'Benefit' as const,
    note: 'Skala 1–5 (kuliner khas, oleh-oleh, ekonomi warga)',
  },
];

function round4(value: number): number {
  return Math.round(value * 10000) / 10000;
}

/**
 * Menghitung rekomendasi destinasi menggunakan metode Simple Additive Weighting (SAW):
 * - Kriteria Cost (C1): r_ij = min(x_ij) / x_ij
 * - Kriteria Benefit (C2..C5): r_ij = x_ij / max(x_ij)
 * - Skor Preferensi: V_i = sum(w_j * r_ij)
 */
export function calculateSaw(
  destinations: Destination[],
  rawWeights: SawWeights
): SawCalculationSummary {
  const totalRaw =
    rawWeights.cost +
    rawWeights.culture +
    rawWeights.facility +
    rawWeights.access +
    rawWeights.umkm;

  const normalizedWeights: SawWeights =
    totalRaw > 0
      ? {
          cost: round4(rawWeights.cost / totalRaw),
          culture: round4(rawWeights.culture / totalRaw),
          facility: round4(rawWeights.facility / totalRaw),
          access: round4(rawWeights.access / totalRaw),
          umkm: round4(rawWeights.umkm / totalRaw),
        }
      : { cost: 0.2, culture: 0.2, facility: 0.2, access: 0.2, umkm: 0.2 };

  if (destinations.length === 0) {
    return {
      normalizedWeights,
      extremes: {
        minCost: 0,
        maxCulture: 0,
        maxFacility: 0,
        maxAccess: 0,
        maxUmkm: 0,
      },
      results: [],
    };
  }

  const minCost = Math.min(...destinations.map((d) => Math.max(1, d.estimated_cost)));
  const maxCulture = Math.max(...destinations.map((d) => Math.max(0.1, d.score_culture)));
  const maxFacility = Math.max(...destinations.map((d) => Math.max(0.1, d.score_facility)));
  const maxAccess = Math.max(...destinations.map((d) => Math.max(0.1, d.score_access)));
  const maxUmkm = Math.max(...destinations.map((d) => Math.max(0.1, d.score_umkm)));

  const scored: Omit<SawResultItem, 'rank'>[] = destinations.map((destination) => {
    const r1 = round4(minCost / Math.max(1, destination.estimated_cost));
    const r2 = round4(destination.score_culture / maxCulture);
    const r3 = round4(destination.score_facility / maxFacility);
    const r4 = round4(destination.score_access / maxAccess);
    const r5 = round4(destination.score_umkm / maxUmkm);

    const w1 = round4(r1 * normalizedWeights.cost);
    const w2 = round4(r2 * normalizedWeights.culture);
    const w3 = round4(r3 * normalizedWeights.facility);
    const w4 = round4(r4 * normalizedWeights.access);
    const w5 = round4(r5 * normalizedWeights.umkm);

    const finalScore = round4(w1 + w2 + w3 + w4 + w5);
    const percentage = Math.min(100, Math.round(finalScore * 100));

    const matchReasons: string[] = [];
    if (r2 >= 0.9) matchReasons.push('Nilai budaya & keunikan non-pantai unggul');
    if (r5 >= 0.9) matchReasons.push('Kaya kuliner & UMKM lokal sekitar');
    if (r1 >= 0.7) matchReasons.push('Estimasi biaya sangat ramah kantong');
    if (r3 >= 0.9) matchReasons.push('Fasilitas wisata lengkap');
    if (r4 >= 0.9) matchReasons.push('Akses jalan mudah dijangkau');
    if (matchReasons.length === 0) {
      matchReasons.push('Skor seimbang di seluruh kriteria pilihanmu');
    }

    return {
      destination,
      normalized: {
        c1_cost: r1,
        c2_culture: r2,
        c3_facility: r3,
        c4_access: r4,
        c5_umkm: r5,
      },
      weighted: {
        c1_cost: w1,
        c2_culture: w2,
        c3_facility: w3,
        c4_access: w4,
        c5_umkm: w5,
      },
      finalScore,
      percentage,
      matchReasons,
    };
  });

  scored.sort((a, b) => b.finalScore - a.finalScore);

  const results: SawResultItem[] = scored.map((item, idx) => ({
    ...item,
    rank: idx + 1,
  }));

  return {
    normalizedWeights,
    extremes: {
      minCost,
      maxCulture,
      maxFacility,
      maxAccess,
      maxUmkm,
    },
    results,
  };
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
