"use client";

import Image from "next/image";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { RESTAURANT_CONFIG } from "@/features/public/data/menu-data";
import { useMenuStore } from "@/features/public/context/menu-store";

const SOCIAL_LINKS = [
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

export function FooterBrand() {
  const { shift, shiftContent } = useMenuStore();

  return (
    <div className="flex flex-col items-start lg:col-span-4">
      {/* Logo protagonista grande a la izquierda */}
      <a
        href="#"
        aria-label={`${shiftContent.brandName} — Ir al inicio`}
        className="inline-block transition-transform duration-200 hover:scale-[1.02]"
      >
        <Image
          src={shiftContent.logo}
          alt={shiftContent.brandName}
          width={240}
          height={120}
          className={
            shift === "day"
              ? "h-24 w-auto max-w-[210px] object-contain drop-shadow-md sm:h-28 sm:max-w-[240px]"
              : "h-24 w-24 rounded-full object-contain shadow-lg ring-2 ring-white/15 sm:h-28 sm:w-28"
          }
        />
      </a>

      <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/75">
        {shift === "day"
          ? "Cevichería y barra marina con pesca fresca preparada al momento. Por la tarde y noche, disfruta también nuestra propuesta de comida rápida."
          : "Hamburguesas smash, alitas y combos preparados al fuego y al toque. Durante el día, te esperamos con nuestra carta marina de cevichería."}
      </p>

      {/* Redes sociales formales */}
      <div className="mt-5 flex items-center gap-2.5">
        {SOCIAL_LINKS.map(({ name, href, Icon }) => (
          <a
            key={name}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-primary-foreground/80 transition-all hover:border-white/40 hover:bg-white/15 hover:text-white"
          >
            <Icon aria-hidden="true" className="h-4 w-4" />
          </a>
        ))}
      </div>
    </div>
  );
}
