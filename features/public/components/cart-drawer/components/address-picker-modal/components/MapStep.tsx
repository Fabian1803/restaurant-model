"use client";

import { FiCrosshair, FiMapPin, FiSearch } from "react-icons/fi";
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
    <div className="space-y-5">
      <div className="relative">
        <InteractiveLocationMap
          lat={lat}
          lng={lng}
          interactive
          isUpdatingAddress={isUpdatingAddress}
          heightClassName="h-60"
          onSelectCoords={onSelectCoords}
        />

        <button
          type="button"
          disabled={isLocating}
          onClick={onRecenterGps}
          title="Centrar en mi ubicación actual"
          aria-label="Centrar en mi ubicación actual"
          className="absolute right-3 bottom-3 z-[400] flex h-9 w-9 items-center justify-center rounded-full bg-surface text-foreground shadow-md transition-colors hover:text-cta disabled:opacity-60"
        >
          <FiCrosshair
            className={`h-4 w-4 ${isLocating ? "animate-spin" : ""}`}
          />
        </button>
      </div>

      {/* Input minimalista sincronizado con el mapa */}
      <div>
        <div className="relative flex items-center border-b border-border transition-colors focus-within:border-cta">
          <FiMapPin
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-cta"
          />
          <input
            id="modal-address-input"
            type="text"
            aria-label="Dirección de entrega"
            value={address}
            onChange={(e) => onChangeAddress(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                onSearchAddress();
              }
            }}
            placeholder="Escribe o ajusta tu dirección..."
            className="h-11 w-full bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground/75 focus:outline-none"
          />
          <button
            type="button"
            disabled={isSearchingAddress || !address.trim()}
            onClick={onSearchAddress}
            aria-label="Buscar dirección en el mapa"
            className="p-2 text-muted-foreground transition-colors hover:text-cta disabled:opacity-35"
          >
            <FiSearch
              className={`h-4 w-4 ${isSearchingAddress ? "animate-pulse" : ""}`}
            />
          </button>
        </div>

        {searchError && (
          <p className="mt-2 text-xs text-red-500">{searchError}</p>
        )}
      </div>

      {/* Acciones limpias */}
      <div className="space-y-3 pt-1">
        <button
          type="button"
          disabled={!address.trim() && !hasLocation}
          onClick={onAccept}
          className="flex h-11 w-full items-center justify-center rounded-xl bg-cta px-4 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta-hover disabled:opacity-45"
        >
          Aceptar
        </button>

        <div className="text-center">
          <button
            type="button"
            onClick={onBack}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Atrás
          </button>
        </div>
      </div>
    </div>
  );
}
