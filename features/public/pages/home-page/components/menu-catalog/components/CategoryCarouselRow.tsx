"use client";

import { useRef } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Div } from "@/components/motion";
import { MenuCard } from "@/features/public/components/menu-card/MenuCard";
import type { MenuItem } from "@/types";

interface CategoryCarouselRowProps {
  id?: string;
  title: string;
  items: MenuItem[];
  getItemQuantity: (itemId: string) => number;
  onAdd: (item: MenuItem) => void;
  onDecrement: (itemId: string) => void;
}

export function CategoryCarouselRow({
  id,
  title,
  items,
  getItemQuantity,
  onAdd,
  onDecrement,
}: CategoryCarouselRowProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (items.length === 0) return null;

  const scrollByCards = (direction: "prev" | "next") => {
    const el = scrollerRef.current;
    if (!el) return;
    const distance = Math.max(320, el.clientWidth * 0.78);
    el.scrollBy({
      left: direction === "next" ? distance : -distance,
      behavior: "smooth",
    });
  };

  return (
    <Div id={id} preset="fade-up" distance={30} duration={0.68} className="scroll-mt-24 space-y-4">
      {/* Encabezado: Título + línea divisoria + controles discretos */}
      <div className="flex items-center gap-4">
        <h3 className="shrink-0 font-display text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
          {title}
        </h3>

        <span aria-hidden="true" className="h-px flex-1 bg-border" />

        <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
          <button
            type="button"
            onClick={() => scrollByCards("prev")}
            aria-label={`Anterior en ${title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-cta hover:text-cta"
          >
            <FiChevronLeft aria-hidden="true" className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards("next")}
            aria-label={`Siguiente en ${title}`}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-cta hover:text-cta"
          >
            <FiChevronRight aria-hidden="true" className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Carrusel horizontal deslizable */}
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, index) => (
          <Div
            key={`${title}-${item.id}`}
            preset="fade-up"
            distance={24}
            duration={0.6}
            delay={Math.min(index * 0.08, 0.28)}
            amount={0.05}
            className="w-[310px] shrink-0 snap-start sm:w-[360px]"
          >
            <MenuCard
              item={item}
              quantity={getItemQuantity(item.id)}
              onAdd={onAdd}
              onDecrement={onDecrement}
            />
          </Div>
        ))}
      </div>
    </Div>
  );
}
