"use client";

import { useMemo } from "react";
import { Div, H2, P } from "@/components/motion";
import { MenuCard } from "@/features/public/components/menu-card/MenuCard";
import { useMenuStore } from "@/features/public/store";

export function MenuCatalogSection() {
  const {
    shift,
    shiftContent,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    getItemQuantity,
    addItem,
    decrementItem,
  } = useMenuStore();

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return shiftContent.items.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.categoryId === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [shiftContent.items, activeCategory, searchQuery]);

  return (
    <section
      id="carta"
      className="mx-auto mt-12 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <H2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {shift === "day" ? "Nuestra Carta Marina" : "Carta Nocturna"}
          </H2>
          <P delay={0.06} className="mt-1 text-sm text-muted-foreground">
            Escoge tus platos favoritos y envía el pedido listo por WhatsApp.
          </P>
        </div>
        <span className="shrink-0 text-xs font-semibold text-muted-foreground">
          {filteredItems.length}{" "}
          {filteredItems.length === 1 ? "plato" : "platos"}
        </span>
      </div>

      {/* Chips de categorías */}
      <Div delay={0.08} className="mt-5 flex gap-2 overflow-x-auto pb-1">
        {shiftContent.categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                isActive
                  ? "border-cta bg-cta text-cta-foreground shadow-xs"
                  : "border-border bg-surface text-foreground hover:border-secondary"
              }`}
            >
              <span aria-hidden="true">{category.emoji}</span>
              <span>{category.label}</span>
            </button>
          );
        })}
      </Div>

      {/* Grid responsivo para tarjetas horizontales */}
      {filteredItems.length === 0 ? (
        <Div
          preset="fade"
          className="mt-8 rounded-2xl border border-dashed border-border bg-surface px-6 py-12 text-center"
        >
          <p className="text-base font-bold text-foreground">
            No encontramos platos con &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Prueba con otro nombre o vuelve a ver toda la carta del turno.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("all");
            }}
            className="mt-4 rounded-xl bg-cta px-4 py-2 text-sm font-semibold text-cta-foreground hover:bg-cta-hover"
          >
            Mostrar toda la carta
          </button>
        </Div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, index) => (
            <Div
              key={item.id}
              preset="fade-up"
              distance={14}
              duration={0.38}
              delay={Math.min(index * 0.04, 0.24)}
            >
              <MenuCard
                item={item}
                quantity={getItemQuantity(item.id)}
                onAdd={addItem}
                onDecrement={decrementItem}
              />
            </Div>
          ))}
        </div>
      )}
    </section>
  );
}
