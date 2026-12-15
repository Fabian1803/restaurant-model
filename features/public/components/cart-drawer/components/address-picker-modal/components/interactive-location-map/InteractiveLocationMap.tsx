"use client";

import { useEffect, useRef } from "react";
import type * as Leaflet from "leaflet";
import "leaflet/dist/leaflet.css";

interface InteractiveLocationMapProps {
  lat: number;
  lng: number;
  interactive?: boolean;
  isUpdatingAddress?: boolean;
  heightClassName?: string;
  onSelectCoords?: (lat: number, lng: number) => void;
}

const PIN_HTML = `
  <div style="display:flex;align-items:center;justify-content:center;width:36px;height:44px;filter:drop-shadow(0 4px 8px rgba(0,0,0,0.35));">
    <svg viewBox="0 0 36 44" width="36" height="44" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 0C8.059 0 0 8.059 0 18C0 30.5 18 44 18 44C18 44 36 30.5 36 18C36 8.059 27.941 0 18 0Z" fill="#D32F2F"/>
      <circle cx="18" cy="17.5" r="7" fill="#FFFFFF"/>
      <circle cx="18" cy="17.5" r="3.2" fill="#D32F2F"/>
    </svg>
  </div>
`;

export function InteractiveLocationMap({
  lat,
  lng,
  interactive = true,
  isUpdatingAddress = false,
  heightClassName = "h-56",
  onSelectCoords,
}: InteractiveLocationMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Leaflet.Map | null>(null);
  const markerRef = useRef<Leaflet.Marker | null>(null);
  const onSelectRef = useRef(onSelectCoords);

  useEffect(() => {
    onSelectRef.current = onSelectCoords;
  }, [onSelectCoords]);

  // Inicializa Leaflet solo en cliente
  useEffect(() => {
    let isCancelled = false;

    async function initMap() {
      const container = containerRef.current;
      if (!container || mapRef.current) return;

      const L = await import("leaflet");
      if (isCancelled || !containerRef.current) return;

      const map = L.map(containerRef.current, {
        center: [lat, lng],
        zoom: 17,
        zoomControl: interactive,
        dragging: interactive,
        scrollWheelZoom: interactive,
        doubleClickZoom: interactive,
        touchZoom: interactive,
        attributionControl: false,
      });

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
      }).addTo(map);

      const pinIcon = L.divIcon({
        html: PIN_HTML,
        className: "",
        iconSize: [36, 44],
        iconAnchor: [18, 44],
      });

      const marker = L.marker([lat, lng], {
        draggable: interactive,
        icon: pinIcon,
      }).addTo(map);

      if (interactive) {
        marker.on("dragend", () => {
          const pos = marker.getLatLng();
          onSelectRef.current?.(pos.lat, pos.lng);
        });

        map.on("click", (event: Leaflet.LeafletMouseEvent) => {
          const { lat: nextLat, lng: nextLng } = event.latlng;
          marker.setLatLng([nextLat, nextLng]);
          map.panTo([nextLat, nextLng], { animate: true });
          onSelectRef.current?.(nextLat, nextLng);
        });
      }

      mapRef.current = map;
      markerRef.current = marker;

      // Garantiza cálculo correcto del tamaño tras la animación del modal
      setTimeout(() => {
        map.invalidateSize();
      }, 240);
    }

    initMap();

    return () => {
      isCancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [interactive]);

  // Sincroniza posición cuando cambian lat/lng desde afuera (GPS o búsqueda escrita)
  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker) return;

    const current = marker.getLatLng();
    const moved =
      Math.abs(current.lat - lat) > 0.00001 ||
      Math.abs(current.lng - lng) > 0.00001;

    if (moved) {
      marker.setLatLng([lat, lng]);
      map.flyTo([lat, lng], Math.max(map.getZoom(), 16), { duration: 0.5 });
    }
  }, [lat, lng]);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-background ${heightClassName}`}
    >
      <div ref={containerRef} className="z-0 h-full w-full" />

      {interactive && (
        <div className="pointer-events-none absolute top-2.5 left-1/2 z-[400] -translate-x-1/2 whitespace-nowrap rounded-full bg-primary/90 px-3 py-1 text-[11px] font-semibold text-primary-foreground shadow-md backdrop-blur-xs">
          {isUpdatingAddress
            ? "Actualizando dirección..."
            : "Arrastra el pin o toca el mapa"}
        </div>
      )}
    </div>
  );
}
