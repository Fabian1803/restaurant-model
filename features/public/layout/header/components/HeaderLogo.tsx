"use client";

import Image from "next/image";
import { useMenuStore } from "@/features/public/context/menu-store";

export function HeaderLogo() {
  const { shift, shiftContent } = useMenuStore();

  return (
    <a
      href="#"
      aria-label={`${shiftContent.brandName} — Ir al inicio`}
      title={shiftContent.brandName}
      className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.03] active:scale-95"
    >
      <Image
        src={shiftContent.logo}
        alt={shiftContent.brandName}
        width={140}
        height={64}
        priority
        className={
          shift === "day"
            ? "h-13 w-auto max-w-[100px] object-contain drop-shadow-xs sm:h-14 sm:max-w-[116px]"
            : "h-11 w-11 rounded-full object-contain shadow-xs ring-1 ring-white/10 sm:h-12 sm:w-12"
        }
      />
    </a>
  );
}
