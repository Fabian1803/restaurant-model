"use client";

import { useEffect, useMemo, useState } from "react";
import { FiShoppingBag, FiX } from "react-icons/fi";
import { useMenuStore } from "@/features/public/store";
import type { OrderCustomerDetails } from "@/features/public/types/menu";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatPrice,
} from "@/features/public/utils/whatsapp";
import {
  CartCheckoutFooter,
  CartItemList,
  CartLocationPicker,
} from "./components";

export function CartDrawer({
  hideFloatingBar = false,
}: {
  hideFloatingBar?: boolean;
}) {
  const {
    shift,
    cartItems,
    totalItems,
    subtotal,
    incrementEntry,
    decrementEntry,
    removeEntry,
    clearCart,
    isCartOpen,
    openCart,
    closeCart,
  } = useMenuStore();

  const [details, setDetails] = useState<OrderCustomerDetails>({
    customerName: "",
    deliveryMethod: "delivery",
    addressOrTable: "",
    paymentMethod: "yape_plin",
    location: null,
  });

  useEffect(() => {
    if (!isCartOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, closeCart]);

  const whatsappMessage = useMemo(
    () => buildWhatsAppOrderMessage(shift, cartItems, details),
    [shift, cartItems, details]
  );

  const whatsappHref = useMemo(
    () => buildWhatsAppUrl(whatsappMessage),
    [whatsappMessage]
  );

  return (
    <>
      {/* Barra flotante inferior cuando hay productos en la cesta */}
      {totalItems > 0 && !isCartOpen && !hideFloatingBar && (
        <div className="fixed right-22 bottom-5 left-4 z-40 sm:right-auto sm:bottom-6 sm:left-1/2 sm:w-full sm:max-w-md sm:-translate-x-1/2">
          <button
            type="button"
            onClick={openCart}
            className="flex h-14 w-full items-center justify-between gap-2 rounded-2xl bg-cta px-4 text-cta-foreground shadow-xl ring-1 ring-black/10 transition-all hover:bg-cta-hover active:scale-[0.99] sm:px-5"
          >
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
              <span className="flex h-7 min-w-7 shrink-0 items-center justify-center rounded-full bg-accent px-2 text-xs font-extrabold text-accent-foreground">
                {totalItems}
              </span>
              <span className="truncate text-sm font-bold">
                Ver pedido · WhatsApp
              </span>
            </div>
            <span className="shrink-0 text-sm font-extrabold">
              {formatPrice(subtotal)}
            </span>
          </button>
        </div>
      )}

      {/* Drawer lateral minimalista */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Resumen de tu pedido"
        >
          <div
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-surface text-foreground shadow-2xl">
            {/* Cabecera */}
            <div className="flex items-center justify-between border-b border-border bg-primary px-5 py-4 text-primary-foreground">
              <div>
                <h2 className="font-display text-base font-bold">
                  Tu cesta ({shift === "day" ? "Día" : "Noche"})
                </h2>
                <p className="text-xs text-primary-foreground/75">
                  Confirma tus datos y envía tu pedido
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Cerrar cesta"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-primary-foreground transition-colors hover:bg-white/20"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* Contenido limpio y directo */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background px-6 py-12 text-center">
                  <FiShoppingBag className="h-10 w-10 text-muted-foreground" />
                  <p className="mt-3 text-base font-bold">
                    Tu cesta está vacía
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Agrega platos de la carta y envíalos en un toque.
                  </p>
                  <button
                    type="button"
                    onClick={closeCart}
                    className="mt-5 rounded-xl bg-cta px-4 py-2 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta-hover"
                  >
                    Explorar la carta
                  </button>
                </div>
              ) : (
                <>
                  <CartItemList
                    items={cartItems}
                    totalItems={totalItems}
                    onIncrement={incrementEntry}
                    onDecrement={decrementEntry}
                    onRemove={removeEntry}
                    onClear={clearCart}
                  />

                  <CartLocationPicker details={details} onChange={setDetails} />
                </>
              )}
            </div>

            {/* Footer de envío */}
            {cartItems.length > 0 && (
              <CartCheckoutFooter
                shift={shift}
                cartItems={cartItems}
                details={details}
                subtotal={subtotal}
                whatsappMessage={whatsappMessage}
                whatsappHref={whatsappHref}
              />
            )}
          </aside>
        </div>
      )}
    </>
  );
}
