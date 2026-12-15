"use client";

import type { CartItem } from "@/features/public/types/menu";
import { CartItemRow } from "./components";

interface CartItemListProps {
  items: CartItem[];
  totalItems: number;
  onIncrement: (cartEntryId: string) => void;
  onDecrement: (cartEntryId: string) => void;
  onRemove: (cartEntryId: string) => void;
  onClear: () => void;
}

export function CartItemList({
  items,
  totalItems,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}: CartItemListProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
          Tu pedido ({totalItems})
        </h3>
        <button
          type="button"
          onClick={onClear}
          className="text-xs font-semibold text-cta hover:underline"
        >
          Vaciar
        </button>
      </div>

      <ul className="space-y-2.5">
        {items.map((entry) => (
          <CartItemRow
            key={entry.cartEntryId}
            entry={entry}
            onIncrement={onIncrement}
            onDecrement={onDecrement}
            onRemove={onRemove}
          />
        ))}
      </ul>
    </div>
  );
}
