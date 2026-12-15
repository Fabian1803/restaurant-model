"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FiMenu, FiSearch, FiX } from "react-icons/fi";
import { useMenuStore } from "@/features/public/context/menu-store";
import {
  HeaderCartButton,
  HeaderLogo,
  HeaderMobileMenu,
  HeaderSearch,
  HeaderSocials,
} from "./components";
import { useHeaderScroll } from "./hooks/useHeaderScroll";

export function PublicHeader() {
  const { shift } = useMenuStore();
  const isScrolled = useHeaderScroll(12);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const showSolidBar = isScrolled || isMobileSearchOpen || isMobileMenuOpen;

  const toggleMobileSearch = () => {
    setIsMobileMenuOpen(false);
    setIsMobileSearchOpen((prev) => !prev);
  };

  const openMobileMenu = () => {
    setIsMobileSearchOpen(false);
    setIsMobileMenuOpen(true);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b text-foreground transition-all duration-300 ${
          !showSolidBar
            ? "border-transparent bg-transparent shadow-none"
            : shift === "day"
              ? "border-[#BEE2F5]/80 bg-[#DCF0FA]/92 shadow-sm backdrop-blur-md"
              : "border-[#D32F2F]/25 bg-[#220D0E]/92 shadow-sm backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
          {/* Izquierda: [Menú móvil] + [Logo] */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={openMobileMenu}
              aria-label="Abrir menú de navegación"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-foreground shadow-2xs transition-all hover:border-cta active:scale-95 md:hidden"
            >
              <FiMenu aria-hidden="true" className="h-5 w-5" />
            </button>

            <HeaderLogo />
          </div>

          {/* Centro en PC: Buscador siempre visible */}
          <HeaderSearch className="hidden max-w-md md:block lg:max-w-lg" />

          {/* Derecha: [Lupa móvil] + [Redes PC] + [Cesta] */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleMobileSearch}
              aria-expanded={isMobileSearchOpen}
              aria-label={
                isMobileSearchOpen ? "Cerrar buscador" : "Abrir buscador"
              }
              className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-2xs transition-all active:scale-95 md:hidden ${
                isMobileSearchOpen
                  ? "border-cta bg-cta text-cta-foreground"
                  : "border-border bg-surface text-foreground hover:border-cta"
              }`}
            >
              {isMobileSearchOpen ? (
                <FiX aria-hidden="true" className="h-5 w-5" />
              ) : (
                <FiSearch aria-hidden="true" className="h-4.5 w-4.5" />
              )}
            </button>

            <HeaderSocials />
            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-border md:block"
            />
            <HeaderCartButton />
          </div>
        </div>

        {/* Buscador desplegable debajo del header en móvil */}
        <AnimatePresence>
          {isMobileSearchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-border/60 md:hidden"
            >
              <div className="px-4 py-3 sm:px-6">
                <HeaderSearch
                  autoFocus
                  className="w-full"
                  onAfterSubmit={() => setIsMobileSearchOpen(false)}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <HeaderMobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
    </>
  );
}
