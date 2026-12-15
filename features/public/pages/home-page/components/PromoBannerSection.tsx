"use client";

import Image from "next/image";
import { Div } from "@/components/motion";
import { useMenuStore } from "@/features/public/store";

export function PromoBannerSection() {
  const { shiftContent, activeCategory, setActiveCategory } = useMenuStore();

  const handleSelectHighlight = (categoryId: string) => {
    setActiveCategory(categoryId);
    const menuSection = document.getElementById("carta");
    menuSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      aria-label="Accesos rápidos de la carta"
      className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-wrap justify-center gap-4">
        {shiftContent.highlights.map((highlight, index) => {
          const isActive = activeCategory === highlight.categoryId;

          return (
            <Div
              key={highlight.id}
              preset="fade-up"
              delay={index * 0.06}
              duration={0.4}
            >
              <button
                type="button"
                onClick={() => handleSelectHighlight(highlight.categoryId)}
                /* Cambia `w-36` (ancho) y `h-36` (alto) del cuadro directamente */
                className={`group flex h-36 w-36 flex-col items-center justify-center gap-2.5 rounded-2xl border bg-surface p-3 text-center shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                  isActive
                    ? "border-cta ring-2 ring-cta/20"
                    : "border-border hover:border-secondary/60"
                }`}
              >
                {/* Cambia `size-16` para agrandar o achicar la imagen (ej: size-20, size-24) */}
                <div className="relative size-16 overflow-hidden rounded-full bg-background ring-1 ring-border/70">
                  <Image
                    src={highlight.image}
                    alt={highlight.title}
                    fill
                    sizes="96px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <span className="font-display text-xs font-bold leading-tight text-foreground">
                  {highlight.title}
                </span>
              </button>
            </Div>
          );
        })}
      </div>
    </section>
  );
}
