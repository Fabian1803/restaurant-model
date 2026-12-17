"use client";

import Image from "next/image";
import { FiX } from "react-icons/fi";
import { STORES_DATA } from "@/data";
import type { ShiftMode } from "@/types";

interface MobileMenuHeaderProps {
  shift: ShiftMode;
  logo: string;
  brandName: string;
  onClose: () => void;
}

export function MobileMenuHeader({
  shift,
  logo,
  brandName,
  onClose,
}: MobileMenuHeaderProps) {
  const store = STORES_DATA[shift];

  return (
    <div className="flex items-center justify-between border-b border-border/70 px-5 py-4">
      <Image
        src={logo}
        alt={brandName}
        width={store.logoWidth}
        height={store.logoHeight}
        className={
          store.theme.logoRounded
            ? "h-12 w-auto rounded-full object-contain ring-1 ring-border"
            : "h-12 w-auto object-contain"
        }
      />
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar menú"
        className="p-1.5 text-muted-foreground transition-colors hover:text-foreground"
      >
        <FiX className="h-5 w-5" />
      </button>
    </div>
  );
}
