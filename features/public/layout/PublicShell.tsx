"use client";

import { Suspense, type ReactNode } from "react";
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

function isStandalonePathname(pathname: string): boolean {
  return (
    pathname.startsWith("/plato/") ||
    pathname === "/ticket" ||
    pathname.startsWith("/ticket/")
  );
}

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

function PublicHeaderGate() {
  const pathname = usePathname();
  if (isStandalonePathname(pathname)) return null;
  return <PublicHeader />;
}

function PublicFooterAndCartGate() {
  const pathname = usePathname();
  const isStandalone = isStandalonePathname(pathname);

  return (
    <>
      {!isStandalone && <PublicFooter />}
      {!isStandalone && <PublicFloatingActions />}
      <CartDrawer hideFloatingBar={isStandalone} />
    </>
  );
}

export function PublicShell({ children }: { children: ReactNode }) {
  return (
    <MenuStoreProvider>
      <div className="flex min-h-screen flex-col bg-background text-foreground transition-colors duration-200">
        <Suspense fallback={null}>
          <PublicHeaderGate />
        </Suspense>
        <main className="flex-1">{children}</main>
        <Suspense fallback={null}>
          <PublicFooterAndCartGate />
        </Suspense>
      </div>
    </MenuStoreProvider>
  );
}
