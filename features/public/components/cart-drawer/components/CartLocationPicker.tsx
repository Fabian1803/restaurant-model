"use client";

import {
  FiCheckCircle,
  FiCoffee,
  FiCrosshair,
  FiExternalLink,
  FiMapPin,
  FiShoppingBag,
  FiTruck,
  FiUser,
} from "react-icons/fi";
import type {
  DeliveryMethod,
  OrderCustomerDetails,
  PaymentMethod,
} from "@/features/public/types/menu";
import { buildGoogleMapsLink } from "@/features/public/utils/whatsapp";
import { useGeolocation } from "../hooks/useGeolocation";

interface CartLocationPickerProps {
  details: OrderCustomerDetails;
  onChange: (updater: (prev: OrderCustomerDetails) => OrderCustomerDetails) => void;
}

const DELIVERY_OPTIONS = [
  { value: "delivery" as DeliveryMethod, label: "Delivery", Icon: FiTruck },
  { value: "pickup" as DeliveryMethod, label: "Recojo", Icon: FiShoppingBag },
  { value: "table" as DeliveryMethod, label: "En mesa", Icon: FiCoffee },
] as const;

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: "yape_plin", label: "Yape / Plin" },
  { value: "cash", label: "Efectivo" },
  { value: "card", label: "Tarjeta" },
];

function buildOsmEmbedUrl(lat: number, lng: number): string {
  const delta = 0.004;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat},${lng}`;
}

export function CartLocationPicker({
  details,
  onChange,
}: CartLocationPickerProps) {
  const { isLocating, error, locateUser } = useGeolocation();

  const handleUseCurrentLocation = async () => {
    const detected = await locateUser();
    if (!detected) return;

    onChange((prev) => ({
      ...prev,
      location: detected,
      addressOrTable: detected.address,
    }));
  };

  return (
    <div className="space-y-4">
      {/* Modalidad de entrega */}
      <div className="grid grid-cols-3 gap-2">
        {DELIVERY_OPTIONS.map(({ value, label, Icon }) => {
          const active = details.deliveryMethod === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() =>
                onChange((prev) => ({ ...prev, deliveryMethod: value }))
              }
              className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-2.5 text-xs font-semibold transition-all ${
                active
                  ? "border-cta bg-cta/10 text-foreground ring-1 ring-cta"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>

      {/* Tarjeta compacta tipo app móvil: Nombre + Ubicación con GPS y Mapa */}
      <div className="space-y-3 rounded-2xl border border-border bg-background p-3.5">
        {/* Nombre */}
        <div className="relative">
          <FiUser
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            aria-label="Tu nombre"
            placeholder="Tu nombre"
            value={details.customerName}
            onChange={(e) =>
              onChange((prev) => ({ ...prev, customerName: e.target.value }))
            }
            className="h-10 w-full rounded-xl border border-border bg-surface pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/75 focus:border-cta focus:outline-none"
          />
        </div>

        {/* Ubicación actual con mapa para Delivery */}
        {details.deliveryMethod === "delivery" && (
          <div className="space-y-2.5">
            <button
              type="button"
              disabled={isLocating}
              onClick={handleUseCurrentLocation}
              className="flex w-full items-center justify-between rounded-xl border border-cta/30 bg-cta/10 px-3.5 py-2.5 text-left text-xs font-bold text-foreground transition-colors hover:bg-cta/15 disabled:opacity-60"
            >
              <span className="inline-flex items-center gap-2">
                <FiCrosshair
                  aria-hidden="true"
                  className={`h-4 w-4 text-cta ${isLocating ? "animate-spin" : ""}`}
                />
                <span>
                  {isLocating
                    ? "Detectando tu ubicación GPS..."
                    : details.location
                      ? "Actualizar mi ubicación actual"
                      : "Usar mi ubicación actual (GPS)"}
                </span>
              </span>
              {details.location && (
                <FiCheckCircle
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#25D366]"
                />
              )}
            </button>

            {error && (
              <p className="text-xs font-medium text-red-500">{error}</p>
            )}

            {/* Mini mapa interactivo cuando ya se detectó la ubicación */}
            {details.location && (
              <div className="overflow-hidden rounded-xl border border-border bg-surface">
                <iframe
                  title="Mapa de tu ubicación actual"
                  src={buildOsmEmbedUrl(
                    details.location.lat,
                    details.location.lng
                  )}
                  className="h-36 w-full border-0"
                  loading="lazy"
                />
                <div className="flex items-center justify-between gap-2 border-t border-border px-3 py-2 text-[11px]">
                  <span className="truncate font-medium text-muted-foreground">
                    GPS listo para repartidor
                  </span>
                  <a
                    href={buildGoogleMapsLink(
                      details.location.lat,
                      details.location.lng
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-bold text-cta hover:underline"
                  >
                    <span>Abrir Maps</span>
                    <FiExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            )}

            {/* Dirección editable / referencia */}
            <div className="relative">
              <FiMapPin
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="text"
                aria-label="Dirección o referencia"
                placeholder="Dirección o referencia (dpto, piso...)"
                value={details.addressOrTable}
                onChange={(e) =>
                  onChange((prev) => ({
                    ...prev,
                    addressOrTable: e.target.value,
                  }))
                }
                className="h-10 w-full rounded-xl border border-border bg-surface pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/75 focus:border-cta focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* Número de mesa cuando es consumo en mesa */}
        {details.deliveryMethod === "table" && (
          <div className="relative">
            <FiCoffee
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              aria-label="Número de mesa"
              placeholder="Número de mesa (ej. Mesa 05)"
              value={details.addressOrTable}
              onChange={(e) =>
                onChange((prev) => ({
                  ...prev,
                  addressOrTable: e.target.value,
                }))
              }
              className="h-10 w-full rounded-xl border border-border bg-surface pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/75 focus:border-cta focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* Método de pago */}
      <div className="grid grid-cols-3 gap-2">
        {PAYMENT_OPTIONS.map((option) => {
          const active = details.paymentMethod === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() =>
                onChange((prev) => ({ ...prev, paymentMethod: option.value }))
              }
              className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all ${
                active
                  ? "border-accent bg-accent text-accent-foreground"
                  : "border-border bg-background text-muted-foreground hover:text-foreground"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
