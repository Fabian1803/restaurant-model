"use client";

import { FiMinus, FiPlus } from "react-icons/fi";
import type { MenuOptionItem } from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";

interface OptionQuantityRowProps {
  option: MenuOptionItem;
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
}

export function OptionQuantityRow({
  option,
  quantity,
  onDecrement,
  onIncrement,
}: OptionQuantityRowProps) {
  return (
    <li className="flex items-center justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p
          className={`text-sm ${
            quantity > 0
              ? "font-semibold text-foreground"
              : "font-medium text-foreground/90"
          }`}
        >
          {option.label}
        </p>
        {option.price && option.price > 0 && (
          <p className="mt-0.5 text-xs font-medium text-muted-foreground">
            +{formatPrice(option.price)}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          disabled={quantity === 0}
          onClick={onDecrement}
          aria-label={`Restar ${option.label}`}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-cta disabled:opacity-30"
        >
          <FiMinus className="h-3.5 w-3.5" />
        </button>

        <span className="w-4 text-center font-mono text-sm font-bold text-foreground">
          {quantity}
        </span>

        <button
          type="button"
          onClick={onIncrement}
          aria-label={`Sumar ${option.label}`}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-cta text-cta-foreground transition-colors hover:bg-cta-hover"
        >
          <FiPlus className="h-3.5 w-3.5" />
        </button>
      </div>
    </li>
  );
}
