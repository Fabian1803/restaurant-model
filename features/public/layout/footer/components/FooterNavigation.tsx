"use client";

import { useMenuStore } from "@/features/public/context/menu-store";

export function FooterNavigation() {
  const { shift, setShift, openCart, totalItems } = useMenuStore();

  return (
    <div className="lg:col-span-2">
      <h3 className="font-display text-xs font-bold tracking-widest text-primary-foreground/60 uppercase">
        Navegación
      </h3>

      <ul className="mt-4 space-y-2.5 text-sm text-primary-foreground/80">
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
            onClick={() => setShift(shift === "day" ? "night" : "day")}
            className="text-left transition-colors hover:text-white"
          >
            {shift === "day" ? "Ver carta Nocturna" : "Ver carta Marina"}
          </button>
        </li>
        <li>
          <button
            type="button"
            onClick={openCart}
            className="text-left transition-colors hover:text-white"
          >
            Mi pedido {totalItems > 0 ? `(${totalItems})` : ""}
          </button>
        </li>
      </ul>
    </div>
  );
}
