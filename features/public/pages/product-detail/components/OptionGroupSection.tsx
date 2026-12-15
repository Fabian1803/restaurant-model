"use client";

import { FiCheck, FiMinus, FiPlus } from "react-icons/fi";
import type { MenuOptionGroup } from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";

interface OptionGroupSectionProps {
  group: MenuOptionGroup;
  selectedCount: number;
  isMissingRequired: boolean;
  getOptionQuantity: (groupId: string, optionId: string) => number;
  onSelectSingle: (groupId: string, optionId: string) => void;
  onToggleMultiple: (group: MenuOptionGroup, optionId: string) => void;
  onChangeQuantity: (
    group: MenuOptionGroup,
    optionId: string,
    delta: number
  ) => void;
}

export function OptionGroupSection({
  group,
  selectedCount,
  isMissingRequired,
  getOptionQuantity,
  onSelectSingle,
  onToggleMultiple,
  onChangeQuantity,
}: OptionGroupSectionProps) {
  const minRequired = group.minSelect ?? (group.required ? 1 : 0);
  const isCompleted = group.required && selectedCount >= minRequired;
  const reachedMax =
    group.maxSelect !== undefined && selectedCount >= group.maxSelect;

  const statusText = group.required
    ? isCompleted
      ? `${selectedCount} ${selectedCount === 1 ? "seleccionado" : "seleccionados"} · Listo`
      : `${selectedCount} seleccionados · Pendiente`
    : selectedCount > 0
      ? `${selectedCount} ${selectedCount === 1 ? "seleccionado" : "seleccionados"}`
      : "0 seleccionados · Sin seleccionar";

  return (
    <section
      id={`option-group-${group.id}`}
      className={`scroll-mt-24 rounded-2xl border p-4 transition-colors sm:p-5 ${
        isMissingRequired
          ? "border-red-500/70 bg-red-500/[0.04] ring-1 ring-red-500/20"
          : "border-border bg-background/50"
      }`}
    >
      {/* Cabecera del grupo */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-extrabold text-foreground sm:text-lg">
            {group.title}
          </h2>
          {group.subtitle && (
            <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
              {group.subtitle}
            </p>
          )}
        </div>

        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
            group.required
              ? isCompleted
                ? "bg-[#25D366]/15 text-[#15803D] night:text-[#4ADE80]"
                : "bg-accent text-accent-foreground"
              : "border border-border bg-surface text-muted-foreground"
          }`}
        >
          {group.required ? (isCompleted ? "Listo" : "Obligatorio") : "Opcional"}
        </span>
      </div>

      {/* Línea de estado (Selecciona 1 · 0 seleccionados · Pendiente) */}
      <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
        {group.type === "single" && (
          <span className="font-semibold text-foreground/80">Selecciona 1</span>
        )}
        <span
          className={`font-medium ${
            isMissingRequired
              ? "text-red-600 night:text-red-400"
              : isCompleted
                ? "text-[#15803D] night:text-[#4ADE80]"
                : "text-muted-foreground"
          }`}
        >
          {group.type === "single" ? `· ${statusText}` : statusText}
        </span>
      </div>

      {/* Lista de opciones según tipo */}
      <ul className="mt-4 divide-y divide-border/70 rounded-xl border border-border bg-surface">
        {group.options.map((option) => {
          const qty = getOptionQuantity(group.id, option.id);
          const isChecked = qty > 0;
          const isDisabledMultiple =
            group.type === "multiple" && !isChecked && reachedMax;

          if (group.type === "quantity") {
            return (
              <li
                key={option.id}
                className="flex items-center justify-between gap-3 px-4 py-3.5"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {option.label}
                  </p>
                  {option.price && option.price > 0 && (
                    <p className="mt-0.5 text-xs font-semibold text-secondary night:text-accent">
                      +{formatPrice(option.price)}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    disabled={qty === 0}
                    onClick={() => onChangeQuantity(group, option.id, -1)}
                    aria-label={`Restar ${option.label}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-cta disabled:opacity-35"
                  >
                    <FiMinus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-5 text-center text-sm font-bold text-foreground">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(group, option.id, 1)}
                    aria-label={`Sumar ${option.label}`}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-cta text-cta-foreground transition-colors hover:bg-cta-hover"
                  >
                    <FiPlus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </li>
            );
          }

          return (
            <li key={option.id}>
              <button
                type="button"
                disabled={isDisabledMultiple}
                onClick={() =>
                  group.type === "single"
                    ? onSelectSingle(group.id, option.id)
                    : onToggleMultiple(group, option.id)
                }
                className={`flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-background/60 disabled:cursor-not-allowed disabled:opacity-45 ${
                  isChecked ? "bg-cta/[0.04]" : ""
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {option.label}
                  </p>
                  {option.price && option.price > 0 && (
                    <p className="mt-0.5 text-xs font-semibold text-secondary night:text-accent">
                      +{formatPrice(option.price)}
                    </p>
                  )}
                </div>

                {/* Indicador Radio (single) o Checkbox (multiple) */}
                {group.type === "single" ? (
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                      isChecked
                        ? "border-cta bg-cta"
                        : "border-muted-foreground/45 bg-surface"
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
                        : "border-muted-foreground/45 bg-surface"
                    }`}
                  >
                    {isChecked && <FiCheck className="h-3.5 w-3.5 stroke-[3]" />}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
