"use client";

import { useEffect, type ReactNode } from "react";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import { usePreloadOppositeShift } from "@/features/public/hooks";
import { useMenuStore, useMenuStoreRaw } from "@/features/public/store";

export { useMenuStore, useMenuStoreRaw };

function updateBrowserFavicon(iconHref: string) {
  let link = document.querySelector<HTMLLinkElement>("link[rel='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.type = "image/webp";
  link.href = iconHref;

  const shortcut = document.querySelector<HTMLLinkElement>(
    "link[rel='shortcut icon']"
  );
  if (shortcut) {
    shortcut.href = iconHref;
  }
}

export function MenuStoreProvider({ children }: { children: ReactNode }) {
  const shift = useMenuStoreRaw((state) => state.shift);
  usePreloadOppositeShift(shift);

  useEffect(() => {
    const currentShift = SHIFT_DATA[shift];
    document.documentElement.setAttribute("data-theme", shift);
    updateBrowserFavicon(currentShift.logo);

    // En la página principal sincroniza también el título de la pestaña con la marca activa
    if (window.location.pathname === "/") {
      document.title = `${currentShift.brandName} — Carta Digital`;
    }
  }, [shift]);

  return <>{children}</>;
}
