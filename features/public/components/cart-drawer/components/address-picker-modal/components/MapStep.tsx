"use client";

import { FiArrowLeft, FiCrosshair, FiMapPin, FiSearch } from "react-icons/fi";
import { InteractiveLocationMap } from "./interactive-location-map";

interface MapStepProps {
  lat: number;
  lng: number;
  address: string;
  hasLocation: boolean;
  isLocating: boolean;
  isUpdatingAddress: boolean;
  isSearchingAddress: boolean;
  searchError: string | null;
  onChangeAddress: (value: string) => void;
  onSelectCoords: (lat: number, lng: number) => void;
  onRecenterGps: () => void;
  onSearchAddress: () => void;
  onBack: () => void;
  onAccept: () => void;
}

export function MapStep({
  lat,
  lng,
  address,
  hasLocation,
  isLocating,
  isUpdatingAddress,
  isSearchingAddress,
  searchError,
  onChangeAddress,
  onSelectCoords,
  onRecenterGps,
  onSearchAddress,
  onBack,
  onAccept,
}: MapStepProps) {
  return (
    <div className="space-y-4">
      <div className="relative">
        <InteractiveLocationMap
          lat={lat}
          lng={lng}
          interactive
          isUpdatingAddress={isUpdatingAddress}
          heightClassName="h-56"
          onSelectCoords={onSelectCoords}
        />

        <button
          type="button"
          disabled={isLocating}
          onClick={onRecenterGps}
          title="Centrar en mi ubicación actual"
          aria-label="Centrar en mi ubicación actual"
          className="absolute right-3 bottom-3 z-[400] flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-md transition-colors hover:border-cta hover:text-cta disabled:opacity-60"
        >
          <FiCrosshair
            className={`h-4.5 w-4.5 ${isLocating ? "animate-spin" : ""}`}
          />
        </button>
      </div>

      <div>
        <label
          htmlFor="modal-address-input"
          className="mb-1.5 block text-xs font-semibold text-muted-foreground"
        >
          Dirección (arrastra el pin o busca aquí)
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <FiMapPin
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-cta"
            />
            <input
              id="modal-address-input"
              type="text"
              value={address}
              onChange={(e) => onChangeAddress(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  onSearchAddress();
                }
              }}
              placeholder="Ej. Av. Larco 450, Miraflores"
              className="h-11 w-full rounded-xl border border-border bg-background pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/75 focus:border-cta focus:outline-none"
            />
          </div>

          <button
            type="button"
            disabled={isSearchingAddress || !address.trim()}
            onClick={onSearchAddress}
            aria-label="Ubicar dirección en el mapa"
            title="Ubicar en el mapa"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition-colors hover:border-cta hover:text-cta disabled:opacity-45"
          >
            <FiSearch
              className={`h-4 w-4 ${isSearchingAddress ? "animate-pulse" : ""}`}
            />
          </button>
        </div>

        {searchError && (
          <p className="mt-1.5 text-xs font-medium text-red-500">
            {searchError}
          </p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-11 items-center justify-center gap-1.5 rounded-xl border border-border bg-background text-sm font-bold text-foreground transition-colors hover:border-cta"
        >
          <FiArrowLeft className="h-4 w-4" />
          <span>Atrás</span>
        </button>

        <button
          type="button"
          disabled={!address.trim() && !hasLocation}
          onClick={onAccept}
          className="inline-flex h-11 items-center justify-center rounded-xl bg-cta text-sm font-bold text-cta-foreground shadow-xs transition-colors hover:bg-cta-hover disabled:opacity-45"
        >
          Aceptar
        </button>
      </div>
    </div>
  );
}
