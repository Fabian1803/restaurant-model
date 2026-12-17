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
  const { shiftContent } = useMenuStore();

  return (
    <div className="flex max-w-sm flex-col items-center lg:col-span-4">
      {/* Logo centrado controlado únicamente por altura (`h-... w-auto`) */}
      <a
        href="#"
        aria-label={`${shiftContent.brandName} — Ir al inicio`}
        className={`flex justify-center transition-transform duration-200 hover:scale-[1.02] ${
          shiftContent.theme.logoRounded
            ? ""
            : "rounded-2xl bg-white/95 px-5 py-3 shadow-md"
        }`}
      >
        <Image
          src={shiftContent.logo}
          alt={shiftContent.brandName}
          width={shiftContent.logoWidth}
          height={shiftContent.logoHeight}
          className={
            shiftContent.theme.logoRounded
              ? "h-28 w-auto rounded-full object-contain shadow-lg ring-2 ring-white/15"
              : "h-22 w-auto object-contain"
          }
        />
      </a>

      <p className="mt-4 w-full text-justify text-sm leading-relaxed text-primary-foreground/75">
        {shiftContent.footerDescription}
      </p>

      {/* Redes sociales sobrias */}
      <div className="mt-5 flex w-full items-center justify-center gap-4">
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
              className="p-1 text-primary-foreground/70 transition-colors hover:text-white"
            >
              <Icon aria-hidden="true" className="h-4.5 w-4.5" />
            </a>
          );
        })}
      </div>
    </div>
  );
}
