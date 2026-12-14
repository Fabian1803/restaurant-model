"use client";

import { RESTAURANT_CONFIG } from "@/features/public/data/menu-data";
import {
  FooterBrand,
  FooterContact,
  FooterNavigation,
  FooterSchedule,
} from "./components";

export function PublicFooter() {
  return (
    <footer className="mt-16 border-t-2 border-secondary/35 bg-primary text-primary-foreground transition-colors duration-200 night:border-cta/45">
      {/* Cuerpo principal en 4 columnas formales */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-14">
        <FooterBrand />
        <FooterNavigation />
        <FooterSchedule />
        <FooterContact />
      </div>

      {/* Barra inferior formal de derechos y modalidades */}
      <div className="border-t border-white/10 bg-black/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-primary-foreground/60 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 {RESTAURANT_CONFIG.name}. Todos los derechos reservados.
          </p>
          <p>Delivery · Recojo en local · Atención en mesa</p>
        </div>
      </div>
    </footer>
  );
}
