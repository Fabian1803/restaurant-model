"use client";

import { FiShoppingBag, FiTruck } from "react-icons/fi";
import type { DeliveryMethod } from "@/features/public/types/menu";

interface DeliveryModeToggleProps {
  mode: DeliveryMethod;
  onChange: (mode: DeliveryMethod) => void;
}

export function DeliveryModeToggle({
  mode,
  onChange,
}: DeliveryModeToggleProps) {
  return (
    <div className="grid grid-cols-2 gap-2 rounded-2xl border border-border bg-background p-1">
      <button
        type="button"
        onClick={() => onChange("delivery")}
        className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all ${
          mode === "delivery"
            ? "bg-cta text-cta-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <FiTruck aria-hidden="true" className="h-4 w-4" />
        <span>Delivery</span>
      </button>

      <button
        type="button"
        onClick={() => onChange("pickup")}
        className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all ${
          mode === "pickup"
            ? "bg-cta text-cta-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <FiShoppingBag aria-hidden="true" className="h-4 w-4" />
        <span>Para llevar</span>
      </button>
    </div>
  );
}
