import React, { useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Download,
  Landmark,
  LogOut,
  MapPin,
  Megaphone,
  Plus,
  RotateCcw,
  ShieldCheck,
  Store,
  Trash2,
} from 'lucide-react';
import { useAppData } from '../context/DataContext';
import { formatRupiah } from '../lib/saw';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type {
  CulturalType,
  DestinationCategory,
  ReportStatus,
  UmkmCategory,
} from '../types';

type AdminTab = 'reports' | 'destinations' | 'ecosystem';

export function AdminPage() {
  const {
    destinations,
    culturalItems,
    umkmItems,
    reports,
    dataSource,
    changeReportStatus,
    addDestination,
    removeDestination,
    addCulture,
    addUmkm,
    resetDemo,
  } = useAppData();

  const [authenticated, setAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [email, setEmail] = useState('admin@sabadaran.id');
  const [password, setPassword] = useState('sabadaran2026');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState<AdminTab>('reports');
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});
  const [statusDrafts, setStatusDrafts] = useState<Record<string, ReportStatus>>({});
  const [savingReportId, setSavingReportId] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState('');

  // Form Destinasi baru
  const [destForm, setDestForm] = useState({
    name: '',
    tagline: '',
    category: 'Sungai, Body Rafting & Ngarai' as DestinationCategory,
    is_non_beach: true,
    district: 'Kec. Parigi',
    latitude: -7.66,
    longitude: 108.56,
    estimated_cost: 50000,
    price_detail: '',
    score_culture: 4.5,
    score_facility: 4.0,
    score_access: 4.0,
    score_umkm: 4.2,
    description: '',
    maps_url: '',
  });

  // Form Budaya baru
  const [cultureForm, setCultureForm] = useState({
    title: '',
    type: 'Seni Tari & Pertunjukan Khas' as CulturalType,
    schedule_info: '',
    event_month: 'Oktober',
    location: '',
    origin_story: '',
    description: '',
    destination_id: '',
  });

  // Form UMKM baru
  const [umkmForm, setUmkmForm] = useState({
    name: '',
    category: 'Kuliner Khas' as UmkmCategory,
    price_range: 'Rp20.000 - Rp50.000',
    featured_product: '',
    description: '',
    whatsapp_number: '6281234567890',
    address: '',
    destination_id: '',
  });

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setAuthenticated(Boolean(data.session));
      setAuthLoading(false);
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthenticated(Boolean(session));
    });
    return () => listener.subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');

    if (isSupabaseConfigured && supabase) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setAuthError(error.message);
        return;
      }
      setAuthenticated(true);
      return;
    }

    if (email === 'admin@sabadaran.id' && password === 'sabadaran2026') {
      setAuthenticated(true);
    } else {
      setAuthError('Gunakan akun demo: admin@sabadaran.id / sabadaran2026');
    }
  };

  const handleLogout = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setAuthenticated(false);
  };

  // Analitik Prioritas Infrastruktur: Bandingkan minat (dibagi 50) vs jumlah laporan
  const priorityChartData = useMemo(() => {
    return destinations.map((d) => {
      const destReports = reports.filter((r) => r.destination_id === d.id);
      const highSeverityCount = destReports.filter((r) => r.severity === 'Tinggi').length;
      return {
        name: d.name.length > 16 ? `${d.name.slice(0, 16)}…` : d.name,
        fullName: d.name,
        keluhan: destReports.length,
        urgensiTinggi: highSeverityCount,
        skorAkses: d.score_access,
        minatPuluhan: Math.round(d.interest_count / 50),
      };
    });
  }, [destinations, reports]);

  const handleSaveReport = async (id: string, currentStatus: ReportStatus, currentNote: string) => {
    setSavingReportId(id);
    setFeedbackBanner('');
    try {
      const nextStatus = statusDrafts[id] ?? currentStatus;
      const nextNote = noteDrafts[id] ?? currentNote;
      await changeReportStatus(id, nextStatus, nextNote);
      setFeedbackBanner('Status & catatan laporan berhasil diperbarui.');
      toast.success('Status laporan diperbarui');
    } finally {
      setSavingReportId(null);
    }
  };

  const exportReportsCsv = () => {
    const header = [
      'Kode Tiket',
      'Destinasi',
      'Kecamatan',
      'Kategori Masalah',
      'Urgensi',
      'Status',
      'Pelapor',
      'Deskripsi',
      'Catatan Admin',
      'Tanggal',
    ];
    const rows = reports.map((r) => {
      const dest = destinations.find((d) => d.id === r.destination_id);
      return [
        r.ticket_code,
        dest?.name || '-',
        dest?.district || '-',
        r.issue_category,
        r.severity,
        r.status,
        r.reporter_name,
        r.description.replace(/\n/g, ' '),
        r.admin_note.replace(/\n/g, ' '),
        new Date(r.created_at).toLocaleDateString('id-ID'),
      ]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(',');
    });

    const csvContent = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rekap-aspirasi-infrastruktur-sabadaran.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleAddDestination = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destForm.name.trim() || !destForm.description.trim()) return;
    const slug = destForm.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    await addDestination({
      ...destForm,
      slug: `${slug}-${Date.now().toString().slice(-3)}`,
      open_hours: '07.30 - 17.00 WIB',
      highlights: ['Wisata unggulan baru', 'Mendukung ekonomi warga'],
      facilities: ['Parkir', 'Toilet', 'Warung Lokal'],
      image_url: '',
      interest_count: 100,
    });
    setDestForm({
      ...destForm,
      name: '',
      tagline: '',
      description: '',
      maps_url: '',
    });
    setFeedbackBanner('Destinasi baru berhasil ditambahkan dan langsung masuk perhitungan SAW.');
    toast.success('Destinasi ditambahkan');
  };

  const handleAddCulture = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cultureForm.title.trim() || !cultureForm.description.trim()) return;
    await addCulture({
      ...cultureForm,
      image_url: '',
      destination_id: cultureForm.destination_id || null,
    });
    setCultureForm({
      ...cultureForm,
      title: '',
      schedule_info: '',
      location: '',
      origin_story: '',
      description: '',
    });
    setFeedbackBanner('Data kebudayaan/event lokal berhasil ditambahkan.');
    toast.success('Agenda budaya ditambahkan');
  };

  const handleAddUmkm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!umkmForm.name.trim() || !umkmForm.description.trim()) return;
    await addUmkm({
      ...umkmForm,
      maps_url: 'https://maps.google.com/?q=Pangandaran',
      image_url: '',
      destination_id: umkmForm.destination_id || null,
    });
    setUmkmForm({
      ...umkmForm,
      name: '',
      featured_product: '',
      description: '',
      address: '',
    });
    setFeedbackBanner('UMKM baru berhasil ditambahkan ke direktori.');
    toast.success('UMKM ditambahkan');
  };

  if (authLoading) {
    return <div className="p-16 text-center text-sm text-[#5E7068]">Memeriksa sesi admin...</div>;
  }

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-[#E8E6E1] bg-white p-7">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0D5C4B] text-white">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-[#1A1A1A]">Panel Pengelola SabaDaran</h1>
          <p className="mt-1 text-xs leading-relaxed text-[#666666]">
            {dataSource === 'supabase'
              ? 'Masuk dengan akun admin Supabase Anda.'
              : 'Mode Demo Lokal aktif. Klik masuk dengan kredensial demo di bawah.'}
          </p>

          {authError && (
            <div className="mt-4 rounded-lg bg-rose-50 p-3 text-xs font-medium text-rose-800">
              {authError}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#333333]">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#333333]">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-lg bg-[#0D5C4B] py-2.5 text-sm font-semibold text-white transition hover:bg-[#0A493B]"
            >
              Masuk Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  const highUrgencyCount = reports.filter((r) => r.severity === 'Tinggi').length;
  const openReportCount = reports.filter((r) => r.status !== 'Selesai').length;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#777777]">
            Panel Pengelola · {dataSource === 'supabase' ? 'Database Supabase Live' : 'Mode Demo Lokal'}
          </span>
          <h1 className="mt-0.5 text-2xl font-extrabold text-[#1A1A1A] sm:text-3xl">
            Dashboard Admin
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {dataSource === 'demo' && (
            <button
              type="button"
              onClick={() => void resetDemo()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-xs font-semibold text-[#444444] hover:bg-[#F5F5F2]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo
            </button>
          )}
          <button
            type="button"
            onClick={exportReportsCsv}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0D5C4B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0A493B]"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV Laporan
          </button>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-xs font-semibold text-[#555555] hover:bg-rose-50 hover:text-rose-700"
          >
            <LogOut className="h-3.5 w-3.5" />
            Keluar
          </button>
        </div>
      </div>

      {feedbackBanner && (
        <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900">
          {feedbackBanner}
        </div>
      )}

      {/* KPI Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-[#E8E6E1] bg-[#F8F7F4] p-4">
          <span className="text-xs font-medium text-[#666666]">Total Destinasi SAW</span>
          <p className="mt-1 text-2xl font-extrabold text-[#1A1A1A]">{destinations.length}</p>
        </div>
        <div className="rounded-xl border border-[#E8E6E1] bg-[#F8F7F4] p-4">
          <span className="text-xs font-medium text-[#666666]">Budaya &amp; UMKM</span>
          <p className="mt-1 text-2xl font-extrabold text-[#1A1A1A]">
            {umkmItems.length + culturalItems.length}
          </p>
        </div>
        <div className="rounded-xl border border-[#E8E6E1] bg-[#F8F7F4] p-4">
          <span className="text-xs font-medium text-[#666666]">Laporan Aktif</span>
          <p className="mt-1 text-2xl font-extrabold text-[#0D5C4B]">{openReportCount}</p>
        </div>
        <div className="rounded-xl border border-[#E8E6E1] bg-[#F8F7F4] p-4">
          <span className="text-xs font-medium text-[#666666]">Urgensi Tinggi</span>
          <p className="mt-1 text-2xl font-extrabold text-rose-700">{highUrgencyCount}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-7 flex flex-wrap gap-2 border-b border-[#EBEAE6] pb-3">
        <button
          type="button"
          onClick={() => setActiveTab('reports')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold ${
            activeTab === 'reports'
              ? 'bg-[#1A1A1A] text-white'
              : 'text-[#555555] hover:bg-[#F5F5F2]'
          }`}
        >
          <Megaphone className="h-4 w-4" />
          Laporan Infrastruktur ({reports.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('destinations')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold ${
            activeTab === 'destinations'
              ? 'bg-[#1A1A1A] text-white'
              : 'text-[#555555] hover:bg-[#F5F5F2]'
          }`}
        >
          <MapPin className="h-4 w-4" />
          Destinasi &amp; SAW ({destinations.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('ecosystem')}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold ${
            activeTab === 'ecosystem'
              ? 'bg-[#1A1A1A] text-white'
              : 'text-[#555555] hover:bg-[#F5F5F2]'
          }`}
        >
          <Store className="h-4 w-4" />
          Tambah Budaya &amp; UMKM
        </button>
      </div>

      {/* Tab 1: Reports & Priority Chart */}
      {activeTab === 'reports' && (
        <div className="mt-6 space-y-6">
          <div className="rounded-3xl border border-[#E6E0D3] bg-white p-6">
            <h2 className="text-lg font-bold text-[#17231E]">
              Grafik Prioritas Masukan Infrastruktur ke Pemerintah
            </h2>
            <p className="mt-1 text-xs text-[#5E7068]">
              Membandingkan indeks minat pengunjung (per 50 peminat) dengan jumlah keluhan
              infrastruktur agar pemerintah mudah menentukan lokasi prioritas perbaikan.
            </p>
            <div className="mt-4 h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={priorityChartData} margin={{ top: 8, right: 16, left: -12, bottom: 48 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#EFEAE0" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 11 }}
                    interval={0}
                    angle={-18}
                    textAnchor="end"
                    height={56}
                  />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Legend verticalAlign="top" height={34} wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="minatPuluhan" name="Indeks Minat (÷50)" fill="#0F4C3A" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="keluhan" name="Total Keluhan" fill="#D97706" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="urgensiTinggi" name="Urgensi Tinggi" fill="#BE123C" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-4">
            {reports.map((rep) => {
              const dest = destinations.find((d) => d.id === rep.destination_id);
              const currentStatus = statusDrafts[rep.id] ?? rep.status;
              const currentNote = noteDrafts[rep.id] ?? rep.admin_note;

              return (
                <div
                  key={rep.id}
                  className="rounded-2xl border border-[#E6E0D3] bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="font-mono text-xs font-bold text-[#0F4C3A]">
                        {rep.ticket_code}
                      </span>{' '}
                      • <span className="text-xs font-semibold text-[#C86D2D]">{rep.issue_category}</span>{' '}
                      • <span className="text-xs font-bold text-rose-700">Urgensi {rep.severity}</span>
                      <h3 className="mt-1 text-base font-bold text-[#17231E]">
                        {dest?.name || 'Destinasi'}
                      </h3>
                      <p className="mt-1 text-sm text-[#42534B]">{rep.description}</p>
                      <p className="mt-1 text-xs text-[#6B7B73]">
                        Pelapor: {rep.reporter_name} ({rep.reporter_contact || 'tanpa kontak'})
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 grid gap-3 border-t border-[#F0EBE1] pt-4 md:grid-cols-12">
                    <div className="md:col-span-3">
                      <label className="block text-[11px] font-bold text-[#5E7068]">
                        Status Tindak Lanjut
                      </label>
                      <select
                        value={currentStatus}
                        onChange={(e) =>
                          setStatusDrafts((prev) => ({
                            ...prev,
                            [rep.id]: e.target.value as ReportStatus,
                          }))
                        }
                        className="mt-1 w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs font-semibold"
                      >
                        <option value="Baru">Baru</option>
                        <option value="Ditinjau">Ditinjau</option>
                        <option value="Diteruskan ke Instansi">Diteruskan ke Instansi</option>
                        <option value="Selesai">Selesai</option>
                      </select>
                    </div>
                    <div className="md:col-span-7">
                      <label className="block text-[11px] font-bold text-[#5E7068]">
                        Catatan / Respon untuk Publik &amp; Instansi
                      </label>
                      <input
                        type="text"
                        value={currentNote}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [rep.id]: e.target.value }))
                        }
                        placeholder="Contoh: Diteruskan ke Dinas PUPR / Disparbud..."
                        className="mt-1 w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="flex items-end md:col-span-2">
                      <button
                        type="button"
                        disabled={savingReportId === rep.id}
                        onClick={() => void handleSaveReport(rep.id, rep.status, rep.admin_note)}
                        className="w-full rounded-xl bg-[#0F4C3A] px-3 py-2 text-xs font-bold text-white hover:bg-[#14634C] disabled:opacity-50"
                      >
                        {savingReportId === rep.id ? 'Menyimpan...' : 'Simpan'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 2: Manage Destinations & SAW Scores */}
      {activeTab === 'destinations' && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleAddDestination}
            className="space-y-3 rounded-2xl border border-[#E6E0D3] bg-white p-5 lg:col-span-5"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#17231E]">
              <Plus className="h-4 w-4 text-[#0F4C3A]" /> Tambah Destinasi &amp; Kriteria SAW
            </h2>
            <input
              type="text"
              required
              placeholder="Nama Destinasi *"
              value={destForm.name}
              onChange={(e) => setDestForm({ ...destForm, name: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Tagline singkat"
              value={destForm.tagline}
              onChange={(e) => setDestForm({ ...destForm, tagline: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={destForm.category}
                onChange={(e) =>
                  setDestForm({ ...destForm, category: e.target.value as DestinationCategory })
                }
                className="rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs"
              >
                <option value="Sungai, Body Rafting & Ngarai">Sungai, Body Rafting &amp; Ngarai</option>
                <option value="Hutan, Gua & Wisata Edukasi">Hutan, Gua &amp; Wisata Edukasi</option>
                <option value="Pantai & Kawasan Pesisir">Pantai &amp; Kawasan Pesisir</option>
              </select>
              <input
                type="text"
                placeholder="Kecamatan"
                value={destForm.district}
                onChange={(e) => setDestForm({ ...destForm, district: e.target.value })}
                className="rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <label>
                <span className="font-semibold">C1 Biaya (Rp)</span>
                <input
                  type="number"
                  min={5000}
                  step={5000}
                  value={destForm.estimated_cost}
                  onChange={(e) =>
                    setDestForm({ ...destForm, estimated_cost: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-[#DFD8CA] bg-[#FAF8F3] px-2.5 py-1.5"
                />
              </label>
              <label>
                <span className="font-semibold">C2 Budaya (1-5)</span>
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  value={destForm.score_culture}
                  onChange={(e) =>
                    setDestForm({ ...destForm, score_culture: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-[#DFD8CA] bg-[#FAF8F3] px-2.5 py-1.5"
                />
              </label>
              <label>
                <span className="font-semibold">C3 Fasilitas (1-5)</span>
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  value={destForm.score_facility}
                  onChange={(e) =>
                    setDestForm({ ...destForm, score_facility: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-[#DFD8CA] bg-[#FAF8F3] px-2.5 py-1.5"
                />
              </label>
              <label>
                <span className="font-semibold">C4 Akses (1-5)</span>
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  value={destForm.score_access}
                  onChange={(e) =>
                    setDestForm({ ...destForm, score_access: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-[#DFD8CA] bg-[#FAF8F3] px-2.5 py-1.5"
                />
              </label>
              <label className="col-span-2">
                <span className="font-semibold">C5 Potensi UMKM Sekitar (1-5)</span>
                <input
                  type="number"
                  min={1}
                  max={5}
                  step={0.1}
                  value={destForm.score_umkm}
                  onChange={(e) =>
                    setDestForm({ ...destForm, score_umkm: Number(e.target.value) })
                  }
                  className="mt-1 w-full rounded-lg border border-[#DFD8CA] bg-[#FAF8F3] px-2.5 py-1.5"
                />
              </label>
            </div>

            <textarea
              rows={3}
              required
              placeholder="Deskripsi destinasi *"
              value={destForm.description}
              onChange={(e) => setDestForm({ ...destForm, description: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={destForm.is_non_beach}
                onChange={(e) => setDestForm({ ...destForm, is_non_beach: e.target.checked })}
                className="accent-[#0F4C3A]"
              />
              Termasuk Destinasi Non-Pantai
            </label>
            <button
              type="submit"
              className="w-full rounded-xl bg-[#0F4C3A] py-2.5 text-sm font-bold text-white hover:bg-[#14634C]"
            >
              Simpan Destinasi
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {destinations.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#E6E0D3] bg-white p-4"
              >
                <div>
                  <h3 className="font-bold text-[#17231E]">{d.name}</h3>
                  <p className="text-xs text-[#5E7068]">
                    {d.category} • {formatRupiah(d.estimated_cost)} • C2:{d.score_culture} C3:
                    {d.score_facility} C4:{d.score_access} C5:{d.score_umkm}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void removeDestination(d.id)}
                  className="rounded-lg p-2 text-rose-700 hover:bg-rose-50"
                  title="Hapus destinasi"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Add Culture & UMKM */}
      {activeTab === 'ecosystem' && (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <form
            onSubmit={handleAddCulture}
            className="space-y-3 rounded-2xl border border-[#E6E0D3] bg-white p-5"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#17231E]">
              <Landmark className="h-4 w-4 text-[#C86D2D]" /> Tambah Kebudayaan / Event
            </h2>
            <input
              type="text"
              required
              placeholder="Nama Kesenian / Tradisi *"
              value={cultureForm.title}
              onChange={(e) => setCultureForm({ ...cultureForm, title: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={cultureForm.type}
                onChange={(e) =>
                  setCultureForm({ ...cultureForm, type: e.target.value as CulturalType })
                }
                className="rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs"
              >
                <option value="Seni Tari & Pertunjukan Khas">Seni Tari &amp; Pertunjukan Khas</option>
                <option value="Akulturasi Budaya Sunda & Jawa">Akulturasi Budaya Sunda &amp; Jawa</option>
                <option value="Ritual Adat & Festival Tahunan">Ritual Adat &amp; Festival Tahunan</option>
              </select>
              <input
                type="text"
                placeholder="Bulan / Jadwal"
                value={cultureForm.event_month}
                onChange={(e) => setCultureForm({ ...cultureForm, event_month: e.target.value })}
                className="rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs"
              />
            </div>
            <input
              type="text"
              placeholder="Lokasi Pementasan / Sentra"
              value={cultureForm.location}
              onChange={(e) => setCultureForm({ ...cultureForm, location: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <select
              value={cultureForm.destination_id}
              onChange={(e) => setCultureForm({ ...cultureForm, destination_id: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs"
            >
              <option value="">Tautkan ke Destinasi (Opsional)</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <textarea
              rows={3}
              required
              placeholder="Deskripsi budaya *"
              value={cultureForm.description}
              onChange={(e) => setCultureForm({ ...cultureForm, description: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#C86D2D] py-2.5 text-sm font-bold text-white hover:bg-[#AE5B22]"
            >
              Simpan Data Budaya
            </button>
          </form>

          <form
            onSubmit={handleAddUmkm}
            className="space-y-3 rounded-2xl border border-[#E6E0D3] bg-white p-5"
          >
            <h2 className="flex items-center gap-2 text-lg font-bold text-[#17231E]">
              <Store className="h-4 w-4 text-[#0F4C3A]" /> Tambah UMKM Lokal
            </h2>
            <input
              type="text"
              required
              placeholder="Nama Usaha / UMKM *"
              value={umkmForm.name}
              onChange={(e) => setUmkmForm({ ...umkmForm, name: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={umkmForm.category}
                onChange={(e) =>
                  setUmkmForm({ ...umkmForm, category: e.target.value as UmkmCategory })
                }
                className="rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs"
              >
                <option value="Kuliner Khas">Kuliner Khas</option>
                <option value="Minuman Tradisional">Minuman Tradisional</option>
                <option value="Kriya & Batik">Kriya &amp; Batik</option>
                <option value="Oleh-Oleh">Oleh-Oleh</option>
                <option value="Pemandu & Homestay">Pemandu &amp; Homestay</option>
              </select>
              <input
                type="text"
                placeholder="Kisaran Harga"
                value={umkmForm.price_range}
                onChange={(e) => setUmkmForm({ ...umkmForm, price_range: e.target.value })}
                className="rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs"
              />
            </div>
            <input
              type="text"
              placeholder="Produk Unggulan"
              value={umkmForm.featured_product}
              onChange={(e) => setUmkmForm({ ...umkmForm, featured_product: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Alamat UMKM"
              value={umkmForm.address}
              onChange={(e) => setUmkmForm({ ...umkmForm, address: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <select
              value={umkmForm.destination_id}
              onChange={(e) => setUmkmForm({ ...umkmForm, destination_id: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-xs"
            >
              <option value="">Dekat Destinasi (Opsional)</option>
              {destinations.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
            <textarea
              rows={2}
              required
              placeholder="Deskripsi singkat UMKM *"
              value={umkmForm.description}
              onChange={(e) => setUmkmForm({ ...umkmForm, description: e.target.value })}
              className="w-full rounded-xl border border-[#DFD8CA] bg-[#FAF8F3] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="w-full rounded-xl bg-[#0F4C3A] py-2.5 text-sm font-bold text-white hover:bg-[#14634C]"
            >
              Simpan Data UMKM
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
