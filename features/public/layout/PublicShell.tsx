"use client";

import type { ReactNode } from "react";
import { ShiftFloatingButton } from "@/components/shift-switcher";
import { WhatsAppFloatingButton } from "@/components/whatsapp-button";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import {
  MenuStoreProvider,
  useMenuStore,
} from "@/features/public/context/menu-store";
import { PublicHeader } from "@/features/public/layout/header";
import { PublicFooter } from "@/features/public/layout/PublicFooter";
import { CartDrawer } from "@/features/public/components/CartDrawer";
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
  return (
    <MenuStoreProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-200">
        <PublicHeader />
        <main className="flex-1">{children}</main>
        <PublicFooter />
        <PublicFloatingActions />
        <CartDrawer />
      </div>
    </MenuStoreProvider>
  );
}
