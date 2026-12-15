"use client";

import { useEffect, type ReactNode } from "react";
import { useMenuStore, useMenuStoreRaw } from "@/features/public/store";

export { useMenuStore, useMenuStoreRaw };

export function MenuStoreProvider({ children }: { children: ReactNode }) {
  const shift = useMenuStoreRaw((state) => state.shift);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", shift);
  }, [shift]);

  return <>{children}</>;
}
