import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Wallet,
} from 'lucide-react';
import { PangandaranMap } from '../components/PangandaranMap';
import { SmartImage } from '../components/SmartImage';
import { useAppData } from '../context/DataContext';
import { formatRupiah } from '../lib/saw';

export function DestinationDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { destinations, culturalItems, umkmItems, reports } = useAppData();

  const destination = destinations.find((d) => d.slug === slug);

  if (!destination) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 text-center">
        <h1 className="text-xl font-bold">Destinasi tidak ditemukan</h1>
        <Link
          to="/destinasi"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D5C4B] underline"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke daftar destinasi
        </Link>
      </div>
    );
  }

  const relatedUmkm = umkmItems.filter((u) => u.destination_id === destination.id);
  const relatedCulture = culturalItems.filter((c) => c.destination_id === destination.id);
  const relatedReports = reports.filter((r) => r.destination_id === destination.id);

  const metrics = [
    { label: 'Nilai Budaya & Keunikan', value: destination.score_culture },
    { label: 'Kelengkapan Fasilitas', value: destination.score_facility },
    { label: 'Kemudahan Akses Jalan', value: destination.score_access },
    { label: 'Kuliner & UMKM Sekitar', value: destination.score_umkm },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Link
        to="/destinasi"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#666666] hover:text-[#1A1A1A]"
      >
        <ArrowLeft className="h-4 w-4" />
        Semua Destinasi
      </Link>

      {/* Header Info */}
      <div className="mt-4">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0D5C4B]">
          {destination.category}
        </span>
        <h1 className="mt-1 text-3xl font-extrabold text-[#1A1A1A] sm:text-4xl">
          {destination.name}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-[#666666]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-4 w-4 text-[#888888]" />
            {destination.district}
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4 text-[#888888]" />
            {destination.open_hours}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#1A1A1A]">
            <Wallet className="h-4 w-4 text-[#0D5C4B]" />
            Mulai {formatRupiah(destination.estimated_cost)} / orang
          </span>
        </div>
      </div>

      {/* Main Photo */}
      <div className="mt-6 overflow-hidden rounded-2xl bg-[#F3F2EE]">
        <SmartImage
          src={destination.image_url}
          alt={destination.name}
          className="h-72 w-full object-cover sm:h-[420px]"
        />
      </div>

      {/* Content + Sticky Sidebar */}
      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-8">
          <section>
            <h2 className="text-xl font-bold text-[#1A1A1A]">Ringkasan &amp; Informasi Biaya</h2>
            <p className="mt-3 text-base leading-relaxed text-[#444444]">
              {destination.description}
            </p>
            {destination.price_detail && (
              <div className="mt-4 rounded-xl border border-[#E6E4DE] bg-[#F8F7F4] p-4 text-sm text-[#333333]">
                <strong className="block text-xs font-bold uppercase tracking-wider text-[#0D5C4B]">
                  Rincian Estimasi Biaya
                </strong>
                <p className="mt-1 leading-relaxed">{destination.price_detail}</p>
              </div>
            )}
          </section>

          <section className="grid gap-6 border-t border-[#EBEAE6] pt-8 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#777777]">
                Keunggulan Lokasi
              </h3>
              <ul className="mt-3 space-y-2.5">
                {destination.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#333333]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C4B]" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#777777]">
                Fasilitas
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {destination.facilities.map((f) => (
                  <span
                    key={f}
                    className="rounded-lg border border-[#E6E4DE] bg-[#F8F7F4] px-3 py-1.5 text-xs font-medium text-[#333333]"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Peta Interaktif Lokasi */}
          <section className="border-t border-[#EBEAE6] pt-8">
            <h2 className="mb-4 text-xl font-bold text-[#1A1A1A]">Peta Lokasi</h2>
            <PangandaranMap
              destinations={[destination]}
              focusedId={destination.id}
              heightClass="h-[340px]"
              onSelectDestination={(s) => navigate(`/destinasi/${s}`)}
            />
          </section>

          {/* UMKM Sekitar */}
          <section className="border-t border-[#EBEAE6] pt-8">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#1A1A1A]">UMKM &amp; Kuliner Sekitar</h2>
              <Link to="/umkm" className="text-sm font-semibold text-[#0D5C4B] hover:underline">
                Lihat semua
              </Link>
            </div>
            {relatedUmkm.length === 0 ? (
              <p className="mt-3 text-sm text-[#666666]">
                Belum ada UMKM yang ditautkan khusus di sekitar lokasi ini.
              </p>
            ) : (
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {relatedUmkm.map((u) => (
                  <div
                    key={u.id}
                    className="rounded-xl border border-[#E8E6E1] bg-white p-4"
                  >
                    <span className="text-xs font-semibold text-[#0D5C4B]">
                      {u.category} · {u.price_range}
                    </span>
                    <h3 className="mt-1 font-bold text-[#1A1A1A]">{u.name}</h3>
                    <p className="mt-1 text-xs text-[#666666]">{u.featured_product}</p>
                    {u.whatsapp_number && (
                      <a
                        href={`https://wa.me/${u.whatsapp_number}?text=${encodeURIComponent(
                          `Halo ${u.name}, saya melihat info UMKM Anda di SabaDaran.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[#0D5C4B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0A493B]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        WhatsApp UMKM
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Budaya Terkait */}
          {relatedCulture.length > 0 && (
            <section className="border-t border-[#EBEAE6] pt-8">
              <h2 className="text-xl font-bold text-[#1A1A1A]">Budaya di Sekitar Lokasi</h2>
              <div className="mt-4 space-y-3">
                {relatedCulture.map((c) => (
                  <div
                    key={c.id}
                    className="rounded-xl border border-[#E8E6E1] bg-[#F8F7F4] p-4"
                  >
                    <span className="text-xs font-semibold text-[#0D5C4B]">
                      {c.type} · {c.event_month}
                    </span>
                    <h3 className="mt-0.5 font-bold text-[#1A1A1A]">{c.title}</h3>
                    <p className="mt-1 text-sm text-[#555555]">{c.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Sidebar */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <div className="rounded-2xl border border-[#E8E6E1] bg-white p-6">
              <h3 className="text-base font-bold text-[#1A1A1A]">Penilaian Kondisi Lokasi</h3>
              <p className="mt-1 text-xs text-[#777777]">
                Skor ini dipakai sebagai data dasar sistem rekomendasi SAW.
              </p>

              <div className="mt-5 space-y-3.5">
                {metrics.map((m) => (
                  <div key={m.label}>
                    <div className="flex justify-between text-xs font-medium text-[#444444]">
                      <span>{m.label}</span>
                      <span className="font-bold text-[#1A1A1A]">{m.value} / 5</span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#ECEAE4]">
                      <div
                        className="h-full rounded-full bg-[#0D5C4B]"
                        style={{ width: `${(m.value / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {destination.maps_url && (
                <a
                  href={destination.maps_url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#0D5C4B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0A493B]"
                >
                  Buka Google Maps
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>

            <div className="rounded-2xl border border-[#E8E6E1] bg-[#F8F7F4] p-6">
              <h3 className="text-base font-bold text-[#1A1A1A]">
                Catatan Infrastruktur ({relatedReports.length})
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#666666]">
                Ada jalan rusak, parkir padat, atau toilet kurang bersih di sini? Laporkan agar
                masuk rekap prioritas perbaikan.
              </p>

              {relatedReports.length > 0 && (
                <div className="mt-4 space-y-2">
                  {relatedReports.slice(0, 2).map((rep) => (
                    <div
                      key={rep.id}
                      className="rounded-lg border border-[#E6E4DE] bg-white p-3 text-xs"
                    >
                      <div className="flex items-center justify-between font-semibold">
                        <span>{rep.issue_category}</span>
                        <span className="text-[#0D5C4B]">{rep.status}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[#666666]">{rep.description}</p>
                    </div>
                  ))}
                </div>
              )}

              <Link
                to={`/lapor?destinasi=${destination.id}`}
                className="mt-4 flex w-full items-center justify-center rounded-lg border border-[#1A1A1A] bg-white px-4 py-2.5 text-sm font-semibold text-[#1A1A1A] transition hover:bg-[#1A1A1A] hover:text-white"
              >
                Laporkan Kondisi Lokasi Ini
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
