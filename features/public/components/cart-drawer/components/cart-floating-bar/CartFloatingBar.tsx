"use client";

import { FiChevronRight, FiShoppingBag } from "react-icons/fi";
import { formatPrice } from "@/features/public/utils/whatsapp";

interface CartFloatingBarProps {
  totalItems: number;
  subtotal: number;
  onOpen: () => void;
}

export function CartFloatingBar({
  totalItems,
  subtotal,
  onOpen,
}: CartFloatingBarProps) {
  return (
    <div className="fixed right-22 bottom-6 left-4 z-40 flex justify-start sm:right-auto sm:left-1/2 sm:-translate-x-1/2 sm:justify-center">
      <button
        type="button"
        onClick={onOpen}
        className="group flex h-11 w-full max-w-xs items-center justify-between gap-4 rounded-full bg-cta px-4 text-sm text-cta-foreground shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-cta-hover active:scale-[0.98] sm:w-auto sm:px-5"
      >
        <span className="inline-flex items-center gap-2 font-semibold">
          <FiShoppingBag aria-hidden="true" className="h-4 w-4" />
          <span>
            Tu pedido{" "}
            <span className="font-mono text-xs text-cta-foreground/80">
              ({totalItems})
            </span>
          </span>
        </span>

        <span className="inline-flex items-center gap-1 font-display font-extrabold tabular-nums">
          <span>{formatPrice(subtotal)}</span>
          <FiChevronRight
            aria-hidden="true"
            className="h-4 w-4 text-cta-foreground/80 transition-transform group-hover:translate-x-0.5"
          />
        </span>
      </button>
    </div>
  );
}
