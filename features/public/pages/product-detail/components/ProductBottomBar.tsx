"use client";

import { FiMinus, FiPlus } from "react-icons/fi";
import { formatPrice } from "@/features/public/utils/whatsapp";

interface ProductBottomBarProps {
  dishQuantity: number;
  grandTotal: number;
  pendingRequiredCount: number;
  onDecreaseQuantity: () => void;
  onIncreaseQuantity: () => void;
  onSubmit: () => void;
}

export function ProductBottomBar({
  dishQuantity,
  grandTotal,
  pendingRequiredCount,
  onDecreaseQuantity,
  onIncreaseQuantity,
  onSubmit,
}: ProductBottomBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Contador de platos */}
        <div className="flex items-center gap-2 rounded-xl border border-border bg-background p-1">
          <button
            type="button"
            disabled={dishQuantity <= 1}
            onClick={onDecreaseQuantity}
            aria-label="Disminuir cantidad"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-foreground transition-colors hover:border-cta disabled:opacity-40"
          >
            <FiMinus className="h-4 w-4" />
          </button>
          <span className="min-w-6 text-center font-display text-sm font-extrabold text-foreground">
            {dishQuantity}
          </span>
          <button
            type="button"
            onClick={onIncreaseQuantity}
            aria-label="Aumentar cantidad"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-foreground transition-colors hover:bg-cta hover:text-cta-foreground"
          >
            <FiPlus className="h-4 w-4" />
          </button>
        </div>

        {/* Botón principal agregar a la cesta */}
        <button
          type="button"
          onClick={onSubmit}
          className="flex h-12 flex-1 items-center justify-between rounded-xl bg-cta px-5 text-sm font-bold text-cta-foreground shadow-sm transition-colors hover:bg-cta-hover active:scale-[0.99]"
        >
          <span>
            {pendingRequiredCount > 0
              ? `Faltan ${pendingRequiredCount} ${pendingRequiredCount === 1 ? "obligatorio" : "obligatorios"}`
              : "Agregar al pedido"}
          </span>
          <span className="font-display text-base font-extrabold">
            {formatPrice(grandTotal)}
          </span>
        </button>
      </div>
    </div>
  );
}
