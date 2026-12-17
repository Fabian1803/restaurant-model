"use client";

import Image from "next/image";
import { useMenuStore } from "@/features/public/store";
import Link from "next/link";

export function HeaderLogo() {
  const { shiftContent } = useMenuStore();

  return (
    <Link href="/"
      aria-label={`${shiftContent.brandName} — Ir al inicio`}
      title={shiftContent.brandName}
      className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.03] active:scale-95"
    >
      <Image
        src={shiftContent.logo}
        alt={shiftContent.brandName}
        width={shiftContent.logoWidth}
        height={shiftContent.logoHeight}
        priority
        className={
          shiftContent.theme.logoRounded
            ? "h-12 w-auto rounded-full object-contain shadow-xs ring-1 ring-white/15"
            : "h-12 w-auto object-contain drop-shadow-xs"
        }
      />
    </Link>
  );
}
