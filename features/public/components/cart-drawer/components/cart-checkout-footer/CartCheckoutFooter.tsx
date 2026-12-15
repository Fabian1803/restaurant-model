"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { FiFileText, FiMapPin, FiShare2, FiShoppingBag } from "react-icons/fi";
import type {
  CartItem,
  OrderCustomerDetails,
  ShiftMode,
} from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";
import { useCartCheckout } from "./hooks/useCartCheckout";

interface CartCheckoutFooterProps {
  shift: ShiftMode;
  cartItems: CartItem[];
  details: OrderCustomerDetails;
  subtotal: number;
  onOpenAddressModal: () => void;
}

export function CartCheckoutFooter({
  shift,
  cartItems,
  details,
  subtotal,
  onOpenAddressModal,
}: CartCheckoutFooterProps) {
  const {
    previewPath,
    isSharingImage,
    shareFeedback,
    sendWhatsAppOrder,
    shareReceiptImage,
  } = useCartCheckout(shift, cartItems, details);

  const confirmedSummary = details.isAddressConfirmed
    ? details.deliveryMethod === "pickup"
      ? "Para llevar (Recojo en local)"
      : details.address || details.location?.address || "Dirección confirmada"
    : null;

  return (
    <div className="space-y-2.5 border-t border-border bg-surface px-5 py-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">
          Total estimado
        </span>
        <span className="font-display text-xl font-extrabold text-foreground">
          {formatPrice(subtotal)}
        </span>
      </div>

      {/* Botón "Ingresar dirección" */}
      <button
        type="button"
        onClick={onOpenAddressModal}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm transition-colors ${
          confirmedSummary
            ? "border-secondary/60 bg-background hover:border-cta"
            : "border-cta/40 bg-cta/5 hover:bg-cta/10"
        }`}
      >
        <span className="flex min-w-0 items-center gap-2.5">
          {details.isAddressConfirmed && details.deliveryMethod === "pickup" ? (
            <FiShoppingBag
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-cta"
            />
          ) : (
            <FiMapPin
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-cta"
            />
          )}
          <span className="truncate font-bold text-foreground">
            {confirmedSummary ?? "Ingresar dirección"}
          </span>
        </span>
        <span className="shrink-0 text-xs font-bold text-cta">
          {confirmedSummary ? "Cambiar" : "Elegir"}
        </span>
      </button>

      {/* Botón principal WhatsApp */}
      <button
        type="button"
        onClick={sendWhatsAppOrder}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-cta px-4 py-3 text-sm font-bold text-cta-foreground shadow-md transition-colors hover:bg-cta-hover active:scale-[0.99]"
      >
        <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
        <span>Enviar pedido por WhatsApp</span>
      </button>

      {/* Acciones secundarias */}
      <div className="grid grid-cols-2 gap-2">
        <Link
          href={previewPath}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-foreground transition-colors hover:border-cta"
        >
          <FiFileText aria-hidden="true" className="h-3.5 w-3.5 text-cta" />
          <span>Ver boleta</span>
        </Link>

        <button
          type="button"
          disabled={isSharingImage}
          onClick={shareReceiptImage}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-background px-3 py-2 text-xs font-bold text-foreground transition-colors hover:border-cta disabled:opacity-60"
        >
          <FiShare2 aria-hidden="true" className="h-3.5 w-3.5 text-cta" />
          <span>{isSharingImage ? "Generando..." : "Compartir PNG"}</span>
        </button>
      </div>

      {shareFeedback && (
        <p className="text-center text-[11px] font-medium text-muted-foreground">
          {shareFeedback}
        </p>
      )}
    </div>
  );
}
