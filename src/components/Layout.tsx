import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import { QuickSearchCommand } from './QuickSearchCommand';

const NAV_ITEMS = [
  { to: '/', label: 'Jelajah' },
  { to: '/rekomendasi', label: 'Cari Wisata' },
  { to: '/destinasi', label: 'Destinasi' },
  { to: '/budaya', label: 'Budaya' },
  { to: '/umkm', label: 'UMKM' },
  { to: '/lapor', label: 'Lapor' },
];

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A1A1A]">
      <QuickSearchCommand open={searchOpen} onOpenChange={setSearchOpen} />

      <header className="sticky top-0 z-40 border-b border-[#EBEAE6] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0D5C4B] text-sm font-extrabold tracking-tight text-white">
              SD
            </span>
            <span className="text-lg font-extrabold tracking-tight text-[#1A1A1A]">
              SabaDaran
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'whitespace-nowrap rounded-lg px-3.5 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#F3F5F4] font-semibold text-[#0D5C4B]'
                      : 'text-[#555555] hover:bg-[#F7F7F5] hover:text-[#1A1A1A]',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E2E0DA] bg-[#F8F7F4] px-3 py-1.5 text-xs font-medium text-[#555555] transition hover:border-[#BDBBB4] hover:text-[#1A1A1A]"
              title="Pencarian cepat (Ctrl+K)"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Cari...</span>
              <kbd className="rounded border border-[#DCDAD4] bg-white px-1.5 py-0.5 text-[10px] font-semibold text-[#777777]">
                Ctrl K
              </kbd>
            </button>
            <Link
              to="/rekomendasi"
              className="inline-flex items-center rounded-lg bg-[#0D5C4B] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0A493B]"
            >
              Rekomendasi Wisata
            </Link>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-[#333333] hover:bg-[#F5F5F3]"
              aria-label="Cari cepat"
            >
              <Search className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex items-center justify-center rounded-lg p-2 text-[#333333] hover:bg-[#F5F5F3]"
              aria-label="Buka menu"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-[#EBEAE6] bg-white px-4 py-3 md:hidden">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    [
                      'rounded-lg px-3 py-2.5 text-sm font-medium',
                      isActive ? 'bg-[#F3F5F4] font-semibold text-[#0D5C4B]' : 'text-[#444444]',
                    ].join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/admin"
                onClick={() => setMenuOpen(false)}
                className="mt-2 border-t border-[#EBEAE6] px-3 pt-3 pb-1 text-xs font-medium text-[#777777]"
              >
                Panel Pengelola (Admin)
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-20 border-t border-[#EBEAE6] bg-[#F8F7F4]">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0D5C4B] text-xs font-extrabold text-white">
                  SD
                </span>
                <span className="text-base font-extrabold tracking-tight text-[#1A1A1A]">
                  SabaDaran
                </span>
              </div>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#666666]">
                Panduan wisata pantai, hutan &amp; edukasi, body rafting, ragam budaya lokal, serta
                direktori UMKM Kabupaten Pangandaran.
              </p>
            </div>

            <div className="md:col-span-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#888888]">
                Menu Utama
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#444444]">
                <li>
                  <Link to="/rekomendasi" className="hover:text-[#0D5C4B]">
                    Cari Rekomendasi Wisata
                  </Link>
                </li>
                <li>
                  <Link to="/destinasi" className="hover:text-[#0D5C4B]">
                    Daftar Destinasi &amp; Peta
                  </Link>
                </li>
                <li>
                  <Link to="/budaya" className="hover:text-[#0D5C4B]">
                    Budaya &amp; Festival
                  </Link>
                </li>
                <li>
                  <Link to="/umkm" className="hover:text-[#0D5C4B]">
                    Direktori UMKM
                  </Link>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#888888]">
                Partisipasi &amp; Pengelola
              </h4>
              <ul className="mt-3 space-y-2.5 text-sm text-[#444444]">
                <li>
                  <Link to="/lapor" className="hover:text-[#0D5C4B]">
                    Laporkan Kondisi Infrastruktur
                  </Link>
                </li>
                <li>
                  <Link to="/admin" className="hover:text-[#0D5C4B]">
                    Masuk Panel Admin
                  </Link>
                </li>
                <li>
                  <a
                    href="https://tourism.pangandarankab.go.id/"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#0D5C4B]"
                  >
                    Portal Resmi Disparbud Pangandaran ↗
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-2 border-t border-[#E6E4DE] pt-6 text-xs text-[#888888]">
            <span>© {new Date().getFullYear()} SabaDaran — Kabupaten Pangandaran, Jawa Barat</span>
            <span>Jelajah Alam, Budaya, &amp; Rasa Pangandaran</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
