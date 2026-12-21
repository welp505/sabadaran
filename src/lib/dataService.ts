import {
  SEED_CULTURAL_ITEMS,
  SEED_DESTINATIONS,
  SEED_REPORTS,
  SEED_UMKM_ITEMS,
} from '../data/seedData';
import type {
  CulturalItem,
  Destination,
  InfrastructureReport,
  ReportStatus,
  UmkmItem,
} from '../types';
import { isSupabaseConfigured, supabase } from './supabase';

const STORAGE_KEYS = {
  destinations: 'sabadaran_destinations_v3',
  culture: 'sabadaran_culture_v3',
  umkm: 'sabadaran_umkm_v3',
  reports: 'sabadaran_reports_v3',
};

function readLocal<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as T[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // Abaikan jika storage penuh (mis. preview foto base64 besar)
  }
}

function generateId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function generateTicketCode(): string {
  const year = new Date().getFullYear();
  const suffix = String(Math.floor(100 + Math.random() * 900));
  return `SBD-${year}-${suffix}`;
}

export async function fetchAllData(): Promise<{
  destinations: Destination[];
  culturalItems: CulturalItem[];
  umkmItems: UmkmItem[];
  reports: InfrastructureReport[];
  source: 'supabase' | 'demo';
}> {
  if (isSupabaseConfigured && supabase) {
    const [destRes, cultRes, umkmRes, repRes] = await Promise.all([
      supabase.from('destinations').select('*').order('interest_count', { ascending: false }),
      supabase.from('cultural_items').select('*').order('created_at', { ascending: false }),
      supabase.from('umkm_items').select('*').order('created_at', { ascending: false }),
      supabase.from('infrastructure_reports').select('*').order('created_at', { ascending: false }),
    ]);

    if (!destRes.error && !cultRes.error && !umkmRes.error && !repRes.error) {
      return {
        destinations: (destRes.data as Destination[]) ?? [],
        culturalItems: (cultRes.data as CulturalItem[]) ?? [],
        umkmItems: (umkmRes.data as UmkmItem[]) ?? [],
        reports: (repRes.data as InfrastructureReport[]) ?? [],
        source: 'supabase',
      };
    }
  }

  return {
    destinations: readLocal<Destination>(STORAGE_KEYS.destinations, SEED_DESTINATIONS),
    culturalItems: readLocal<CulturalItem>(STORAGE_KEYS.culture, SEED_CULTURAL_ITEMS),
    umkmItems: readLocal<UmkmItem>(STORAGE_KEYS.umkm, SEED_UMKM_ITEMS),
    reports: readLocal<InfrastructureReport>(STORAGE_KEYS.reports, SEED_REPORTS),
    source: 'demo',
  };
}

export async function uploadReportPhoto(file: File): Promise<string> {
  if (isSupabaseConfigured && supabase) {
    const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
    const fileName = `reports/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
    const { error } = await supabase.storage.from('report-photos').upload(fileName, file, {
      cacheControl: '3600',
      upsert: false,
    });
    if (!error) {
      const { data } = supabase.storage.from('report-photos').getPublicUrl(fileName);
      return data.publicUrl;
    }
  }

  // Fallback Mode Demo: konversi gambar ke Data URL agar tetap tampil di preview lokal
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Gagal membaca file foto'));
    reader.readAsDataURL(file);
  });
}

export async function createReport(
  payload: Omit<InfrastructureReport, 'id' | 'ticket_code' | 'status' | 'admin_note' | 'created_at'>
): Promise<InfrastructureReport> {
  const ticket_code = generateTicketCode();

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('infrastructure_reports')
      .insert({
        ...payload,
        ticket_code,
        status: 'Baru',
        admin_note: '',
      })
      .select()
      .single();

    if (!error && data) {
      return data as InfrastructureReport;
    }
    throw new Error(error?.message || 'Gagal menyimpan laporan ke Supabase');
  }

  const created: InfrastructureReport = {
    ...payload,
    id: generateId(),
    ticket_code,
    status: 'Baru',
    admin_note: '',
    created_at: new Date().toISOString(),
  };

  const current = readLocal<InfrastructureReport>(STORAGE_KEYS.reports, SEED_REPORTS);
  writeLocal(STORAGE_KEYS.reports, [created, ...current]);
  return created;
}

export async function updateReportStatus(
  id: string,
  status: ReportStatus,
  admin_note: string
): Promise<InfrastructureReport> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('infrastructure_reports')
      .update({ status, admin_note })
      .eq('id', id)
      .select()
      .single();

    if (!error && data) {
      return data as InfrastructureReport;
    }
    throw new Error(error?.message || 'Gagal memperbarui status laporan');
  }

  const current = readLocal<InfrastructureReport>(STORAGE_KEYS.reports, SEED_REPORTS);
  let updatedItem: InfrastructureReport | null = null;
  const next = current.map((item) => {
    if (item.id === id) {
      updatedItem = { ...item, status, admin_note };
      return updatedItem;
    }
    return item;
  });
  writeLocal(STORAGE_KEYS.reports, next);
  if (!updatedItem) throw new Error('Laporan tidak ditemukan');
  return updatedItem;
}

export async function createDestination(
  payload: Omit<Destination, 'id' | 'created_at'>
): Promise<Destination> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('destinations')
      .insert(payload)
      .select()
      .single();
    if (!error && data) return data as Destination;
    throw new Error(error?.message || 'Gagal menambah destinasi');
  }

  const created: Destination = {
    ...payload,
    id: generateId(),
    created_at: new Date().toISOString(),
  };
  const current = readLocal<Destination>(STORAGE_KEYS.destinations, SEED_DESTINATIONS);
  writeLocal(STORAGE_KEYS.destinations, [created, ...current]);
  return created;
}

export async function deleteDestination(id: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('destinations').delete().eq('id', id);
    if (error) throw new Error(error.message);
    return;
  }

  const current = readLocal<Destination>(STORAGE_KEYS.destinations, SEED_DESTINATIONS);
  writeLocal(
    STORAGE_KEYS.destinations,
    current.filter((d) => d.id !== id)
  );
}

export async function createUmkm(
  payload: Omit<UmkmItem, 'id' | 'created_at'>
): Promise<UmkmItem> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('umkm_items')
      .insert(payload)
      .select()
      .single();
    if (!error && data) return data as UmkmItem;
    throw new Error(error?.message || 'Gagal menambah UMKM');
  }

  const created: UmkmItem = {
    ...payload,
    id: generateId(),
    created_at: new Date().toISOString(),
  };
  const current = readLocal<UmkmItem>(STORAGE_KEYS.umkm, SEED_UMKM_ITEMS);
  writeLocal(STORAGE_KEYS.umkm, [created, ...current]);
  return created;
}

export async function createCulture(
  payload: Omit<CulturalItem, 'id' | 'created_at'>
): Promise<CulturalItem> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('cultural_items')
      .insert(payload)
      .select()
      .single();
    if (!error && data) return data as CulturalItem;
    throw new Error(error?.message || 'Gagal menambah data budaya');
  }

  const created: CulturalItem = {
    ...payload,
    id: generateId(),
    created_at: new Date().toISOString(),
  };
  const current = readLocal<CulturalItem>(STORAGE_KEYS.culture, SEED_CULTURAL_ITEMS);
  writeLocal(STORAGE_KEYS.culture, [created, ...current]);
  return created;
}

export function resetDemoData(): void {
  Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key));
}
