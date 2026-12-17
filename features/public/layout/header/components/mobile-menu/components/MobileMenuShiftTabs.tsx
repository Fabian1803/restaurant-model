"use client";

import { STORE_ORDER, STORES_DATA } from "@/data";
import type { ShiftMode } from "@/types";

interface MobileMenuShiftTabsProps {
  shift: ShiftMode;
  onSelectShift: (shift: ShiftMode) => void;
}

export function MobileMenuShiftTabs({
  shift,
  onSelectShift,
}: MobileMenuShiftTabsProps) {
  return (
    <div className="grid grid-cols-3 border-b border-border/70 px-4 pt-3">
      {STORE_ORDER.map((storeId) => {
        const store = STORES_DATA[storeId];
        const isActive = shift === storeId;

        return (
          <button
            key={storeId}
            type="button"
            onClick={() => onSelectShift(storeId)}
            className={`relative flex items-center justify-center pb-3 text-xs font-semibold transition-colors ${
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <span>{store.shortLabel}</span>
            {isActive && (
              <span className="absolute right-1 bottom-0 left-1 h-0.5 bg-cta" />
            )}
          </button>
        );
      })}
    </div>
  );
}
