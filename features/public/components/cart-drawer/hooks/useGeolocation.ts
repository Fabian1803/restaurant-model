"use client";

import { useCallback, useState } from "react";
import type { CustomerLocation } from "@/features/public/types/menu";

interface UseGeolocationResult {
  isLocating: boolean;
  error: string | null;
  locateUser: () => Promise<CustomerLocation | null>;
}

async function reverseGeocode(lat: number, lng: number): Promise<string> {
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
      address?: {
        road?: string;
        house_number?: string;
        suburb?: string;
        city?: string;
        town?: string;
        district?: string;
      };
    };

    const addr = data.address;
    if (addr) {
      const street = [addr.road, addr.house_number].filter(Boolean).join(" ");
      const area = addr.suburb || addr.district || addr.city || addr.town;
      const shortAddress = [street, area].filter(Boolean).join(", ");
      if (shortAddress) return shortAddress;
    }

    return (
      data.display_name?.split(",").slice(0, 3).join(",").trim() ||
      `Ubicación GPS (${lat.toFixed(5)}, ${lng.toFixed(5)})`
    );
  } catch {
    return `Ubicación GPS (${lat.toFixed(5)}, ${lng.toFixed(5)})`;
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
