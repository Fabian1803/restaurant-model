"use client";

import { useCallback, useState } from "react";
import type { CustomerLocation } from "@/features/public/types/menu";

interface UseGeolocationResult {
  isLocating: boolean;
  error: string | null;
  locateUser: () => Promise<CustomerLocation | null>;
}

interface NominatimAddress {
  road?: string;
  house_number?: string;
  suburb?: string;
  neighbourhood?: string;
  city?: string;
  town?: string;
  district?: string;
}

function formatNominatimAddress(
  lat: number,
  lng: number,
  displayName?: string,
  addr?: NominatimAddress
): string {
  if (addr) {
    const street = [addr.road, addr.house_number].filter(Boolean).join(" ");
    const area =
      addr.suburb || addr.neighbourhood || addr.district || addr.city || addr.town;
    const shortAddress = [street, area].filter(Boolean).join(", ");
    if (shortAddress) return shortAddress;
  }

  return (
    displayName?.split(",").slice(0, 3).join(",").trim() ||
    `Ubicación GPS (${lat.toFixed(5)}, ${lng.toFixed(5)})`
  );
}

export async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=es`,
      { headers: { Accept: "application/json" } }
    );

    if (!response.ok) {
      return `Ubicación GPS (${lat.toFixed(5)}, ${lng.toFixed(5)})`;
    }

    const data = (await response.json()) as {
      display_name?: string;
      address?: NominatimAddress;
    };

    return formatNominatimAddress(lat, lng, data.display_name, data.address);
  } catch {
    return `Ubicación GPS (${lat.toFixed(5)}, ${lng.toFixed(5)})`;
  }
}

export async function forwardGeocode(
  query: string
): Promise<CustomerLocation | null> {
  const clean = query.trim();
  if (!clean) return null;

  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&limit=1&countrycodes=pe&accept-language=es&q=${encodeURIComponent(clean)}`,
      { headers: { Accept: "application/json" } }
    );

    if (!response.ok) return null;

    const results = (await response.json()) as {
      lat: string;
      lon: string;
      display_name?: string;
      address?: NominatimAddress;
    }[];

    const first = results[0];
    if (!first) return null;

    const lat = Number(first.lat);
    const lng = Number(first.lon);
    if (Number.isNaN(lat) || Number.isNaN(lng)) return null;

    return {
      lat,
      lng,
      address: formatNominatimAddress(
        lat,
        lng,
        first.display_name,
        first.address
      ),
    };
  } catch {
    return null;
  }
}

export function useGeolocation(): UseGeolocationResult {
  const [isLocating, setIsLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const locateUser = useCallback(async (): Promise<CustomerLocation | null> => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setError("Tu navegador no soporta ubicación GPS.");
      return null;
    }

    setIsLocating(true);
    setError(null);

    return new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          const address = await reverseGeocode(lat, lng);
          setIsLocating(false);
          resolve({ lat, lng, address });
        },
        (geoError) => {
          setIsLocating(false);
          if (geoError.code === geoError.PERMISSION_DENIED) {
            setError(
              "Permiso de ubicación denegado. Actívalo o escribe tu dirección."
            );
          } else {
            setError(
              "No pudimos detectar tu ubicación. Intenta de nuevo o escríbela."
            );
          }
          resolve(null);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 60000,
        }
      );
    });
  }, []);

  return { isLocating, error, locateUser };
}
