"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiArrowLeft, FiExternalLink, FiPrinter } from "react-icons/fi";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import { useMenuStore } from "@/features/public/store";
import type { DeliveryMethod } from "@/features/public/types/menu";
import type { TicketOrderPayload } from "@/features/public/utils/ticket-codec";
import {
  buildGoogleMapsLink,
  formatPrice,
} from "@/features/public/utils/whatsapp";

const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  delivery: "Delivery a domicilio",
  pickup: "Para llevar (Recojo en local)",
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
        {/* Acciones superiores minimalistas */}
        <div className="mb-6 flex items-center justify-between text-sm print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <FiArrowLeft aria-hidden="true" className="h-4 w-4" />
            <span>Volver a la carta</span>
          </Link>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <FiPrinter aria-hidden="true" className="h-4 w-4" />
            <span>Imprimir / PDF</span>
          </button>
        </div>

        {/* Boleta formal limpia */}
        <article className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xs print:border-0 print:shadow-none">
          {/* Línea superior sutil de marca */}
          <div className="h-1 w-full bg-cta" />

          <div className="p-6 sm:p-8">
            {/* Encabezado formal del comprobante */}
            <header className="flex items-start justify-between gap-4 border-b border-border pb-6">
              <div className="flex items-center gap-3.5">
                <Image
                  src={shiftInfo.logo}
                  alt={shiftInfo.brandName}
                  width={ticket.shift === "day" ? 500 : 414}
                  height={ticket.shift === "day" ? 281 : 414}
                  priority
                  className={
                    ticket.shift === "day"
                      ? "h-12 w-auto object-contain"
                      : "h-12 w-auto rounded-full object-contain ring-1 ring-border"
                  }
                />
                <div>
                  <h1 className="font-display text-base font-extrabold tracking-tight text-foreground sm:text-lg">
                    {shiftInfo.brandName}
                  </h1>
                  <p className="text-xs text-muted-foreground">
                    {shiftInfo.brandSubtitle}
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="text-[10px] font-bold tracking-widest text-muted-foreground uppercase">
                  Orden
                </p>
                <p className="font-mono text-sm font-bold text-foreground">
                  #{ticket.code}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {ticket.createdAt}
                </p>
              </div>
            </header>

            {/* Tabla formal de detalle */}
            <section className="py-6">
              <div className="flex items-center justify-between border-b border-border pb-2 text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                <span>Detalle ({totalUnits})</span>
                <span>Importe</span>
              </div>

              <ul className="divide-y divide-border/60">
                {ticket.items.map((item, idx) => (
                  <li key={`${item.name}-${idx}`} className="py-3.5">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground">
                          <span className="mr-2 font-mono text-xs font-bold text-muted-foreground">
                            {item.qty}x
                          </span>
                          {item.name}
                        </p>

                        {item.options && item.options.length > 0 && (
                          <ul className="mt-1 space-y-0.5 pl-6 text-xs text-muted-foreground">
                            {item.options.map((opt, optIdx) => (
                              <li key={`${opt.label}-${optIdx}`}>
                                {opt.qty > 1 ? `${opt.qty}x ` : ""}
                                {opt.label}
                                {opt.price > 0 &&
                                  ` (+${formatPrice(opt.price * opt.qty)})`}
                              </li>
                            ))}
                          </ul>
                        )}

                        {item.note && (
                          <p className="mt-1 pl-6 text-xs italic text-muted-foreground">
                            Nota: {item.note}
                          </p>
                        )}
                      </div>

                      <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-foreground">
                        {formatPrice(item.unitPrice * item.qty)}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Total formal */}
              <div className="mt-2 flex items-baseline justify-between border-t border-foreground/20 pt-4">
                <span className="text-sm font-semibold text-muted-foreground">
                  Total estimado
                </span>
                <span className="font-display text-2xl font-extrabold tabular-nums text-foreground">
                  {formatPrice(ticket.total)}
                </span>
              </div>
            </section>

            {/* Datos de entrega en formato limpio clave-valor */}
            <section className="space-y-3 border-t border-border pt-6 text-sm">
              <h2 className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase">
                Datos de entrega
              </h2>

              <dl className="space-y-2 text-sm">
                {ticket.customerName && (
                  <div className="flex justify-between gap-4">
                    <dt className="text-muted-foreground">Cliente</dt>
                    <dd className="text-right font-semibold text-foreground">
                      {ticket.customerName}
                    </dd>
                  </div>
                )}

                <div className="flex justify-between gap-4">
                  <dt className="text-muted-foreground">Modalidad</dt>
                  <dd className="text-right font-semibold text-foreground">
                    {DELIVERY_LABELS[ticket.deliveryMethod]}
                  </dd>
                </div>

                {ticket.address && (
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-muted-foreground">Dirección</dt>
                    <dd className="text-right font-medium text-foreground">
                      {ticket.address}
                    </dd>
                  </div>
                )}

                {ticket.deliveryDetail && (
                  <div className="flex justify-between gap-4">
                    <dt className="shrink-0 text-muted-foreground">
                      Referencia
                    </dt>
                    <dd className="text-right font-medium text-foreground">
                      {ticket.deliveryDetail}
                    </dd>
                  </div>
                )}
              </dl>

              {ticket.gps && (
                <div className="pt-2">
                  <div className="overflow-hidden rounded-xl border border-border">
                    <iframe
                      title="Ubicación GPS del pedido"
                      src={buildOsmEmbedUrl(ticket.gps.lat, ticket.gps.lng)}
                      className="h-40 w-full border-0"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-mono text-[11px]">
                      {ticket.gps.lat.toFixed(5)}, {ticket.gps.lng.toFixed(5)}
                    </span>
                    <a
                      href={buildGoogleMapsLink(ticket.gps.lat, ticket.gps.lng)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-cta"
                    >
                      <span>Abrir en Google Maps</span>
                      <FiExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}
            </section>

            {/* Pie discreto */}
            <footer className="mt-8 border-t border-dashed border-border pt-5 text-center text-xs text-muted-foreground">
              Comprobante informativo generado desde la carta digital de{" "}
              <span className="font-semibold text-foreground">
                {shiftInfo.brandName}
              </span>
              .
            </footer>
          </div>
        </article>
      </div>
    </div>
  );
}
