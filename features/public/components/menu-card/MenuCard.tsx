"use client";

import Image from "next/image";
import Link from "next/link";
import type { MenuItem } from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";
import { QuantityControl } from "./components/quantity-control/QuantityControl";

interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
  className?: string;
}

export function MenuCard({
  item,
  quantity,
  onAdd,
  onDecrement,
  className = "",
}: MenuCardProps) {
  const isSelected = quantity > 0;
  const discountPercent =
    item.originalPrice && item.originalPrice > item.price
      ? Math.round(
          ((item.originalPrice - item.price) / item.originalPrice) * 100
        )
      : null;

  return (
    <article
      className={`group relative flex h-40 max-h-40 overflow-hidden rounded-2xl border bg-surface shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
        isSelected
          ? "border-cta ring-1 ring-cta/25"
          : "border-border hover:border-secondary/60"
      } ${className}`}
    >
      {/* Enlace a la pantalla completa del plato (/plato/[slug]) */}
      <Link
        href={`/plato/${item.slug}`}
        className="flex min-w-0 flex-1 items-stretch"
      >
        {/* Izquierda: Texto (ocupa todo el ancho libre) */}
        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-4">
          <div className="min-w-0">
            <h3 className="line-clamp-2 font-display text-sm font-bold leading-snug text-foreground sm:text-base">
              {item.name}
            </h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {item.description}
            </p>
          </div>

          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-display text-base font-extrabold tracking-tight text-foreground">
              {formatPrice(item.price)}
            </span>
            {item.originalPrice && (
              <span className="text-xs font-medium text-muted-foreground line-through">
                {formatPrice(item.originalPrice)}
              </span>
            )}
          </div>
        </div>

        {/* Derecha: Imagen (cambia solo `w-42` para ajustar el ancho de la foto) */}
        <div className="relative w-42 shrink-0 bg-background">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="180px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />

          {discountPercent && (
            <span className="absolute top-2 left-2 z-10 rounded-lg bg-accent px-2 py-0.5 text-[11px] font-extrabold text-accent-foreground shadow-sm">
              -{discountPercent}%
            </span>
          )}
        </div>
      </Link>

      {/* Control rápido superpuesto en la esquina inferior derecha de la foto */}
      <div className="pointer-events-none absolute top-0 right-0 bottom-0 w-42">
        <div className="pointer-events-auto">
          <QuantityControl
            variant="overlay"
            quantity={quantity}
            itemName={item.name}
            onAdd={() => onAdd(item)}
            onDecrement={() => onDecrement(item.id)}
          />
        </div>
      </div>
    </article>
  );
}
