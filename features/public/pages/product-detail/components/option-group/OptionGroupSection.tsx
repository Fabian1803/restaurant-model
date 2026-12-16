"use client";

import type { MenuOptionGroup } from "@/features/public/types/menu";
import { OptionChoiceRow, OptionQuantityRow } from "./components";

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
      className={`scroll-mt-24 border-b border-border/70 py-6 transition-colors ${
        isMissingRequired ? "-mx-4 bg-red-500/[0.04] px-4 sm:mx-0 sm:rounded-xl sm:px-4" : ""
      }`}
    >
      {/* Cabecera limpia sin cajas */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-base font-extrabold tracking-tight text-foreground">
            {group.title}
          </h2>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {group.subtitle ? `${group.subtitle} · ` : ""}
            <span
              className={
                isMissingRequired
                  ? "font-semibold text-red-500"
                  : isCompleted
                    ? "font-semibold text-[#15803D] night:text-[#4ADE80]"
                    : ""
              }
            >
              {statusText}
            </span>
          </p>
        </div>

        <span
          className={`shrink-0 text-[11px] font-bold tracking-wider uppercase ${
            group.required
              ? isCompleted
                ? "text-[#15803D] night:text-[#4ADE80]"
                : isMissingRequired
                  ? "text-red-500"
                  : "text-cta"
              : "text-muted-foreground"
          }`}
        >
          {group.required ? (isCompleted ? "Listo" : "Obligatorio") : "Opcional"}
        </span>
      </div>

      {/* Lista directa con divisores finos */}
      <ul className="mt-3 divide-y divide-border/50">
        {group.options.map((option) => {
          const qty = getOptionQuantity(group.id, option.id);
          const isChecked = qty > 0;

          if (group.type === "quantity") {
            return (
              <OptionQuantityRow
                key={option.id}
                option={option}
                quantity={qty}
                onDecrement={() => onChangeQuantity(group, option.id, -1)}
                onIncrement={() => onChangeQuantity(group, option.id, 1)}
              />
            );
          }

          return (
            <OptionChoiceRow
              key={option.id}
              option={option}
              type={group.type}
              isChecked={isChecked}
              disabled={group.type === "multiple" && !isChecked && reachedMax}
              onSelect={() =>
                group.type === "single"
                  ? onSelectSingle(group.id, option.id)
                  : onToggleMultiple(group, option.id)
              }
            />
          );
        })}
      </ul>
    </section>
  );
}
