"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
      <AnimatePresence>
        {totalItems > 0 && !isCartOpen && !hideFloatingBar && (
          <motion.div
            key="cart-floating-bar"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            <CartFloatingBar
              totalItems={totalItems}
              subtotal={subtotal}
              onOpen={openCart}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Resumen de tu pedido"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={closeCart}
              className="fixed inset-0 bg-black/40"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="relative z-10 flex h-full w-full max-w-md flex-col bg-surface text-foreground shadow-2xl"
            >
              {/* Cabecera limpia en blanco / superficie */}
              <div className="flex items-center justify-between border-b border-border/70 px-6 py-4">
                <h2 className="font-display text-lg font-extrabold tracking-tight text-foreground">
                  Tu pedido
                </h2>
                <button
                  type="button"
                  onClick={closeCart}
                  aria-label="Cerrar pedido"
                  className="p-1.5 text-muted-foreground transition-colors hover:text-foreground"
                >
                  <FiX className="h-5 w-5" />
                </button>
              </div>

              {/* Cuerpo */}
              <div className="flex-1 overflow-y-auto px-6 py-5">
                {cartItems.length === 0 ? (
                  <CartEmptyState onExplore={closeCart} />
                ) : (
                  <div className="space-y-6">
                    <CartItemList
                      items={cartItems}
                      totalItems={totalItems}
                      onIncrement={incrementEntry}
                      onDecrement={decrementEntry}
                      onRemove={removeEntry}
                      onClear={clearCart}
                    />

                    <div className="relative border-t border-border/60 pt-5">
                      <FiUser
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1/2 left-0 mt-2.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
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
                        className="h-10 w-full border-b border-border bg-transparent pr-2 pl-7 text-sm text-foreground placeholder:text-muted-foreground/75 transition-colors focus:border-cta focus:outline-none"
                      />
                    </div>
                  </div>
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
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isAddressModalOpen && (
          <AddressPickerModal
            initialDetails={details}
            onClose={() => setIsAddressModalOpen(false)}
            onConfirm={(updated) => setDetails(updated)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
