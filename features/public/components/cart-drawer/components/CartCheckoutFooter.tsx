"use client";

import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { FiShare2 } from "react-icons/fi";
import type {
  CartItem,
  OrderCustomerDetails,
  ShiftMode,
} from "@/features/public/types/menu";
import { generateOrderReceiptFile } from "@/features/public/utils/order-receipt-image";
import { formatPrice } from "@/features/public/utils/whatsapp";

interface CartCheckoutFooterProps {
  shift: ShiftMode;
  cartItems: CartItem[];
  details: OrderCustomerDetails;
  subtotal: number;
  whatsappMessage: string;
  whatsappHref: string;
}

export function CartCheckoutFooter({
  shift,
  cartItems,
  details,
  subtotal,
  whatsappMessage,
  whatsappHref,
}: CartCheckoutFooterProps) {
  const [isSharingImage, setIsSharingImage] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const handleShareReceiptImage = async () => {
    setIsSharingImage(true);
    setShareFeedback(null);

    try {
      const receiptFile = await generateOrderReceiptFile(
        shift,
        cartItems,
        details
      );

      // 1. Intenta enviar imagen real mediante Web Share API (móviles y navegadores compatibles)
      if (
        typeof navigator !== "undefined" &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [receiptFile] })
      ) {
        await navigator.share({
          title: "Resumen de pedido · Los 7 Machos",
          text: whatsappMessage,
          files: [receiptFile],
        });
        setShareFeedback("Imagen compartida correctamente.");
        return;
      }

      // 2. Fallback en navegadores de escritorio que no soportan envío de archivos por Web Share
      const downloadUrl = URL.createObjectURL(receiptFile);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = receiptFile.name;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(downloadUrl);

      setShareFeedback(
        "Boleta PNG descargada (tu navegador no soporta Web Share con archivos). Adjúntala en WhatsApp."
      );
    } catch (err) {
      // Si el usuario cancela el panel nativo de compartir, no mostramos error
      if (err instanceof Error && err.name === "AbortError") {
        return;
      }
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

      {/* Botón principal: WhatsApp directo */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-cta px-4 py-3 text-sm font-bold text-cta-foreground shadow-md transition-colors hover:bg-cta-hover"
      >
        <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
        <span>Enviar pedido por WhatsApp</span>
      </a>

      {/* Botón secundario: Enviar imagen real de boleta vía Web Share API */}
      <button
        type="button"
        disabled={isSharingImage}
        onClick={handleShareReceiptImage}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-xs font-bold text-foreground transition-colors hover:border-cta disabled:opacity-60"
      >
        <FiShare2 aria-hidden="true" className="h-4 w-4 text-cta" />
        <span>
          {isSharingImage
            ? "Generando imagen del pedido..."
            : "Enviar boleta como imagen (Web Share)"}
        </span>
      </button>

      {shareFeedback && (
        <p className="text-center text-[11px] font-medium text-muted-foreground">
          {shareFeedback}
        </p>
      )}
    </div>
  );
}
