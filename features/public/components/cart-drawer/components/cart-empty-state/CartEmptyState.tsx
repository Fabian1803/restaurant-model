"use client";

import { FiShoppingBag } from "react-icons/fi";

interface CartEmptyStateProps {
  onExplore: () => void;
}

export function CartEmptyState({ onExplore }: CartEmptyStateProps) {
  return (
    <div className="flex h-full min-h-[55vh] flex-col items-center justify-center px-6 text-center">
      <FiShoppingBag
        aria-hidden="true"
        className="h-9 w-9 text-muted-foreground/50"
      />
      <p className="mt-4 text-base font-semibold text-foreground">
        Aún no tienes platos en tu pedido
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        Agrega tus platos favoritos para empezar tu pedido.
      </p>
      <button
        type="button"
        onClick={onExplore}
        className="mt-5 text-sm font-semibold text-foreground underline decoration-foreground/60 underline-offset-4 transition-colors hover:text-cta hover:decoration-cta"
      >
        Seguir explorando
      </button>
    </div>
  );
}
