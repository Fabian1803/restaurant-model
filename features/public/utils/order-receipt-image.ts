import { SHIFT_DATA } from "@/features/public/data/menu-data";
import type {
  CartItem,
  DeliveryMethod,
  OrderCustomerDetails,
  PaymentMethod,
  ShiftMode,
} from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";

const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  delivery: "Delivery a domicilio",
  pickup: "Recojo en local",
  table: "Consumo en mesa",
};

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  yape_plin: "Yape / Plin",
  cash: "Efectivo",
  card: "Tarjeta / POS",
};

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Genera una imagen PNG real (File) con el resumen visual del pedido
 * lista para compartir mediante Web Share API o descargar.
 */
export async function generateOrderReceiptFile(
  shift: ShiftMode,
  cartItems: CartItem[],
  details: OrderCustomerDetails
): Promise<File> {
  const width = 820;
  const padX = 56;
  const contentWidth = width - padX * 2;
  const isDay = shift === "day";

  const colors = isDay
    ? {
        bg: "#F8FAFC",
        card: "#FFFFFF",
        headerBg: "#0B2E4E",
        headerAccent: "#2596BE",
        title: "#0B2E4E",
        muted: "#475569",
        border: "#E2E8F0",
        badgeBg: "#F59E0B",
        badgeText: "#0B2E4E",
      }
    : {
        bg: "#111111",
        card: "#1C1C1E",
        headerBg: "#121212",
        headerAccent: "#D32F2F",
        title: "#F9FAFB",
        muted: "#A1A1AA",
        border: "#27272A",
        badgeBg: "#F59E0B",
        badgeText: "#121212",
      };

  // Cálculo dinámico de altura según cantidad de ítems y opciones
  let estimatedItemsHeight = 0;
  for (const entry of cartItems) {
    estimatedItemsHeight += 54;
    estimatedItemsHeight += entry.selectedOptions.length * 24;
    if (entry.specialInstructions) estimatedItemsHeight += 28;
    estimatedItemsHeight += 18;
  }

  const height = Math.max(660, 440 + estimatedItemsHeight);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("No se pudo inicializar el canvas para generar la boleta.");
  }

  // Fondo general
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, width, height);

  // Tarjeta principal del ticket
  const cardX = 28;
  const cardY = 28;
  const cardW = width - 56;
  const cardH = height - 56;

  ctx.fillStyle = colors.card;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 28);
  ctx.fill();

  ctx.strokeStyle = colors.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Cabecera de marca
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, 148, [28, 28, 0, 0]);
  ctx.clip();
  ctx.fillStyle = colors.headerBg;
  ctx.fillRect(cardX, cardY, cardW, 148);

  // Franja de acento superior
  ctx.fillStyle = colors.headerAccent;
  ctx.fillRect(cardX, cardY, cardW, 8);
  ctx.restore();

  const brandName = SHIFT_DATA[shift].brandName;
  const subtitle = isDay ? "TURNO DÍA · CEVICHERÍA" : "TURNO NOCHE · FAST FOOD";

  ctx.fillStyle = "#FFFFFF";
  ctx.font = "800 32px system-ui, -apple-system, sans-serif";
  ctx.fillText(brandName, padX, cardY + 68);

  ctx.fillStyle = "rgba(255,255,255,0.78)";
  ctx.font = "600 16px system-ui, -apple-system, sans-serif";
  ctx.fillText(subtitle, padX, cardY + 100);

  const now = new Date();
  const timeLabel = now.toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
  });
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.font = "500 15px system-ui, -apple-system, sans-serif";
  ctx.fillText(`Resumen de pedido · ${timeLabel}`, padX, cardY + 128);

  // Lista de platos
  let y = cardY + 190;
  let total = 0;

  ctx.fillStyle = colors.muted;
  ctx.font = "700 14px system-ui, -apple-system, sans-serif";
  ctx.fillText("DETALLE DEL PEDIDO", padX, y);
  y += 28;

  for (const entry of cartItems) {
    const lineTotal = entry.unitPrice * entry.quantity;
    total += lineTotal;

    // Nombre y precio alineado a la derecha
    ctx.fillStyle = colors.title;
    ctx.font = "700 21px system-ui, -apple-system, sans-serif";
    const itemLabel = `${entry.quantity}x ${entry.item.name}`;
    ctx.fillText(itemLabel, padX, y);

    const priceText = formatPrice(lineTotal);
    const priceWidth = ctx.measureText(priceText).width;
    ctx.fillText(priceText, width - padX - priceWidth, y);
    y += 24;

    // Opciones seleccionadas
    if (entry.selectedOptions.length > 0) {
      ctx.fillStyle = colors.muted;
      ctx.font = "500 16px system-ui, -apple-system, sans-serif";
      for (const opt of entry.selectedOptions) {
        const qtyPrefix = opt.quantity > 1 ? `${opt.quantity}x ` : "";
        const extra =
          opt.unitPrice > 0
            ? ` (+${formatPrice(opt.unitPrice * opt.quantity)})`
            : "";
        ctx.fillText(`• ${qtyPrefix}${opt.optionLabel}${extra}`, padX + 18, y);
        y += 22;
      }
    }

    if (entry.specialInstructions) {
      ctx.fillStyle = colors.muted;
      ctx.font = "italic 15px system-ui, -apple-system, sans-serif";
      ctx.fillText(`Nota: ${entry.specialInstructions}`, padX + 18, y);
      y += 24;
    }

    // Separador sutil
    y += 8;
    ctx.strokeStyle = colors.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, y);
    ctx.lineTo(width - padX, y);
    ctx.stroke();
    y += 26;
  }

  // Caja de Total
  ctx.fillStyle = colors.headerBg;
  ctx.beginPath();
  ctx.roundRect(padX, y, contentWidth, 66, 16);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = "600 20px system-ui, -apple-system, sans-serif";
  ctx.fillText("TOTAL ESTIMADO", padX + 22, y + 40);

  const totalText = formatPrice(total);
  ctx.fillStyle = "#F59E0B";
  ctx.font = "800 28px system-ui, -apple-system, sans-serif";
  const totalWidth = ctx.measureText(totalText).width;
  ctx.fillText(totalText, width - padX - 22 - totalWidth, y + 42);

  y += 100;

  // Datos de entrega y cliente
  ctx.fillStyle = colors.muted;
  ctx.font = "700 14px system-ui, -apple-system, sans-serif";
  ctx.fillText("DATOS DE ENTREGA", padX, y);
  y += 26;

  ctx.fillStyle = colors.title;
  ctx.font = "600 17px system-ui, -apple-system, sans-serif";

  const infoLines: string[] = [
    `Modalidad: ${DELIVERY_LABELS[details.deliveryMethod]}  ·  Pago: ${PAYMENT_LABELS[details.paymentMethod]}`,
  ];

  if (details.customerName.trim()) {
    infoLines.unshift(`Cliente: ${details.customerName.trim()}`);
  }

  if (details.deliveryMethod === "delivery") {
    const addr =
      details.addressOrTable.trim() || details.location?.address || "";
    if (addr) infoLines.push(`Dirección: ${addr}`);
    if (details.location) {
      infoLines.push(
        `GPS: ${details.location.lat.toFixed(5)}, ${details.location.lng.toFixed(5)}`
      );
    }
  } else if (
    details.deliveryMethod === "table" &&
    details.addressOrTable.trim()
  ) {
    infoLines.push(`Mesa N°: ${details.addressOrTable.trim()}`);
  }

  for (const line of infoLines) {
    const wrapped = wrapCanvasText(ctx, line, contentWidth);
    for (const row of wrapped) {
      ctx.fillText(row, padX, y);
      y += 24;
    }
  }

  // Pie del ticket
  ctx.fillStyle = colors.muted;
  ctx.font = "500 14px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    "Pedido generado desde la Carta Digital · Los 7 Machos",
    padX,
    cardY + cardH - 28
  );

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result);
        else reject(new Error("Error al generar la imagen PNG."));
      },
      "image/png",
      0.95
    );
  });

  return new File([blob], "pedido-los-7-machos.png", { type: "image/png" });
}
