"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import { usePreloadOppositeShift } from "@/features/public/hooks";
import { useMenuStore, useMenuStoreRaw } from "@/features/public/store";
import type { ShiftMode } from "@/features/public/types/menu";

export { useMenuStore, useMenuStoreRaw };

function updateBrowserFavicon(iconHref: string, shift: ShiftMode) {
  const versionedHref = `${iconHref}?v=${shift}`;

  // Actualiza los <link> de ícono renderizados por SSR sin eliminarlos (compatible con React 19)
  const existingIcons = document.querySelectorAll<HTMLLinkElement>(
    "link[rel~='icon'], link[rel='apple-touch-icon']"
  );
  existingIcons.forEach((el) => {
    if (!el.hasAttribute("data-dynamic-favicon")) {
      el.type = "image/webp";
      el.href = versionedHref;
    }
  });

  // Reemplaza e inserta un nodo <link rel="icon"> nuevo al final de <head>
  // para forzar el repintado inmediato de la pestaña en Chrome, Safari y Firefox
  document
    .querySelectorAll("link[data-dynamic-favicon='true']")
    .forEach((el) => el.remove());

  const dynamicLink = document.createElement("link");
  dynamicLink.rel = "icon";
  dynamicLink.type = "image/webp";
  dynamicLink.href = versionedHref;
  dynamicLink.setAttribute("data-dynamic-favicon", "true");
  document.head.appendChild(dynamicLink);
}

export function MenuStoreProvider({ children }: { children: ReactNode }) {
  const shift = useMenuStoreRaw((state) => state.shift);
  const lastFaviconShiftRef = useRef<ShiftMode>("day");
  usePreloadOppositeShift(shift);

  useEffect(() => {
    const currentShift = SHIFT_DATA[shift];
    document.documentElement.setAttribute("data-theme", shift);

    if (lastFaviconShiftRef.current !== shift) {
      updateBrowserFavicon(currentShift.logo, shift);
      lastFaviconShiftRef.current = shift;
    }

    // En la página principal sincroniza también el título de la pestaña con la marca activa
    if (window.location.pathname === "/") {
      document.title = `${currentShift.brandName} — Carta Digital`;
    }
  }, [shift]);

  return <>{children}</>;
}
