"use client";

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import {
  FiChevronRight,
  FiFileText,
  FiMapPin,
  FiShare2,
  FiShoppingBag,
} from "react-icons/fi";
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
    <div className="space-y-3 border-t border-border/70 bg-surface px-6 py-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">Total estimado</span>
        <span className="font-display text-xl font-extrabold text-foreground">
          {formatPrice(subtotal)}
        </span>
      </div>

      {/* Fila limpia de dirección arriba del envío */}
      <button
        type="button"
        onClick={onOpenAddressModal}
        className="flex w-full items-center justify-between gap-2 border-y border-border/70 py-3 text-left text-sm transition-colors hover:text-cta"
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
          <span className="truncate font-semibold text-foreground">
            {confirmedSummary ?? "Ingresar dirección"}
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-cta">
          <span>{confirmedSummary ? "Cambiar" : "Elegir"}</span>
          <FiChevronRight className="h-3.5 w-3.5" />
        </span>
      </button>

      {/* Botón principal WhatsApp */}
      <button
        type="button"
        onClick={sendWhatsAppOrder}
        className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-cta px-4 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta-hover active:scale-[0.99]"
      >
        <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
        <span>Enviar pedido por WhatsApp</span>
      </button>

      {/* Enlaces secundarios minimalistas sin cajas */}
      <div className="flex items-center justify-center gap-6 pt-0.5 text-xs font-medium text-muted-foreground">
        <Link
          href={previewPath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          <FiFileText aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Ver boleta</span>
        </Link>

        <span aria-hidden="true" className="h-3 w-px bg-border" />

        <button
          type="button"
          disabled={isSharingImage}
          onClick={shareReceiptImage}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground disabled:opacity-50"
        >
          <FiShare2 aria-hidden="true" className="h-3.5 w-3.5" />
          <span>{isSharingImage ? "Generando..." : "Compartir PNG"}</span>
        </button>
      </div>

      {shareFeedback && (
        <p className="text-center text-[11px] text-muted-foreground">
          {shareFeedback}
        </p>
      )}
    </div>
  );
}
