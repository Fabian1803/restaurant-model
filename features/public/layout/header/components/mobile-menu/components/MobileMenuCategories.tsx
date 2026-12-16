"use client";

import { FiChevronRight } from "react-icons/fi";
import type { MenuCategory } from "@/features/public/types/menu";

interface MobileMenuCategoriesProps {
  categories: MenuCategory[];
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export function MobileMenuCategories({
  categories,
  activeCategory,
  onSelectCategory,
}: MobileMenuCategoriesProps) {
  return (
    <div>
      <p className="text-[11px] font-bold tracking-widest text-muted-foreground uppercase">
        Carta
      </p>
      <ul className="mt-2 divide-y divide-border/50">
        {categories.map((category) => {
          const isActive = activeCategory === category.id;
          return (
            <li key={category.id}>
              <button
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`flex w-full items-center justify-between py-3 text-left text-sm transition-colors ${
                  isActive
                    ? "font-bold text-cta"
                    : "font-medium text-foreground hover:text-cta"
                }`}
              >
                <span>{category.label}</span>
                <FiChevronRight
                  aria-hidden="true"
                  className={`h-4 w-4 ${
                    isActive ? "text-cta" : "text-muted-foreground/60"
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
