"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { DEFAULT_STORE_ID, STORES_DATA } from "@/data";
import { usePreloadOppositeShift } from "@/features/public/hooks";
import { useMenuStore, useMenuStoreRaw } from "@/features/public/store";
import type { ShiftMode } from "@/types";

export { useMenuStore, useMenuStoreRaw };

function updateBrowserFavicon(iconHref: string, shift: ShiftMode) {
  const versionedHref = `${iconHref}?v=${shift}`;

  const existingIcons = document.querySelectorAll<HTMLLinkElement>(
    "link[rel~='icon'], link[rel='apple-touch-icon']"
  );
  existingIcons.forEach((el) => {
    if (!el.hasAttribute("data-dynamic-favicon")) {
      el.type = "image/webp";
      el.href = versionedHref;
    }
  });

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
  const lastFaviconShiftRef = useRef<ShiftMode>(DEFAULT_STORE_ID);
  usePreloadOppositeShift(shift);

  useEffect(() => {
    const currentShift = STORES_DATA[shift];
    document.documentElement.setAttribute("data-theme", shift);

    if (lastFaviconShiftRef.current !== shift) {
      updateBrowserFavicon(currentShift.logo, shift);
      lastFaviconShiftRef.current = shift;
    }

    if (window.location.pathname === "/") {
      document.title = `${currentShift.brandName} — ${currentShift.shortLabel} · Carta Digital`;
    }
  }, [shift]);

  return <>{children}</>;
}
