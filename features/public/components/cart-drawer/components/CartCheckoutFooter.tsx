"use client";

import { useState } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa6";
import { FiFileText, FiShare2 } from "react-icons/fi";
import type {
  CartItem,
  OrderCustomerDetails,
  ShiftMode,
} from "@/features/public/types/menu";
import { generateOrderReceiptFile } from "@/features/public/utils/order-receipt-image";
import {
  buildTicketAbsoluteUrl,
  buildTicketPath,
  createTicketPayload,
  encodeTicketPayload,
} from "@/features/public/utils/ticket-codec";
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppUrl,
  formatPrice,
} from "@/features/public/utils/whatsapp";

interface CartCheckoutFooterProps {
  shift: ShiftMode;
  cartItems: CartItem[];
  details: OrderCustomerDetails;
  subtotal: number;
}

export function CartCheckoutFooter({
  shift,
  cartItems,
  details,
  subtotal,
}: CartCheckoutFooterProps) {
  const [isSharingImage, setIsSharingImage] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const buildFreshToken = () => {
    const timeLabel = new Date().toLocaleTimeString("es-PE", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const payload = createTicketPayload(shift, cartItems, details, timeLabel);
    return encodeTicketPayload(payload);
  };

  // Token estable para el enlace directo "Ver boleta"
  const previewToken = encodeTicketPayload(
    createTicketPayload(shift, cartItems, details, "Hoy")
  );
  const previewPath = buildTicketPath(previewToken);

  const handleSendWhatsApp = () => {
    const token = buildFreshToken();
    const ticketUrl = buildTicketAbsoluteUrl(token);
    const message = buildWhatsAppOrderMessage(
      shift,
      cartItems,
      details,
      ticketUrl
    );
    const url = buildWhatsAppUrl(message);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleShareReceiptImage = async () => {
    setIsSharingImage(true);
    setShareFeedback(null);

    try {
      const token = buildFreshToken();
      const ticketUrl = buildTicketAbsoluteUrl(token);
      const message = buildWhatsAppOrderMessage(
        shift,
        cartItems,
        details,
        ticketUrl
      );
      const receiptFile = await generateOrderReceiptFile(
        shift,
        cartItems,
        details
      );

      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [receiptFile] })
      ) {
        await navigator.share({
          title: "Resumen de pedido · Los 7 Machos",
          text: message,
          files: [receiptFile],
        });
        setShareFeedback("Imagen compartida correctamente.");
        return;
      }

      const downloadUrl = URL.createObjectURL(receiptFile);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = receiptFile.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(downloadUrl);

      setShareFeedback("Boleta PNG descargada.");
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setShareFeedback("No se pudo generar la imagen. Intenta por WhatsApp.");
    } finally {
      setIsSharingImage(false);
    }
  };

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

      {/* Botón principal: WhatsApp directo con enlace a boleta visual + vista previa OG */}
      <button
        type="button"
        onClick={handleSendWhatsApp}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-cta px-4 py-3 text-sm font-bold text-cta-foreground shadow-md transition-colors hover:bg-cta-hover active:scale-[0.99]"
      >
        <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
        <span>Enviar pedido por WhatsApp</span>
      </button>

      {/* Acciones rápidas secundarias: Ver boleta visual / Compartir PNG */}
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
          onClick={handleShareReceiptImage}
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
