"use client";

import { useEffect, useMemo, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import {
  FiCoffee,
  FiEye,
  FiShoppingBag,
  FiTrash2,
  FiTruck,
  FiX,
} from "react-icons/fi";
import { useMenuStore } from "@/features/public/context/menu-store";
import type {
  DeliveryMethod,
  OrderCustomerDetails,
  PaymentMethod,
} from "@/features/public/types/menu";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatPrice,
} from "@/features/public/utils/whatsapp";
import { QuantityControl } from "./menu-card/components/quantity-control/QuantityControl";

const DELIVERY_OPTIONS = [
  { value: "delivery" as DeliveryMethod, label: "Delivery", Icon: FiTruck },
  { value: "pickup" as DeliveryMethod, label: "Recojo", Icon: FiShoppingBag },
  { value: "table" as DeliveryMethod, label: "En mesa", Icon: FiCoffee },
] as const;

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string }[] = [
  { value: "yape_plin", label: "Yape / Plin" },
  { value: "cash", label: "Efectivo" },
  { value: "card", label: "Tarjeta" },
];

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
    notes: "",
  });
  const [showPreview, setShowPreview] = useState(false);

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

  const needsAddressOrTable =
    details.deliveryMethod === "delivery" || details.deliveryMethod === "table";

  return (
    <>
      {/* Barra flotante inferior cuando hay productos en el pedido */}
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

      {/* Drawer lateral del pedido */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Resumen de tu pedido"
        >
          <div
            onClick={closeCart}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          />

          <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-surface text-foreground shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border bg-primary px-5 py-4 text-primary-foreground">
              <div>
                <h2 className="text-base font-bold">
                  Tu pedido ({shift === "day" ? "Día" : "Noche"})
                </h2>
                <p className="text-xs text-primary-foreground/75">
                  Revisa tus platos y envíalo por WhatsApp
                </p>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Cerrar pedido"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-primary-foreground transition-colors hover:bg-white/20"
              >
                <FiX className="h-5 w-5" />
              </button>
            </div>

            {/* Contenido */}
            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
              {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-background px-6 py-12 text-center">
                  <FiShoppingBag className="h-10 w-10 text-muted-foreground" />
                  <p className="mt-3 text-base font-bold">
                    Tu pedido está vacío
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Agrega platos de la carta{" "}
                    {shift === "day" ? "de cevichería" : "nocturna"} y luego
                    envíalos directo por WhatsApp.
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
                  {/* Lista de ítems */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-bold tracking-wider text-muted-foreground uppercase">
                        Platos seleccionados ({totalItems})
                      </h3>
                      <button
                        type="button"
                        onClick={clearCart}
                        className="text-xs font-medium text-cta hover:underline"
                      >
                        Vaciar
                      </button>
                    </div>

                    <ul className="space-y-2.5">
                      {cartItems.map((entry) => (
                        <li
                          key={entry.cartEntryId}
                          className="flex items-start justify-between gap-3 rounded-xl border border-border bg-background p-3"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold">
                              {entry.item.name}
                            </p>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              {formatPrice(entry.unitPrice)} c/u · Subtotal:{" "}
                              <span className="font-semibold text-foreground">
                                {formatPrice(entry.unitPrice * entry.quantity)}
                              </span>
                            </p>

                            {entry.selectedOptions.length > 0 && (
                              <ul className="mt-1.5 space-y-0.5 text-[11px] text-muted-foreground">
                                {entry.selectedOptions.map((opt) => (
                                  <li
                                    key={`${opt.groupId}-${opt.optionId}`}
                                    className="truncate"
                                  >
                                    •{" "}
                                    {opt.quantity > 1
                                      ? `${opt.quantity}x `
                                      : ""}
                                    {opt.optionLabel}
                                    {opt.unitPrice > 0 &&
                                      ` (+${formatPrice(opt.unitPrice * opt.quantity)})`}
                                  </li>
                                ))}
                              </ul>
                            )}

                            {entry.specialInstructions && (
                              <p className="mt-1 text-[11px] italic text-muted-foreground">
                                Nota: {entry.specialInstructions}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <QuantityControl
                              variant="inline"
                              quantity={entry.quantity}
                              itemName={entry.item.name}
                              onAdd={() => incrementEntry(entry.cartEntryId)}
                              onDecrement={() =>
                                decrementEntry(entry.cartEntryId)
                              }
                            />
                            <button
                              type="button"
                              onClick={() => removeEntry(entry.cartEntryId)}
                              aria-label={`Eliminar ${entry.item.name}`}
                              className="ml-1 rounded-md p-1 text-muted-foreground transition-colors hover:text-cta"
                            >
                              <FiTrash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Modalidad de entrega */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold tracking-wider text-muted-foreground uppercase">
                      ¿Cómo deseas tu pedido?
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {DELIVERY_OPTIONS.map(({ value, label, Icon }) => {
                        const active = details.deliveryMethod === value;
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() =>
                              setDetails((prev) => ({
                                ...prev,
                                deliveryMethod: value,
                              }))
                            }
                            className={`flex flex-col items-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-semibold transition-all ${active
                              ? "border-cta bg-cta/10 text-foreground ring-1 ring-cta"
                              : "border-border bg-background text-muted-foreground hover:text-foreground"
                              }`}
                          >
                            <Icon aria-hidden="true" className="h-4 w-4" />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Datos rápidos del cliente */}
                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="customer-name"
                        className="mb-1 block text-xs font-semibold text-muted-foreground"
                      >
                        Tu nombre
                      </label>
                      <input
                        id="customer-name"
                        type="text"
                        placeholder="Ej. Carlos Mendoza"
                        value={details.customerName}
                        onChange={(e) =>
                          setDetails((prev) => ({
                            ...prev,
                            customerName: e.target.value,
                          }))
                        }
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-cta focus:outline-none"
                      />
                    </div>

                    {needsAddressOrTable && (
                      <div>
                        <label
                          htmlFor="address-or-table"
                          className="mb-1 block text-xs font-semibold text-muted-foreground"
                        >
                          {details.deliveryMethod === "delivery"
                            ? "Dirección y referencia"
                            : "Número de mesa"}
                        </label>
                        <input
                          id="address-or-table"
                          type="text"
                          placeholder={
                            details.deliveryMethod === "delivery"
                              ? "Ej. Calle Los Pinos 230, dpto 4B"
                              : "Ej. Mesa 05"
                          }
                          value={details.addressOrTable}
                          onChange={(e) =>
                            setDetails((prev) => ({
                              ...prev,
                              addressOrTable: e.target.value,
                            }))
                          }
                          className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-cta focus:outline-none"
                        />
                      </div>
                    )}

                    {/* Método de pago */}
                    <div>
                      <span className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                        Método de pago
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {PAYMENT_OPTIONS.map((option) => {
                          const active = details.paymentMethod === option.value;
                          return (
                            <button
                              key={option.value}
                              type="button"
                              onClick={() =>
                                setDetails((prev) => ({
                                  ...prev,
                                  paymentMethod: option.value,
                                }))
                              }
                              className={`rounded-xl border px-2.5 py-2 text-xs font-semibold transition-all ${active
                                ? "border-accent bg-accent text-accent-foreground"
                                : "border-border bg-background text-muted-foreground hover:text-foreground"
                                }`}
                            >
                              {option.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="order-notes"
                        className="mb-1 block text-xs font-semibold text-muted-foreground"
                      >
                        Notas adicionales (opcional)
                      </label>
                      <textarea
                        id="order-notes"
                        rows={2}
                        placeholder={
                          shift === "day"
                            ? "Ej. Poco picante, cebolla aparte, cubiertos..."
                            : "Ej. Todas las cremas, sin tomate, gaseosa Inca Kola..."
                        }
                        value={details.notes}
                        onChange={(e) =>
                          setDetails((prev) => ({
                            ...prev,
                            notes: e.target.value,
                          }))
                        }
                        className="w-full resize-none rounded-xl border border-border bg-background px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-cta focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Vista previa del mensaje WhatsApp */}
                  <div className="rounded-xl border border-border bg-background">
                    <button
                      type="button"
                      onClick={() => setShowPreview((prev) => !prev)}
                      className="flex w-full items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <FiEye className="h-3.5 w-3.5" />
                        Ver vista previa del mensaje WhatsApp
                      </span>
                      <span>{showPreview ? "Ocultar" : "Mostrar"}</span>
                    </button>
                    {showPreview && (
                      <pre className="max-h-44 overflow-y-auto border-t border-border p-3.5 font-mono text-xs leading-relaxed whitespace-pre-wrap text-foreground/90">
                        {whatsappMessage}
                      </pre>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Footer con total y botón WhatsApp */}
            {cartItems.length > 0 && (
              <div className="border-t border-border bg-surface px-5 py-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-muted-foreground">
                    Total estimado
                  </span>
                  <span className="text-xl font-extrabold text-foreground">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-cta px-4 py-3.5 text-sm font-bold text-cta-foreground shadow-md transition-colors hover:bg-cta-hover"
                >
                  <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
                  <span>Enviar pedido por WhatsApp</span>
                </a>
              </div>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
