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
    <footer className="mt-16 border-t border-white/10 bg-primary text-primary-foreground transition-colors duration-200">
      {/* Cuerpo principal formal en 4 columnas */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-16">
        <FooterBrand />
        <FooterNavigation />
        <FooterSchedule />
        <FooterContact />
      </div>

      {/* Barra inferior formal */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-primary-foreground/55 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © 2026 {RESTAURANT_CONFIG.name}. Todos los derechos reservados.
          </p>
          <p>Delivery · Para llevar</p>
        </div>
      </div>
    </footer>
  );
}
