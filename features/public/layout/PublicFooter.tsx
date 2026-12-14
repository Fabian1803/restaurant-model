"use client";

import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
} from "react-icons/fa6";
import { FiMapPin } from "react-icons/fi";
import { RESTAURANT_CONFIG } from "@/features/public/data/menu-data";
import { useMenuStore } from "@/features/public/context/menu-store";
import { buildWhatsAppUrl } from "@/features/public/utils/whatsapp";

const FOOTER_SOCIALS = [
  {
    name: "Instagram",
    href: RESTAURANT_CONFIG.socials.instagram,
    Icon: FaInstagram,
  },
  {
    name: "TikTok",
    href: RESTAURANT_CONFIG.socials.tiktok,
    Icon: FaTiktok,
  },
  {
    name: "Facebook",
    href: RESTAURANT_CONFIG.socials.facebook,
    Icon: FaFacebookF,
  },
] as const;

export function PublicFooter() {
  const { shift, shiftContent, setShift } = useMenuStore();

  const quickHelpUrl = buildWhatsAppUrl(
    `¡Hola ${shiftContent.brandName}! Quisiera hacer una consulta sobre la carta.`
  );

  return (
    <footer className="mt-16 border-t border-white/10 bg-primary text-primary-foreground transition-colors duration-200">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src={shiftContent.logo}
              alt={shiftContent.brandName}
              width={48}
              height={48}
              className={
                shift === "day"
                  ? "h-11 w-14 shrink-0 object-contain"
                  : "h-11 w-11 shrink-0 rounded-full object-contain"
              }
            />
            <div>
              <h2 className="text-base font-bold tracking-tight">
                {shiftContent.brandName}
              </h2>
              <p className="text-xs text-primary-foreground/70">
                {shiftContent.brandSubtitle}
              </p>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-primary-foreground/75">
            Dos experiencias en un mismo lugar: cevichería fresca durante el día
            y comida rápida al toque por la tarde y noche.
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <h3 className="font-semibold text-accent">Horarios de atención</h3>
          <button
            type="button"
            onClick={() => setShift("day")}
            className="flex w-full items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-left transition-colors hover:bg-white/10"
          >
            <span>Cevichería (Día)</span>
            <span className="font-medium text-primary-foreground/90">
              {RESTAURANT_CONFIG.daySchedule}
            </span>
          </button>
          <button
            type="button"
            onClick={() => setShift("night")}
            className="flex w-full items-center justify-between rounded-lg bg-white/5 px-3 py-2 text-left transition-colors hover:bg-white/10"
          >
            <span>Fast Food (Noche)</span>
            <span className="font-medium text-primary-foreground/90">
              {RESTAURANT_CONFIG.nightSchedule}
            </span>
          </button>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="font-semibold text-accent">Ubícanos y síguenos</h3>
          <p className="inline-flex items-center gap-2 text-primary-foreground/80">
            <FiMapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
            <span>{RESTAURANT_CONFIG.address}</span>
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {FOOTER_SOCIALS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-white/20"
              >
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                <span>{name}</span>
              </a>
            ))}
          </div>

          <a
            href={quickHelpUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#1EBE5D]"
          >
            <FaWhatsapp aria-hidden="true" className="h-4 w-4" />
            <span>Escribir por WhatsApp</span>
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-primary-foreground/60">
        {RESTAURANT_CONFIG.name} · Menú Digital Dual (Cevichería &amp; Fast Food)
      </div>
    </footer>
  );
}
