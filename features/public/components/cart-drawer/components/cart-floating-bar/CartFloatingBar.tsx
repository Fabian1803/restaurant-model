"use client";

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
    <div className="fixed right-22 bottom-5 left-4 z-40 sm:right-auto sm:bottom-6 sm:left-1/2 sm:w-full sm:max-w-md sm:-translate-x-1/2">
      <button
        type="button"
        onClick={onOpen}
        className="flex h-14 w-full items-center justify-between gap-2 rounded-2xl bg-cta px-4 text-cta-foreground shadow-xl ring-1 ring-black/10 transition-all hover:bg-cta-hover active:scale-[0.99] sm:px-5"
      >
        <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-accent px-2 text-xs font-extrabold text-accent-foreground">
            {totalItems}
          </span>
          <span className="truncate text-sm font-bold">
            Ver pedido · WhatsApp
          </span>
        </div>
        <span className="shrink-0 text-sm font-extrabold">
          {formatPrice(subtotal)}
        </span>
      </button>
    </div>
  );
}
