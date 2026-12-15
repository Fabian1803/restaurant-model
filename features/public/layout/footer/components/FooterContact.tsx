"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { FiExternalLink, FiMapPin, FiPhone } from "react-icons/fi";
import { DELIVERY_APP_CHANNELS, SITE_CONTACT } from "@/data";
import { useMenuStore } from "@/features/public/store";
import { buildWhatsAppUrl } from "@/features/public/utils/whatsapp";

export function FooterContact() {
  const { shiftContent } = useMenuStore();

  const quickHelpUrl = buildWhatsAppUrl(
    `¡Hola ${shiftContent.brandName}! Quisiera hacer una consulta sobre la carta.`
  );

  return (
    <div className="lg:col-span-3">
      <h3 className="font-display text-xs font-bold tracking-widest text-primary-foreground/60 uppercase">
        Contacto y ubicación
      </h3>

      <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
        <li className="flex items-start gap-2.5">
          <FiMapPin
            aria-hidden="true"
            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
          />
          <span>{SITE_CONTACT.address}</span>
        </li>

        <li className="flex items-center gap-2.5">
          <FiPhone
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-accent"
          />
          <span>{SITE_CONTACT.whatsapp.displayNumber}</span>
        </li>
      </ul>

      {/* Atención por WhatsApp */}
      <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
        <p className="text-xs leading-relaxed text-primary-foreground/75">
          ¿Tienes dudas o deseas hacer un pedido especial para grupo? Escríbenos
          directamente.
        </p>
        <a
          href={quickHelpUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1EBE5D]"
        >
          <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
          <span>Atención por WhatsApp</span>
        </a>
      </div>

      {/* Plataformas de delivery: Rappi y PedidosYa */}
      <div className="mt-4">
        <p className="text-[11px] font-semibold tracking-wide text-primary-foreground/60 uppercase">
          También pídenos en
        </p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {DELIVERY_APP_CHANNELS.map((app) => (
            <a
              key={app.id}
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-90"
              style={{ backgroundColor: app.brandColor }}
            >
              <span>{app.name}</span>
              <FiExternalLink aria-hidden="true" className="h-3 w-3" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
