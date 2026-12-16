"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getOptionGroupsForItem } from "@/features/public/data/menu-data";
import { useMenuStore } from "@/features/public/store";
import type { MenuItem } from "@/features/public/types/menu";
import {
  OptionGroupSection,
  ProductBottomBar,
  ProductDetailHeader,
  ProductHeroInfo,
  SpecialInstructionsField,
} from "./components";
import { useProductForm } from "./hooks/useProductForm";

interface ProductDetailPageProps {
  item: MenuItem;
}

export function ProductDetailPage({ item }: ProductDetailPageProps) {
  const router = useRouter();
  const { shift, setShift, addCustomizedItem, openCart } = useMenuStore();
  const optionGroups = getOptionGroupsForItem(item);

  useEffect(() => {
    if (shift !== item.shift) {
      setShift(item.shift);
    }
  }, [item.shift, shift, setShift]);

  const form = useProductForm(item, optionGroups);

  const handleSubmit = () => {
    if (!form.isFormValid) {
      form.setShowValidationErrors(true);
      const firstMissingId = form.missingRequiredGroupIds[0];
      if (firstMissingId) {
        document
          .getElementById(`option-group-${firstMissingId}`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    addCustomizedItem({
      item,
      quantity: form.dishQuantity,
      selectedOptions: form.selectedOptions,
      specialInstructions: form.specialInstructions,
    });

    openCart();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-surface pb-24 text-foreground">
      <ProductDetailHeader />

      <div className="mx-auto max-w-3xl sm:px-6">
        <ProductHeroInfo item={item} />

        <div className="px-4 sm:px-0">
          {optionGroups.map((group) => (
            <OptionGroupSection
              key={group.id}
              group={group}
              selectedCount={form.getGroupSelectedCount(group)}
              isMissingRequired={
                form.showValidationErrors &&
                form.missingRequiredGroupIds.includes(group.id)
              }
              getOptionQuantity={form.getOptionQuantity}
              onSelectSingle={form.selectSingleOption}
              onToggleMultiple={form.toggleMultipleOption}
              onChangeQuantity={form.changeOptionQuantity}
            />
          ))}

          <SpecialInstructionsField
            value={form.specialInstructions}
            onChange={form.setSpecialInstructions}
          />
        </div>
      </div>

      <ProductBottomBar
        dishQuantity={form.dishQuantity}
        grandTotal={form.grandTotal}
        pendingRequiredCount={form.missingRequiredGroupIds.length}
        onDecreaseQuantity={() =>
          form.setDishQuantity((prev) => Math.max(1, prev - 1))
        }
        onIncreaseQuantity={() => form.setDishQuantity((prev) => prev + 1)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
