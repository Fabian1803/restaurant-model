"use client";

import Image from "next/image";
import { STORE_ORDER, STORES_DATA } from "@/data";
import type { ShiftMode } from "@/types";

interface ShiftFloatingButtonProps {
  shift: ShiftMode;
  onSelectShift: (mode: ShiftMode) => void;
}

export function ShiftFloatingButton({
  shift,
  onSelectShift,
}: ShiftFloatingButtonProps) {
  const otherStores = STORE_ORDER.filter((storeId) => storeId !== shift);

  return (
    <div
      aria-label="Cambiar de restaurante"
      className="fixed right-4 bottom-[5.5rem] z-40 flex flex-col gap-2.5 sm:right-6 sm:bottom-[5.75rem]"
    >
      {otherStores.map((storeId) => {
        const target = STORES_DATA[storeId];
        const label = `Cambiar a ${target.brandName} (${target.shortLabel})`;

        return (
          <button
            key={storeId}
            type="button"
            onClick={() => onSelectShift(storeId)}
            aria-label={label}
            title={label}
            className={`group relative flex h-13 w-13 items-center justify-center rounded-full shadow-lg shadow-black/25 transition-all duration-200 hover:scale-105 active:scale-95 ${target.theme.switcherBadgeClass}`}
          >
            {/* Tooltip en escritorio */}
            <span className="pointer-events-none absolute right-15 hidden translate-x-1 whitespace-nowrap rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground opacity-0 shadow-md ring-1 ring-white/10 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
              {label}
            </span>

            <Image
              src={target.logo}
              alt={target.brandName}
              width={target.logoWidth}
              height={target.logoHeight}
              className={
                target.theme.logoRounded
                  ? "h-full w-full rounded-full object-contain"
                  : "h-full w-full object-contain"
              }
            />
          </button>
        );
      })}
    </div>
  );
}
