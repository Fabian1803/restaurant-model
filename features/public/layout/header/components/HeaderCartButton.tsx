"use client";

import { FiShoppingBag } from "react-icons/fi";
import { useMenuStore } from "@/features/public/context/menu-store";
import { formatPrice } from "@/features/public/utils/whatsapp";

export function HeaderCartButton() {
  const { totalItems, subtotal, openCart } = useMenuStore();

  return (
    <button
      type="button"
      onClick={openCart}
      aria-label={
        totalItems > 0
          ? `Abrir tu pedido con ${totalItems} platos (${formatPrice(subtotal)})`
          : "Abrir tu pedido"
      }
      className="group relative flex h-10 shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm font-semibold text-foreground shadow-2xs transition-all duration-200 hover:border-cta hover:shadow-sm active:scale-95"
    >
      <span className="relative flex items-center justify-center">
        <FiShoppingBag
          aria-hidden="true"
          className="h-4.5 w-4.5 text-foreground transition-colors group-hover:text-cta"
        />
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-cta px-1 text-[10px] font-bold text-cta-foreground shadow-xs">
            {totalItems}
          </span>
        )}
      </span>

      <span className="hidden text-sm font-semibold sm:inline">
        {totalItems > 0 ? formatPrice(subtotal) : "Mi pedido"}
      </span>
    </button>
  );
}
