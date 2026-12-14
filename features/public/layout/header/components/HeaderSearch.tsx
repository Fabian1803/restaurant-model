"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { useMenuStore } from "@/features/public/context/menu-store";

interface HeaderSearchProps {
  className?: string;
  autoFocus?: boolean;
  onAfterSubmit?: () => void;
}

export function HeaderSearch({
  className = "",
  autoFocus = false,
  onAfterSubmit,
}: HeaderSearchProps) {
  const { shift, searchQuery, setSearchQuery } = useMenuStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const menuSection = document.getElementById("carta");
    menuSection?.scrollIntoView({ behavior: "smooth" });
    onAfterSubmit?.();
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`relative flex-1 ${className}`}
    >
      <FiSearch
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
      />

      <input
        ref={inputRef}
        type="search"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        aria-label="Buscar platos en la carta"
        placeholder={
          shift === "day"
            ? "Buscar ceviche, jalea, dúo..."
            : "Buscar burger, salchipapa, combo..."
        }
        className="h-10 w-full rounded-full border border-border bg-surface pr-9 pl-10 text-sm text-foreground shadow-2xs placeholder:text-muted-foreground transition-all focus:border-cta focus:ring-2 focus:ring-cta/15 focus:outline-none"
      />

      {searchQuery && (
        <button
          type="button"
          onClick={() => setSearchQuery("")}
          aria-label="Limpiar búsqueda"
          className="absolute top-1/2 right-2.5 flex h-5 w-5 -translate-y-1/2 items-center justify-center rounded-full bg-background text-muted-foreground transition-colors hover:text-foreground"
        >
          <FiX className="h-3.5 w-3.5" />
        </button>
      )}
    </form>
  );
}
