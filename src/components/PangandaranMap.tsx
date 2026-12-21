import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { formatRupiah } from '../lib/saw';
import type { Destination, DestinationCategory } from '../types';

interface PangandaranMapProps {
  destinations: Destination[];
  heightClass?: string;
  focusedId?: string;
  onSelectDestination?: (slug: string) => void;
}

function categoryColor(category: DestinationCategory): string {
  switch (category) {
    case 'Pantai & Kawasan Pesisir':
      return '#0284c7'; // biru laut
    case 'Hutan, Gua & Wisata Edukasi':
      return '#0d5c4b'; // hijau hutan
    case 'Sungai, Body Rafting & Ngarai':
      return '#c2410c'; // terakota petualangan
  }
}

export function PangandaranMap({
  destinations,
  heightClass = 'h-[380px]',
  focusedId,
  onSelectDestination,
}: PangandaranMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [-7.695, 108.59],
      zoom: 11,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 120);

    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    if (destinations.length === 0) return;

    const bounds: L.LatLngExpression[] = [];

    destinations.forEach((dest) => {
      const color = categoryColor(dest.category);
      const isFocused = focusedId === dest.id;
      const latLng: L.LatLngExpression = [dest.latitude, dest.longitude];
      bounds.push(latLng);

      const marker = L.circleMarker(latLng, {
        radius: isFocused ? 10 : 8,
        fillColor: color,
        color: '#ffffff',
        weight: 2.5,
        opacity: 1,
        fillOpacity: 0.95,
      });

      const popupEl = document.createElement('div');
      popupEl.className = 'min-w-[200px] space-y-1.5 text-xs';

      const catEl = document.createElement('p');
      catEl.className = 'font-semibold text-[10px] uppercase tracking-wide';
      catEl.style.color = color;
      catEl.textContent = dest.category;

      const titleEl = document.createElement('p');
      titleEl.className = 'font-bold text-sm text-[#1A1A1A] leading-snug';
      titleEl.textContent = dest.name;

      const metaEl = document.createElement('p');
      metaEl.className = 'text-[#666666]';
      metaEl.textContent = `${dest.district} • ${formatRupiah(dest.estimated_cost)}`;

      popupEl.appendChild(catEl);
      popupEl.appendChild(titleEl);
      popupEl.appendChild(metaEl);

      if (onSelectDestination) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className =
          'mt-1 inline-block rounded-md bg-[#0D5C4B] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#0A493B]';
        btn.textContent = 'Lihat Detail →';
        btn.onclick = () => onSelectDestination(dest.slug);
        popupEl.appendChild(btn);
      }

      marker.bindPopup(popupEl);
      marker.addTo(group);

      if (isFocused) {
        marker.openPopup();
      }
    });

    if (focusedId) {
      const target = destinations.find((d) => d.id === focusedId);
      if (target) {
        // Geser sedikit ke utara agar popup tidak terpotong di tepi atas peta
        map.setView([target.latitude + 0.015, target.longitude], 13);
        return;
      }
    }

    if (bounds.length === 1) {
      map.setView(bounds[0], 13);
    } else if (bounds.length > 1) {
      map.fitBounds(L.latLngBounds(bounds), { padding: [32, 32], maxZoom: 13 });
    }
  }, [destinations, focusedId, onSelectDestination]);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#E8E6E1] bg-[#F3F2EE]">
      <div ref={containerRef} className={`w-full ${heightClass}`} />
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E8E6E1] bg-white px-4 py-2.5 text-[11px] text-[#666666]">
        <div className="flex flex-wrap items-center gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#c2410c]" /> Sungai &amp; Body Rafting
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0d5c4b]" /> Hutan, Gua &amp; Edukasi
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#0284c7]" /> Pantai &amp; Pesisir
          </span>
        </div>
        <span>Peta Interaktif Leaflet · OpenStreetMap</span>
      </div>
    </div>
  );
}
