"use client";

import { useEffect, useState } from "react";
import { FiUser, FiX } from "react-icons/fi";
import { useMenuStore } from "@/features/public/store";
import type { OrderCustomerDetails } from "@/features/public/types/menu";
import {
  AddressPickerModal,
  CartCheckoutFooter,
  CartEmptyState,
  CartFloatingBar,
  CartItemList,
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
    address: "",
    deliveryDetail: "",
    location: null,
    isAddressConfirmed: false,
  });
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isAddressModalOpen) {
        closeCart();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen, isAddressModalOpen, closeCart]);

  return (
    <>
      {totalItems > 0 && !isCartOpen && !hideFloatingBar && (
        <CartFloatingBar
          totalItems={totalItems}
          subtotal={subtotal}
          onOpen={openCart}
        />
      )}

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
            <div className="flex items-center justify-between border-b border-border bg-primary px-5 py-4 text-primary-foreground">
              <div>
                <h2 className="font-display text-base font-bold">
                  Tu cesta ({shift === "day" ? "Día" : "Noche"})
                </h2>
                <p className="text-xs text-primary-foreground/75">
                  Revisa tus platos e ingresa tu dirección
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

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {cartItems.length === 0 ? (
                <CartEmptyState onExplore={closeCart} />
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

                  <div className="relative">
                    <FiUser
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      type="text"
                      aria-label="Tu nombre"
                      placeholder="Tu nombre (opcional)"
                      value={details.customerName}
                      onChange={(e) =>
                        setDetails((prev) => ({
                          ...prev,
                          customerName: e.target.value,
                        }))
                      }
                      className="h-11 w-full rounded-xl border border-border bg-background pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/75 focus:border-cta focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>

            {cartItems.length > 0 && (
              <CartCheckoutFooter
                shift={shift}
                cartItems={cartItems}
                details={details}
                subtotal={subtotal}
                onOpenAddressModal={() => setIsAddressModalOpen(true)}
              />
            )}
          </aside>
        </div>
      )}

      {isAddressModalOpen && (
        <AddressPickerModal
          initialDetails={details}
          onClose={() => setIsAddressModalOpen(false)}
          onConfirm={(updated) => setDetails(updated)}
        />
      )}
    </>
  );
}
