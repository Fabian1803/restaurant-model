"use client";

import { useMemo, useState } from "react";
import type {
  MenuItem,
  MenuOptionGroup,
  SelectedOptionSummary,
} from "@/features/public/types/menu";

/**
 * Estado por grupo:
 * - single / multiple -> array de optionIds seleccionados
 * - quantity -> mapa { [optionId]: cantidad }
 */
export type GroupSelectionMap = Record<string, Record<string, number>>;

export function useProductForm(item: MenuItem, groups: MenuOptionGroup[]) {
  const [selections, setSelections] = useState<GroupSelectionMap>({});
  const [dishQuantity, setDishQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [showValidationErrors, setShowValidationErrors] = useState(false);

  const getOptionQuantity = (groupId: string, optionId: string): number =>
    selections[groupId]?.[optionId] ?? 0;

  const getGroupSelectedCount = (group: MenuOptionGroup): number => {
    const groupMap = selections[group.id] ?? {};
    return Object.values(groupMap).reduce((sum, qty) => sum + qty, 0);
  };

  const selectSingleOption = (groupId: string, optionId: string) => {
    setSelections((prev) => ({
      ...prev,
      [groupId]: { [optionId]: 1 },
    }));
  };

  const toggleMultipleOption = (
    group: MenuOptionGroup,
    optionId: string
  ) => {
    setSelections((prev) => {
      const current = { ...(prev[group.id] ?? {}) };
      const isSelected = (current[optionId] ?? 0) > 0;

      if (isSelected) {
        delete current[optionId];
      } else {
        const currentCount = Object.values(current).reduce(
          (sum, qty) => sum + qty,
          0
        );
        if (group.maxSelect && currentCount >= group.maxSelect) {
          return prev;
        }
        current[optionId] = 1;
      }

      return { ...prev, [group.id]: current };
    });
  };

  const changeOptionQuantity = (
    group: MenuOptionGroup,
    optionId: string,
    delta: number
  ) => {
    setSelections((prev) => {
      const current = { ...(prev[group.id] ?? {}) };
      const nextQty = Math.max(0, (current[optionId] ?? 0) + delta);

      if (nextQty === 0) {
        delete current[optionId];
      } else {
        if (delta > 0 && group.maxSelect) {
          const totalCount = Object.values(current).reduce(
            (sum, qty) => sum + qty,
            0
          );
          if (totalCount >= group.maxSelect) return prev;
        }
        current[optionId] = nextQty;
      }

      return { ...prev, [group.id]: current };
    });
  };

  const selectedOptions = useMemo<SelectedOptionSummary[]>(() => {
    const summary: SelectedOptionSummary[] = [];

    for (const group of groups) {
      const groupMap = selections[group.id] ?? {};
      for (const option of group.options) {
        const qty = groupMap[option.id] ?? 0;
        if (qty > 0) {
          summary.push({
            groupId: group.id,
            groupTitle: group.title,
            optionId: option.id,
            optionLabel: option.label,
            quantity: qty,
            unitPrice: option.price ?? 0,
          });
        }
      }
    }

    return summary;
  }, [groups, selections]);

  const missingRequiredGroupIds = useMemo(() => {
    return groups
      .filter((group) => {
        if (!group.required) return false;
        const minRequired = group.minSelect ?? 1;
        const count = Object.values(selections[group.id] ?? {}).reduce(
          (sum, qty) => sum + qty,
          0
        );
        return count < minRequired;
      })
      .map((group) => group.id);
  }, [groups, selections]);

  const extrasUnitTotal = useMemo(
    () =>
      selectedOptions.reduce(
        (sum, opt) => sum + opt.unitPrice * opt.quantity,
        0
      ),
    [selectedOptions]
  );

  const unitTotal = item.price + extrasUnitTotal;
  const grandTotal = unitTotal * dishQuantity;

  return {
    dishQuantity,
    setDishQuantity,
    specialInstructions,
    setSpecialInstructions,
    showValidationErrors,
    setShowValidationErrors,
    getOptionQuantity,
    getGroupSelectedCount,
    selectSingleOption,
    toggleMultipleOption,
    changeOptionQuantity,
    selectedOptions,
    missingRequiredGroupIds,
    isFormValid: missingRequiredGroupIds.length === 0,
    unitTotal,
    grandTotal,
  };
}
