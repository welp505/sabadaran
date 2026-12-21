import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import { AlertCircle, CheckCircle2, Search, Upload } from 'lucide-react';
import { useAppData } from '../context/DataContext';
import { uploadReportPhoto } from '../lib/dataService';
import type { IssueCategory, ReportSeverity, ReportStatus } from '../types';

const ISSUE_CATEGORIES: IssueCategory[] = [
  'Akses Jalan',
  'Area Parkir',
  'Toilet & Sanitasi',
  'Rambu & Penerangan',
  'Jaringan & Fasilitas Umum',
  'Keamanan & Kebersihan',
];

const SEVERITIES: ReportSeverity[] = ['Rendah', 'Sedang', 'Tinggi'];

function statusTagClass(status: ReportStatus): string {
  switch (status) {
    case 'Selesai':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Diteruskan ke Instansi':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Ditinjau':
      return 'bg-amber-50 text-amber-800 border-amber-200';
    default:
      return 'bg-rose-50 text-rose-800 border-rose-200';
  }
}

export function ReportPage() {
  const [searchParams] = useSearchParams();
  const { destinations, reports, submitReport } = useAppData();

  const initialDest = searchParams.get('destinasi') || destinations[0]?.id || '';
  const [destinationId, setDestinationId] = useState(initialDest);
  const [reporterName, setReporterName] = useState('');
  const [reporterContact, setReporterContact] = useState('');
  const [issueCategory, setIssueCategory] = useState<IssueCategory>('Akses Jalan');
  const [severity, setSeverity] = useState<ReportSeverity>('Sedang');
  const [description, setDescription] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successTicket, setSuccessTicket] = useState('');

  const [trackQuery, setTrackQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'Semua' | ReportStatus>('Semua');

  const effectiveDestId = destinationId || destinations[0]?.id || '';

  const filteredReports = useMemo(() => {
    const q = trackQuery.trim().toLowerCase();
    return reports
      .filter((r) => (statusFilter === 'Semua' ? true : r.status === statusFilter))
      .filter((r) => {
        if (!q) return true;
        const destName =
          destinations.find((d) => d.id === r.destination_id)?.name.toLowerCase() || '';
        return (
          r.ticket_code.toLowerCase().includes(q) ||
          r.issue_category.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          destName.includes(q)
        );
      });
  }, [reports, trackQuery, statusFilter, destinations]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessTicket('');

    if (!effectiveDestId || !reporterName.trim() || !description.trim()) {
      setErrorMsg('Mohon lengkapi destinasi, nama pelapor, dan deskripsi kondisi.');
      return;
    }

    setSubmitting(true);
    try {
      let photoUrl = '';
      if (photoFile) {
        photoUrl = await uploadReportPhoto(photoFile);
      }

      const created = await submitReport({
        destination_id: effectiveDestId,
        reporter_name: reporterName.trim(),
        reporter_contact: reporterContact.trim(),
        issue_category: issueCategory,
        severity,
        description: description.trim(),
        photo_url: photoUrl,
      });

      setSuccessTicket(created.ticket_code);
      toast.success(`Laporan terkirim! Kode tiket: ${created.ticket_code}`);
      setReporterName('');
      setReporterContact('');
      setDescription('');
      setPhotoFile(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal mengirim laporan.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
          Lapor Kondisi Infrastruktur
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#666666] sm:text-base">
          Bantu pemerintah daerah mengetahui akses jalan, parkir, sanitasi, atau rambu wisata yang
          perlu diperbaiki. Laporan langsung tercatat dan bisa dipantau statusnya.
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        {/* Form Laporan */}
        <section className="lg:col-span-5">
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-[#E8E6E1] bg-[#F8F7F4] p-6"
          >
            <h2 className="text-lg font-bold text-[#1A1A1A]">Tulis Laporan Baru</h2>
            <p className="mt-1 text-xs text-[#666666]">
              Tidak perlu membuat akun. Anda akan langsung menerima kode pelacakan.
            </p>

            {successTicket && (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-900">
                <div className="flex items-center gap-1.5 font-bold">
                  <CheckCircle2 className="h-4 w-4" />
                  Laporan terkirim
                </div>
                <p className="mt-1">
                  Kode tiket Anda: <strong className="font-mono">{successTicket}</strong>.
                </p>
              </div>
            )}

            {errorMsg && (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">
                <AlertCircle className="h-4 w-4 shrink-0" />
                {errorMsg}
              </div>
            )}

            <div className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#333333]">
                  Lokasi Destinasi *
                </label>
                <select
                  value={effectiveDestId}
                  onChange={(e) => setDestinationId(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none"
                >
                  {destinations.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.district})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#333333]">
                    Jenis Kendala *
                  </label>
                  <select
                    value={issueCategory}
                    onChange={(e) => setIssueCategory(e.target.value as IssueCategory)}
                    className="mt-1 w-full rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none"
                  >
                    {ISSUE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#333333]">Urgensi *</label>
                  <select
                    value={severity}
                    onChange={(e) => setSeverity(e.target.value as ReportSeverity)}
                    className="mt-1 w-full rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none"
                  >
                    {SEVERITIES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-[#333333]">Nama Anda *</label>
                  <input
                    type="text"
                    required
                    value={reporterName}
                    onChange={(e) => setReporterName(e.target.value)}
                    placeholder="Nama lengkap"
                    className="mt-1 w-full rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#333333]">
                    Kontak (Opsional)
                  </label>
                  <input
                    type="text"
                    value={reporterContact}
                    onChange={(e) => setReporterContact(e.target.value)}
                    placeholder="WA / Email"
                    className="mt-1 w-full rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#333333]">
                  Deskripsi Kondisi *
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ceritakan titik lokasi dan kendala yang ditemui..."
                  className="mt-1 w-full rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#333333]">
                  Foto Lapangan (Opsional)
                </label>
                <label className="mt-1 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-[#CECCC4] bg-white px-3 py-2.5 text-xs font-medium text-[#555555] hover:border-[#0D5C4B]">
                  <Upload className="h-4 w-4 text-[#0D5C4B]" />
                  {photoFile ? photoFile.name : 'Unggah foto (JPG / PNG)'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setPhotoFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-[#0D5C4B] py-2.5 text-sm font-semibold text-white transition hover:bg-[#0A493B] disabled:opacity-60"
              >
                {submitting ? 'Mengirim...' : 'Kirim Laporan'}
              </button>
            </div>
          </form>
        </section>

        {/* Pelacak Laporan */}
        <section className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-[#1A1A1A]">
              Daftar &amp; Lacak Laporan ({filteredReports.length})
            </h2>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#888888]" />
              <input
                type="text"
                value={trackQuery}
                onChange={(e) => setTrackQuery(e.target.value)}
                placeholder="Cari kode tiket (SBD-...) atau nama destinasi..."
                className="w-full rounded-lg border border-[#E2E0DA] bg-white py-2 pl-9 pr-3 text-sm focus:border-[#0D5C4B] focus:outline-none"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'Semua' | ReportStatus)}
              className="rounded-lg border border-[#E2E0DA] bg-white px-3 py-2 text-sm focus:border-[#0D5C4B] focus:outline-none sm:w-48"
            >
              <option value="Semua">Semua Status</option>
              <option value="Baru">Baru</option>
              <option value="Ditinjau">Ditinjau</option>
              <option value="Diteruskan ke Instansi">Diteruskan ke Instansi</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>

          <div className="mt-5 space-y-3.5">
            {filteredReports.map((rep) => {
              const dest = destinations.find((d) => d.id === rep.destination_id);
              return (
                <div
                  key={rep.id}
                  className="rounded-xl border border-[#E8E6E1] bg-white p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-mono font-bold text-[#1A1A1A]">{rep.ticket_code}</span>
                      <span className="text-[#CCCCCC]">·</span>
                      <span className="font-medium text-[#555555]">{rep.issue_category}</span>
                      <span className="text-[#CCCCCC]">·</span>
                      <span className="text-[#777777]">Urgensi {rep.severity}</span>
                    </div>
                    <span
                      className={`rounded-md border px-2.5 py-0.5 text-[11px] font-semibold ${statusTagClass(
                        rep.status
                      )}`}
                    >
                      {rep.status}
                    </span>
                  </div>

                  <h3 className="mt-2 text-sm font-bold text-[#1A1A1A]">
                    {dest?.name || 'Destinasi Pangandaran'}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#555555]">{rep.description}</p>

                  {rep.photo_url && (
                    <img
                      src={rep.photo_url}
                      alt={`Bukti ${rep.ticket_code}`}
                      className="mt-3 max-h-48 rounded-lg border border-[#E8E6E1] object-cover"
                    />
                  )}

                  {rep.admin_note && (
                    <div className="mt-3 rounded-lg bg-[#F8F7F4] p-3 text-xs text-[#444444]">
                      <strong className="text-[#1A1A1A]">Tindak Lanjut:</strong> {rep.admin_note}
                    </div>
                  )}

                  <div className="mt-3 flex justify-between text-[11px] text-[#888888]">
                    <span>Pelapor: {rep.reporter_name}</span>
                    <span>
                      {new Date(rep.created_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
