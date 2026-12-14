"use client";

import Image from "next/image";
import type { ShiftMode } from "@/features/public/types/menu";

interface ShiftFloatingButtonProps {
  shift: ShiftMode;
  dayLogo: string;
  nightLogo: string;
  onToggle: () => void;
}

export function ShiftFloatingButton({
  shift,
  dayLogo,
  nightLogo,
  onToggle,
}: ShiftFloatingButtonProps) {
  const isDay = shift === "day";
  const targetLogo = isDay ? nightLogo : dayLogo;
  const nextLabel = isDay
    ? "Cambiar a 7 Machos Fast Food"
    : "Cambiar a Los 7 Machos Cevichería";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={nextLabel}
      title={nextLabel}
      className={`group fixed right-4 bottom-[5.5rem] z-40 flex h-14 w-14 items-center justify-center rounded-full shadow-lg shadow-black/25 transition-all duration-200 hover:scale-105 active:scale-95 sm:right-6 sm:bottom-[5.75rem] ${
        isDay
          ? "bg-[#121212] p-0.5 ring-2 ring-white/25"
          : "bg-white p-1 ring-2 ring-[#2596BE]"
      }`}
    >
      {/* Tooltip en escritorio */}
      <span className="pointer-events-none absolute right-16 hidden translate-x-1 whitespace-nowrap rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground opacity-0 shadow-md ring-1 ring-white/10 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        {nextLabel}
      </span>

      <Image
        src={targetLogo}
        alt={nextLabel}
        width={52}
        height={52}
        className={
          isDay
            ? "h-full w-full rounded-full object-contain"
            : "h-full w-full object-contain"
        }
      />
    </button>
  );
}
