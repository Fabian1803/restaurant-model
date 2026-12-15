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
    <div className="grid grid-cols-2 border-b border-border">
      <button
        type="button"
        onClick={() => onChange("delivery")}
        className={`relative flex items-center justify-center gap-2 pb-3 text-sm font-semibold transition-colors ${
          mode === "delivery"
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <FiTruck aria-hidden="true" className="h-4 w-4" />
        <span>Delivery</span>
        {mode === "delivery" && (
          <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-cta" />
        )}
      </button>

      <button
        type="button"
        onClick={() => onChange("pickup")}
        className={`relative flex items-center justify-center gap-2 pb-3 text-sm font-semibold transition-colors ${
          mode === "pickup"
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        <FiShoppingBag aria-hidden="true" className="h-4 w-4" />
        <span>Para llevar</span>
        {mode === "pickup" && (
          <span className="absolute right-0 bottom-0 left-0 h-0.5 bg-cta" />
        )}
      </button>
    </div>
  );
}
