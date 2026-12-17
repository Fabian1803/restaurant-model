"use client";

import { STORE_ORDER, STORES_DATA } from "@/data";
import { useMenuStore } from "@/features/public/store";

export function FooterNavigation() {
  const { shift, toggleShift, openCart, totalItems } = useMenuStore();
  const nextIndex = (STORE_ORDER.indexOf(shift) + 1) % STORE_ORDER.length;
  const nextStore = STORES_DATA[STORE_ORDER[nextIndex]];

  return (
    <div className="lg:col-span-2">
      <h3 className="font-display text-[11px] font-bold tracking-widest text-primary-foreground/55 uppercase">
        Navegación
      </h3>

      <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
        <li>
          <a href="#" className="transition-colors hover:text-white">
            Inicio
          </a>
        </li>
        <li>
          <a href="#carta" className="transition-colors hover:text-white">
            Nuestra carta
          </a>
        </li>
        <li>
          <button
            type="button"
            onClick={toggleShift}
            className="text-left transition-colors hover:text-white"
          >
            Ver {nextStore.shortLabel}
          </button>
        </li>
        <li>
          <button
            type="button"
            onClick={openCart}
            className="text-left transition-colors hover:text-white"
          >
            Mi pedido{totalItems > 0 ? ` (${totalItems})` : ""}
          </button>
        </li>
      </ul>
    </div>
  );
}
