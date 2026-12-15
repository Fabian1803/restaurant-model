"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ShiftFloatingButton } from "@/components/shift-switcher";
import { WhatsAppFloatingButton } from "@/components/whatsapp-button";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import { MenuStoreProvider } from "@/features/public/context/menu-store";
import { useMenuStore } from "@/features/public/store";
import { PublicHeader } from "@/features/public/layout/header";
import { PublicFooter } from "@/features/public/layout/footer";
import { CartDrawer } from "@/features/public/components/cart-drawer";
import { buildWhatsAppUrl } from "@/features/public/utils/whatsapp";

function PublicFloatingActions() {
  const { shift, shiftContent, toggleShift, isCartOpen } = useMenuStore();

  if (isCartOpen) return null;

  const whatsappHref = buildWhatsAppUrl(
    `¡Hola ${shiftContent.brandName}! 👋 Quisiera hacer una consulta sobre la carta.`
  );

  return (
    <>
      <ShiftFloatingButton
        shift={shift}
        dayLogo={SHIFT_DATA.day.logo}
        nightLogo={SHIFT_DATA.night.logo}
        onToggle={toggleShift}
      />
      <WhatsAppFloatingButton
        href={whatsappHref}
        label="Pedir o consultar por WhatsApp"
      />
    </>
  );
}

export function PublicShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isStandaloneRoute =
    pathname.startsWith("/plato/") || pathname.startsWith("/ticket/");

  return (
    <MenuStoreProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-200">
        {!isStandaloneRoute && <PublicHeader />}
        <main className="flex-1">{children}</main>
        {!isStandaloneRoute && <PublicFooter />}
        {!isStandaloneRoute && <PublicFloatingActions />}
        <CartDrawer hideFloatingBar={isStandaloneRoute} />
      </div>
    </MenuStoreProvider>
  );
}
