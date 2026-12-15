"use client";

import Image from "next/image";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { SOCIAL_CHANNELS } from "@/data";
import { useMenuStore } from "@/features/public/store";
import type { SocialPlatform } from "@/types";

const SOCIAL_ICONS: Record<SocialPlatform, IconType> = {
  instagram: FaInstagram,
  tiktok: FaTiktok,
  facebook: FaFacebookF,
};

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
        {SOCIAL_CHANNELS.map((channel) => {
          const Icon = SOCIAL_ICONS[channel.id];
          return (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={channel.name}
              title={`${channel.name} (${channel.handle})`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-primary-foreground/80 transition-all hover:border-white/40 hover:bg-white/15 hover:text-white"
            >
              <Icon aria-hidden="true" className="h-4 w-4" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
