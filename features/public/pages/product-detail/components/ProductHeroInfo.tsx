import Image from "next/image";
import type { MenuItem } from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";

interface ProductHeroInfoProps {
  item: MenuItem;
}

export function ProductHeroInfo({ item }: ProductHeroInfoProps) {
  const discountPercent =
    item.originalPrice && item.originalPrice > item.price
      ? Math.round(
          ((item.originalPrice - item.price) / item.originalPrice) * 100
        )
      : null;

  return (
    <div>
      {/* Imagen del plato */}
      <div className="relative h-64 w-full overflow-hidden bg-background sm:mt-6 sm:h-80 sm:rounded-2xl">
        <Image
          src={item.image}
          alt={item.name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 768px"
          className="object-cover"
        />

        {discountPercent && (
          <span className="absolute top-3 left-3 rounded-lg bg-accent px-2.5 py-0.5 text-xs font-extrabold text-accent-foreground shadow-xs">
            -{discountPercent}%
          </span>
        )}
      </div>

      {/* Título, descripción y precio */}
      <div className="border-b border-border/70 px-4 pt-6 pb-6 sm:px-0">
        <h1 className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          {item.name}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
          {item.description}
        </p>

        <div className="mt-4 flex items-baseline gap-2.5">
          <span className="font-display text-xl font-extrabold tabular-nums text-foreground">
            {formatPrice(item.price)}
          </span>
          {item.originalPrice && (
            <span className="text-sm font-medium text-muted-foreground line-through">
              {formatPrice(item.originalPrice)}
            </span>
          )}
          {item.serves && (
            <span className="text-xs text-muted-foreground">
              · {item.serves}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
