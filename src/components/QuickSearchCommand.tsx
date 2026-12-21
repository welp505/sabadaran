import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Command } from 'cmdk';
import { Compass, Landmark, Search, Store, X } from 'lucide-react';
import { useAppData } from '../context/DataContext';
import { formatRupiah } from '../lib/saw';

interface QuickSearchCommandProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickSearchCommand({ open, onOpenChange }: QuickSearchCommandProps) {
  const navigate = useNavigate();
  const { destinations, culturalItems, umkmItems } = useAppData();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === 'Escape' && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  if (!open) return null;

  const go = (path: string) => {
    onOpenChange(false);
    navigate(path);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-20 backdrop-blur-[2px]"
      onClick={() => onOpenChange(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#E6E4DE] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Command label="Pencarian cepat SabaDaran">
          <div className="flex items-center border-b border-[#EBEAE6] px-4">
            <Search className="h-4 w-4 shrink-0 text-[#777777]" />
            <Command.Input
              autoFocus
              placeholder="Cari destinasi, Ronggeng Gunung, Citumang, Pindang Gunung..."
              className="w-full bg-transparent px-3 py-3.5 text-sm text-[#1A1A1A] placeholder:text-[#888888] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="rounded-md p-1 text-[#777777] hover:bg-[#F5F5F2]"
              aria-label="Tutup pencarian"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <Command.List className="max-h-96 overflow-y-auto p-2">
            <Command.Empty className="py-10 text-center text-sm text-[#777777]">
              Tidak ada hasil yang cocok.
            </Command.Empty>

            <Command.Group heading="Destinasi Wisata">
              {destinations.map((dest) => (
                <Command.Item
                  key={dest.id}
                  value={`${dest.name} ${dest.category} ${dest.district}`}
                  onSelect={() => go(`/destinasi/${dest.slug}`)}
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm aria-selected:bg-[#F3F5F4] aria-selected:text-[#0D5C4B]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Compass className="h-4 w-4 shrink-0 text-[#0D5C4B]" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[#1A1A1A]">{dest.name}</p>
                      <p className="truncate text-xs text-[#666666]">
                        {dest.category} · {dest.district}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[#555555]">
                    {formatRupiah(dest.estimated_cost)}
                  </span>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="Budaya & Festival">
              {culturalItems.map((c) => (
                <Command.Item
                  key={c.id}
                  value={`${c.title} ${c.type} ${c.location}`}
                  onSelect={() => go('/budaya')}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm aria-selected:bg-[#F3F5F4]"
                >
                  <Landmark className="h-4 w-4 shrink-0 text-[#888888]" />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#1A1A1A]">{c.title}</p>
                    <p className="truncate text-xs text-[#666666]">
                      {c.type} · {c.event_month}
                    </p>
                  </div>
                </Command.Item>
              ))}
            </Command.Group>

            <Command.Group heading="UMKM & Kuliner">
              {umkmItems.map((u) => (
                <Command.Item
                  key={u.id}
                  value={`${u.name} ${u.featured_product} ${u.category}`}
                  onSelect={() => go('/umkm')}
                  className="flex cursor-pointer items-center justify-between gap-2.5 rounded-lg px-3 py-2.5 text-sm aria-selected:bg-[#F3F5F4]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Store className="h-4 w-4 shrink-0 text-[#888888]" />
                    <div className="min-w-0">
                      <p className="truncate font-semibold text-[#1A1A1A]">{u.name}</p>
                      <p className="truncate text-xs text-[#666666]">{u.featured_product}</p>
                    </div>
                  </div>
                  <span className="shrink-0 text-xs text-[#777777]">{u.price_range}</span>
                </Command.Item>
              ))}
            </Command.Group>
          </Command.List>
        </Command>
      </div>
    </div>
  );
}
