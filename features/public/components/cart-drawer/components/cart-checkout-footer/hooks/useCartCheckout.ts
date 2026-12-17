"use client";

import { useState } from "react";
import { STORES_DATA } from "@/data";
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
} from "@/features/public/utils/whatsapp";

export function useCartCheckout(
  shift: ShiftMode,
  cartItems: CartItem[],
  details: OrderCustomerDetails
) {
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

  const previewPath = buildTicketPath(
    encodeTicketPayload(createTicketPayload(shift, cartItems, details, "Hoy"))
  );

  const sendWhatsAppOrder = () => {
    const token = buildFreshToken();
    const ticketUrl = buildTicketAbsoluteUrl(token);
    const message = buildWhatsAppOrderMessage(
      shift,
      cartItems,
      details,
      ticketUrl
    );
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  const shareReceiptImage = async () => {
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
          title: `Resumen de pedido · ${STORES_DATA[shift].brandName}`,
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

  return {
    previewPath,
    isSharingImage,
    shareFeedback,
    sendWhatsAppOrder,
    shareReceiptImage,
  };
}
