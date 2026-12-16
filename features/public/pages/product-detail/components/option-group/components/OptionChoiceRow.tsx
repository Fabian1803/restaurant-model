"use client";

import { FiCheck } from "react-icons/fi";
import type {
  MenuOptionItem,
  OptionSelectionType,
} from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";

interface OptionChoiceRowProps {
  option: MenuOptionItem;
  type: Exclude<OptionSelectionType, "quantity">;
  isChecked: boolean;
  disabled: boolean;
  onSelect: () => void;
}

export function OptionChoiceRow({
  option,
  type,
  isChecked,
  disabled,
  onSelect,
}: OptionChoiceRowProps) {
  return (
    <li>
      <button
        type="button"
        disabled={disabled}
        onClick={onSelect}
        className="flex w-full items-center justify-between gap-4 py-3.5 text-left transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <div className="min-w-0">
          <p
            className={`text-sm transition-colors ${
              isChecked
                ? "font-semibold text-foreground"
                : "font-medium text-foreground/90"
            }`}
          >
            {option.label}
          </p>
          {option.price && option.price > 0 && (
            <p className="mt-0.5 text-xs font-medium text-muted-foreground">
              +{formatPrice(option.price)}
            </p>
          )}
        </div>

        {type === "single" ? (
          <span
            aria-hidden="true"
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
              isChecked
                ? "border-cta bg-cta"
                : "border-muted-foreground/40 bg-transparent"
            }`}
          >
            {isChecked && (
              <span className="h-2 w-2 rounded-full bg-cta-foreground" />
            )}
          </span>
        ) : (
          <span
            aria-hidden="true"
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
              isChecked
                ? "border-cta bg-cta text-cta-foreground"
                : "border-muted-foreground/40 bg-transparent"
            }`}
          >
            {isChecked && <FiCheck className="h-3.5 w-3.5 stroke-[3]" />}
          </span>
        )}
      </button>
    </li>
  );
}
