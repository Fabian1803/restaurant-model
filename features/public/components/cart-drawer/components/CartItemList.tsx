"use client";

import { FiTrash2 } from "react-icons/fi";
import { QuantityControl } from "@/features/public/components/menu-card/components/quantity-control/QuantityControl";
import type { CartItem } from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";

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
          <li
            key={entry.cartEntryId}
            className="flex items-start justify-between gap-3 rounded-xl border border-border bg-background p-3"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-foreground">
                {entry.item.name}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {formatPrice(entry.unitPrice)} c/u ·{" "}
                <span className="font-semibold text-foreground">
                  {formatPrice(entry.unitPrice * entry.quantity)}
                </span>
              </p>

              {entry.selectedOptions.length > 0 && (
                <ul className="mt-1.5 space-y-0.5 text-[11px] text-muted-foreground">
                  {entry.selectedOptions.map((opt) => (
                    <li
                      key={`${opt.groupId}-${opt.optionId}`}
                      className="truncate"
                    >
                      • {opt.quantity > 1 ? `${opt.quantity}x ` : ""}
                      {opt.optionLabel}
                      {opt.unitPrice > 0 &&
                        ` (+${formatPrice(opt.unitPrice * opt.quantity)})`}
                    </li>
                  ))}
                </ul>
              )}

              {entry.specialInstructions && (
                <p className="mt-1 text-[11px] italic text-muted-foreground">
                  Nota: {entry.specialInstructions}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <QuantityControl
                variant="inline"
                quantity={entry.quantity}
                itemName={entry.item.name}
                onAdd={() => onIncrement(entry.cartEntryId)}
                onDecrement={() => onDecrement(entry.cartEntryId)}
              />
              <button
                type="button"
                onClick={() => onRemove(entry.cartEntryId)}
                aria-label={`Eliminar ${entry.item.name}`}
                className="ml-0.5 rounded-md p-1 text-muted-foreground transition-colors hover:text-cta"
              >
                <FiTrash2 className="h-4 w-4" />
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
