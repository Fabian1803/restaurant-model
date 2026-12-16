"use client";

import Image from "next/image";
import { useMenuStore } from "@/features/public/store";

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
        width={shift === "day" ? 500 : 414}
        height={shift === "day" ? 281 : 414}
        priority
        className={
          shift === "day"
            ? "h-12 w-auto object-contain drop-shadow-xs"
            : "h-11 w-auto rounded-full object-contain shadow-xs ring-1 ring-white/10"
        }
      />
    </a>
  );
}
