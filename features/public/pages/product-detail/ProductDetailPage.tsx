"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { getOptionGroupsForItem } from "@/features/public/data/menu-data";
import { useMenuStore } from "@/features/public/store";
import type { MenuItem } from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";
import {
  OptionGroupSection,
  ProductBottomBar,
  ProductDetailHeader,
} from "./components";
import { useProductForm } from "./hooks/useProductForm";

interface ProductDetailPageProps {
  item: MenuItem;
}

export function ProductDetailPage({ item }: ProductDetailPageProps) {
  const router = useRouter();
  const { shift, setShift, addCustomizedItem, openCart } = useMenuStore();
  const optionGroups = getOptionGroupsForItem(item);

  // Sincroniza el tema Día/Noche si el usuario entra directo por URL a un plato del otro turno
  useEffect(() => {
    if (shift !== item.shift) {
      setShift(item.shift);
    }
  }, [item.shift, shift, setShift]);

  const form = useProductForm(item, optionGroups);

  const discountPercent =
    item.originalPrice && item.originalPrice > item.price
      ? Math.round(
          ((item.originalPrice - item.price) / item.originalPrice) * 100
        )
      : null;

  const handleSubmit = () => {
    if (!form.isFormValid) {
      form.setShowValidationErrors(true);
      const firstMissingId = form.missingRequiredGroupIds[0];
      if (firstMissingId) {
        const target = document.getElementById(
          `option-group-${firstMissingId}`
        );
        target?.scrollIntoView({ behavior: "smooth", block: "center" });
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
    <div className="min-h-screen bg-surface text-foreground pb-28">
      {/* Header dedicado: [< Volver] — [Logo] — [Cesta] */}
      <ProductDetailHeader />

      {/* Contenido central del panel de producto */}
      <div className="mx-auto max-w-3xl">
        {/* Imagen principal del plato arriba */}
        <div className="relative h-64 w-full overflow-hidden bg-background sm:mt-6 sm:h-80 sm:rounded-3xl sm:border sm:border-border">
          <Image
            src={item.image}
            alt={item.name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />

          {discountPercent && (
            <span className="absolute top-3 left-3 rounded-lg bg-accent px-2.5 py-1 text-xs font-extrabold text-accent-foreground shadow-sm">
              -{discountPercent}%
            </span>
          )}
        </div>

        {/* Información del plato + formulario */}
        <div className="space-y-6 px-4 pt-6 sm:px-0">
          {/* Título, descripción y precio base */}
          <div className="border-b border-border pb-5">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {item.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {item.description}
            </p>
            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="font-display text-xl font-extrabold text-foreground">
                {formatPrice(item.price)}
              </span>
              {item.originalPrice && (
                <span className="text-sm font-medium text-muted-foreground line-through">
                  {formatPrice(item.originalPrice)}
                </span>
              )}
              {item.serves && (
                <span className="text-xs font-medium text-muted-foreground">
                  · {item.serves}
                </span>
              )}
            </div>
          </div>

          {/* Grupos de personalización (obligatorios y opcionales) */}
          <div className="space-y-4">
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
          </div>

          {/* Instrucciones especiales */}
          <section className="rounded-2xl border border-border bg-background/50 p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="special-instructions"
                className="font-display text-base font-extrabold text-foreground"
              >
                Instrucciones especiales
              </label>
              <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-bold text-muted-foreground">
                Opcional
              </span>
            </div>
            <textarea
              id="special-instructions"
              rows={3}
              value={form.specialInstructions}
              onChange={(e) => form.setSpecialInstructions(e.target.value)}
              placeholder="Ej. Sin cebolla, ají aparte, salsa extra..."
              className="mt-3 w-full resize-none rounded-xl border border-border bg-surface px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-cta focus:ring-2 focus:ring-cta/15 focus:outline-none"
            />
          </section>
        </div>
      </div>

      {/* Barra fija inferior con cantidad y total en vivo */}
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
