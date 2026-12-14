"use client";

import { useMenuStore } from "@/features/public/context/menu-store";
import {
  HeaderCartButton,
  HeaderLogo,
  HeaderSearch,
  HeaderSocials,
} from "./components";
import { useHeaderScroll } from "./hooks/useHeaderScroll";

export function PublicHeader() {
  const { shift } = useMenuStore();
  const isScrolled = useHeaderScroll(12);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b text-foreground transition-all duration-300 ${
        !isScrolled
          ? "border-transparent bg-transparent shadow-none"
          : shift === "day"
            ? "border-[#BEE2F5]/80 bg-[#DCF0FA]/88 shadow-sm backdrop-blur-md"
            : "border-[#D32F2F]/25 bg-[#220D0E]/90 shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-5 sm:px-6 lg:px-8">
        <HeaderLogo />
        <HeaderSearch />

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <HeaderSocials />
          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-border md:block"
          />
          <HeaderCartButton />
        </div>
      </div>
    </header>
  );
}
