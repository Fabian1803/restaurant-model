"use client";

import { useMemo } from "react";
import { Div, H2, P } from "@/components/motion";
import { useMenuStore } from "@/features/public/store";
import { CategoryCarouselRow } from "./components/CategoryCarouselRow";

export function MenuCatalogSection() {
  const {
    shiftContent,
    searchQuery,
    setSearchQuery,
    getItemQuantity,
    addItem,
    decrementItem,
  } = useMenuStore();

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const sections = useMemo(() => {
    const queryFiltered = normalizedQuery
      ? shiftContent.items.filter(
          (item) =>
            item.name.toLowerCase().includes(normalizedQuery) ||
            item.description.toLowerCase().includes(normalizedQuery)
        )
      : shiftContent.items;

    if (normalizedQuery) {
      return queryFiltered.length > 0
        ? [
            {
              id: "search-results",
              title: `Resultados para "${searchQuery.trim()}"`,
              items: queryFiltered,
            },
          ]
        : [];
    }

    const specificCategories = shiftContent.categories.filter(
      (cat) => cat.id !== "all"
    );

    return [
      {
        id: "all",
        title: "Todos",
        items: queryFiltered,
      },
      ...specificCategories
        .map((cat) => ({
          id: cat.id,
          title: cat.label,
          items: queryFiltered.filter((item) => item.categoryId === cat.id),
        }))
        .filter((group) => group.items.length > 0),
    ];
  }, [shiftContent, normalizedQuery, searchQuery]);

  const totalVisibleItems = normalizedQuery
    ? (sections[0]?.items.length ?? 0)
    : shiftContent.items.length;

  return (
    <section
      id="carta"
      className="mx-auto mt-12 max-w-7xl scroll-mt-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <H2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            {shiftContent.catalogTitle}
          </H2>
          <P delay={0.06} className="mt-1 text-sm text-muted-foreground">
            Escoge tus platos favoritos y envía el pedido listo por WhatsApp.
          </P>
        </div>
        <span className="shrink-0 text-xs font-semibold text-muted-foreground">
          {totalVisibleItems}{" "}
          {totalVisibleItems === 1 ? "plato" : "platos"}
        </span>
      </div>

      {/* Carruseles por sección */}
      {sections.length === 0 ? (
        <Div
          preset="fade"
          className="mt-8 rounded-2xl border border-dashed border-border bg-surface px-6 py-12 text-center"
        >
          <p className="text-base font-bold text-foreground">
            No encontramos platos con &ldquo;{searchQuery}&rdquo;
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Prueba con otro nombre o vuelve a ver toda la carta del local.
          </p>
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            className="mt-4 rounded-xl bg-cta px-4 py-2 text-sm font-semibold text-cta-foreground hover:bg-cta-hover"
          >
            Mostrar toda la carta
          </button>
        </Div>
      ) : (
        <div className="mt-8 space-y-10">
          {sections.map((section) => (
            <CategoryCarouselRow
              key={section.id}
              id={`cat-${section.id}`}
              title={section.title}
              items={section.items}
              getItemQuantity={getItemQuantity}
              onAdd={addItem}
              onDecrement={decrementItem}
            />
          ))}
        </div>
      )}
    </section>
  );
}
