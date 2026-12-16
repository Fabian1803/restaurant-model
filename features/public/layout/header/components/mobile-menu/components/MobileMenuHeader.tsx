"use client";

import Image from "next/image";
import { FiX } from "react-icons/fi";
import type { ShiftMode } from "@/features/public/types/menu";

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
  return (
    <div className="flex items-center justify-between border-b border-border/70 px-5 py-4">
      <Image
        src={logo}
        alt={brandName}
        width={shift === "day" ? 500 : 414}
        height={shift === "day" ? 281 : 414}
        className={
          shift === "day"
            ? "h-12 w-auto object-contain"
            : "h-11 w-auto rounded-full object-contain ring-1 ring-border"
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
