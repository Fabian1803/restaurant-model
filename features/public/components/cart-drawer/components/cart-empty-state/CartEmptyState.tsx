"use client";

import { FiShoppingBag } from "react-icons/fi";

interface CartEmptyStateProps {
  onExplore: () => void;
}

export function CartEmptyState({ onExplore }: CartEmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background px-6 py-12 text-center">
      <FiShoppingBag className="h-10 w-10 text-muted-foreground" />
      <p className="mt-3 text-base font-bold">Tu cesta está vacía</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Agrega platos de la carta y envíalos en un toque.
      </p>
      <button
        type="button"
        onClick={onExplore}
        className="mt-5 rounded-xl bg-cta px-4 py-2 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta-hover"
      >
        Explorar la carta
      </button>
    </div>
  );
}
