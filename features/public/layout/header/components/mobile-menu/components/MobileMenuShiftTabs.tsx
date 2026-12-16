"use client";

import { FiMoon, FiSun } from "react-icons/fi";
import type { ShiftMode } from "@/features/public/types/menu";

interface MobileMenuShiftTabsProps {
  shift: ShiftMode;
  onSelectShift: (shift: ShiftMode) => void;
}

export function MobileMenuShiftTabs({
  shift,
  onSelectShift,
}: MobileMenuShiftTabsProps) {
  return (
    <div className="grid grid-cols-2 border-b border-border/70 px-5 pt-3">
      <button
        type="button"
        onClick={() => onSelectShift("day")}
        className={`relative flex items-center justify-center gap-1.5 pb-3 text-xs font-semibold transition-colors ${
          shift === "day"
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <FiSun aria-hidden="true" className="h-3.5 w-3.5" />
        <span>Cevichería</span>
        {shift === "day" && (
          <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-cta" />
        )}
      </button>

      <button
        type="button"
        onClick={() => onSelectShift("night")}
        className={`relative flex items-center justify-center gap-1.5 pb-3 text-xs font-semibold transition-colors ${
          shift === "night"
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <FiMoon aria-hidden="true" className="h-3.5 w-3.5" />
        <span>Fast Food</span>
        {shift === "night" && (
          <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-cta" />
        )}
      </button>
    </div>
  );
}
