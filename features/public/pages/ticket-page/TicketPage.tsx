"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiClock,
  FiCreditCard,
  FiExternalLink,
  FiMapPin,
  FiPrinter,
  FiUser,
} from "react-icons/fi";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import { useMenuStore } from "@/features/public/store";
import type { DeliveryMethod, PaymentMethod } from "@/features/public/types/menu";
import type { TicketOrderPayload } from "@/features/public/utils/ticket-codec";
import {
  buildGoogleMapsLink,
  formatPrice,
} from "@/features/public/utils/whatsapp";

const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  delivery: "Delivery a domicilio",
  pickup: "Recojo en local",
  table: "Consumo en mesa",
};

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  yape_plin: "Yape / Plin",
  cash: "Efectivo",
  card: "Tarjeta / POS",
};

function buildOsmEmbedUrl(lat: number, lng: number): string {
  const delta = 0.004;
  const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat},${lng}`;
}

export function TicketPage({ ticket }: { ticket: TicketOrderPayload }) {
  const { shift, setShift } = useMenuStore();
  const shiftInfo = SHIFT_DATA[ticket.shift];

  useEffect(() => {
    if (shift !== ticket.shift) {
      setShift(ticket.shift);
    }
  }, [shift, ticket.shift, setShift]);

  const totalUnits = ticket.items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-background px-4 py-8 text-foreground sm:py-12">
      <div className="mx-auto max-w-lg">
        {/* Barra superior de navegación */}
        <div className="mb-5 flex items-center justify-between print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground shadow-2xs transition-colors hover:border-cta"
          >
            <FiArrowLeft aria-hidden="true" className="h-4 w-4" />
            <span>Volver a la carta</span>
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 text-xs font-semibold text-foreground shadow-2xs transition-colors hover:border-cta"
          >
            <FiPrinter aria-hidden="true" className="h-3.5 w-3.5" />
            <span>Imprimir / PDF</span>
          </button>
        </div>

        {/* Boleta visual del pedido */}
        <article className="overflow-hidden rounded-3xl border border-border bg-surface shadow-lg">
          {/* Cabecera con identidad del turno */}
          <div className="relative bg-primary px-6 py-6 text-primary-foreground">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <Image
                  src={shiftInfo.logo}
                  alt={shiftInfo.brandName}
                  width={68}
                  height={68}
                  priority
                  className={
                    ticket.shift === "day"
                      ? "h-14 w-auto max-w-[90px] object-contain"
                      : "h-14 w-14 rounded-full object-contain ring-2 ring-white/15"
                  }
                />
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-accent uppercase">
                    {ticket.shift === "day"
                      ? "Turno Día · Cevichería"
                      : "Turno Noche · Fast Food"}
                  </p>
                  <h1 className="font-display text-lg font-extrabold tracking-tight sm:text-xl">
                    {shiftInfo.brandName}
                  </h1>
                </div>
              </div>

              <div className="text-right">
                <span className="inline-block rounded-lg bg-white/10 px-2.5 py-1 font-mono text-xs font-bold">
                  #{ticket.code}
                </span>
                <p className="mt-1 flex items-center justify-end gap-1 text-[11px] text-primary-foreground/70">
                  <FiClock className="h-3 w-3" />
                  <span>{ticket.createdAt}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Cuerpo del comprobante */}
          <div className="space-y-6 p-6">
            {/* Estado */}
            <div className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-xs">
              <span className="inline-flex items-center gap-2 font-bold text-foreground">
                <FiCheckCircle className="h-4 w-4 text-[#25D366]" />
                Boleta digital del pedido
              </span>
              <span className="font-semibold text-muted-foreground">
                {totalUnits} {totalUnits === 1 ? "producto" : "productos"}
              </span>
            </div>

            {/* Lista de platos */}
            <div>
              <h2 className="font-display text-xs font-bold tracking-wider text-muted-foreground uppercase">
                Detalle de platos
              </h2>

              <ul className="mt-3 divide-y divide-border/70 border-y border-border/70">
                {ticket.items.map((item, idx) => (
                  <li key={`${item.name}-${idx}`} className="py-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-foreground">
                          <span className="mr-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-cta/10 px-1.5 text-xs font-extrabold text-cta">
                            {item.qty}x
                          </span>
                          {item.name}
                        </p>

                        {item.options && item.options.length > 0 && (
                          <ul className="mt-1.5 space-y-0.5 pl-7 text-xs text-muted-foreground">
                            {item.options.map((opt, optIdx) => (
                              <li key={`${opt.label}-${optIdx}`}>
                                • {opt.qty > 1 ? `${opt.qty}x ` : ""}
                                {opt.label}
                                {opt.price > 0 &&
                                  ` (+${formatPrice(opt.price * opt.qty)})`}
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.note && (
                          <p className="mt-1 pl-7 text-xs italic text-muted-foreground">
                            Nota: {item.note}
                          </p>
                        )}
                      </div>

                      <span className="shrink-0 font-display text-sm font-extrabold text-foreground">
                        {formatPrice(item.unitPrice * item.qty)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between rounded-2xl bg-primary px-5 py-4 text-primary-foreground">
              <span className="text-sm font-semibold text-primary-foreground/85">
                Total estimado
              </span>
              <span className="font-display text-2xl font-extrabold text-accent">
                {formatPrice(ticket.total)}
              </span>
            </div>

            {/* Datos de entrega */}
            <div className="space-y-3 rounded-2xl border border-border bg-background p-4 text-sm">
              <h2 className="font-display text-xs font-bold tracking-wider text-muted-foreground uppercase">
                Datos de entrega
              </h2>

              <div className="space-y-2 text-xs sm:text-sm">
                {ticket.customerName && (
                  <p className="flex items-center gap-2 text-foreground">
                    <FiUser className="h-4 w-4 shrink-0 text-secondary night:text-accent" />
                    <span className="font-semibold">{ticket.customerName}</span>
                  </p>
                )}

                <p className="flex items-center gap-2 text-foreground">
                  <FiCreditCard className="h-4 w-4 shrink-0 text-secondary night:text-accent" />
                  <span>
                    {DELIVERY_LABELS[ticket.deliveryMethod]} ·{" "}
                    <strong>{PAYMENT_LABELS[ticket.paymentMethod]}</strong>
                  </span>
                </p>

                {ticket.addressOrTable && (
                  <p className="flex items-start gap-2 text-foreground">
                    <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-secondary night:text-accent" />
                    <span>
                      {ticket.deliveryMethod === "table"
                        ? `Mesa: ${ticket.addressOrTable}`
                        : ticket.addressOrTable}
                    </span>
                  </p>
                )}
              </div>

              {/* Mapa GPS embebido + enlace directo a Google Maps para repartidor */}
              {ticket.gps && (
                <div className="mt-3 overflow-hidden rounded-xl border border-border bg-surface">
                  <iframe
                    title="Ubicación GPS del pedido"
                    src={buildOsmEmbedUrl(ticket.gps.lat, ticket.gps.lng)}
                    className="h-40 w-full border-0"
                    loading="lazy"
                  />
                  <div className="flex items-center justify-between border-t border-border px-3 py-2 text-xs">
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {ticket.gps.lat.toFixed(5)}, {ticket.gps.lng.toFixed(5)}
                    </span>
                    <a
                      href={buildGoogleMapsLink(ticket.gps.lat, ticket.gps.lng)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-cta hover:underline"
                    >
                      <span>Abrir en Google Maps</span>
                      <FiExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Pie de ticket */}
          <div className="border-t border-dashed border-border bg-background/60 px-6 py-4 text-center text-xs text-muted-foreground">
            Comprobante informativo generado desde la Carta Digital de{" "}
            <strong className="text-foreground">{shiftInfo.brandName}</strong>.
          </div>
        </article>
      </div>
    </div>
  );
}
