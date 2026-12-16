"use client";

import { FiMinus, FiPlus } from "react-icons/fi";

interface QuantityControlProps {
  quantity: number;
  itemName: string;
  onAdd: () => void;
  onDecrement: () => void;
  variant?: "overlay" | "inline";
}

export function QuantityControl({
  quantity,
  itemName,
  onAdd,
  onDecrement,
  variant = "inline",
}: QuantityControlProps) {
  if (variant === "overlay" && quantity === 0) {
    return (
      <button
        type="button"
        onClick={onAdd}
        aria-label={`Agregar ${itemName} a tu pedido`}
        className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-cta text-cta-foreground shadow-md transition-all hover:scale-105 hover:bg-cta-hover active:scale-95"
      >
        <FiPlus className="h-4 w-4 stroke-[2.5]" />
      </button>
    );
  }

  if (variant === "overlay") {
    return (
      <div className="absolute right-2 bottom-2 left-2 flex items-center justify-between rounded-full bg-surface/95 p-0.5 shadow-md ring-1 ring-border backdrop-blur-xs">
        <button
          type="button"
          onClick={onDecrement}
          aria-label={`Quitar uno de ${itemName}`}
          className="flex h-7 w-7 items-center justify-center rounded-full text-foreground transition-colors hover:bg-cta hover:text-cta-foreground"
        >
          <FiMinus className="h-3.5 w-3.5 stroke-[2.5]" />
        </button>
        <span className="text-xs font-extrabold text-foreground">
          {quantity}
        </span>
        <button
          type="button"
          onClick={onAdd}
          aria-label={`Agregar uno más de ${itemName}`}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-cta text-cta-foreground transition-colors hover:bg-cta-hover"
        >
          <FiPlus className="h-3.5 w-3.5 stroke-[2.5]" />
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5">
      <button
        type="button"
        onClick={onDecrement}
        aria-label={`Quitar uno de ${itemName}`}
        className="flex h-7 w-7 items-center justify-center rounded-lg border border-border bg-surface text-foreground transition-colors hover:border-cta"
      >
        <FiMinus className="h-3.5 w-3.5" />
      </button>
      <span className="w-6 text-center text-sm font-bold">{quantity}</span>
      <button
        type="button"
        onClick={onAdd}
        aria-label={`Agregar uno más de ${itemName}`}
        className="flex h-7 w-7 items-center justify-center rounded-lg bg-cta text-cta-foreground transition-colors hover:bg-cta-hover"
      >
        <FiPlus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
