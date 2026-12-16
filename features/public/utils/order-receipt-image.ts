import { SHIFT_DATA } from "@/features/public/data/menu-data";
import type {
  CartItem,
  DeliveryMethod,
  OrderCustomerDetails,
  ShiftMode,
} from "@/features/public/types/menu";
import { formatPrice } from "@/features/public/utils/whatsapp";

const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  delivery: "Delivery a domicilio",
  pickup: "Para llevar (Recojo en local)",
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
 * Genera una imagen PNG formal y limpia con el resumen del pedido
 * lista para compartir mediante Web Share API o descargar.
 */
export async function generateOrderReceiptFile(
  shift: ShiftMode,
  cartItems: CartItem[],
  details: OrderCustomerDetails
): Promise<File> {
  const width = 800;
  const padX = 64;
  const contentWidth = width - padX * 2;
  const isDay = shift === "day";

  const colors = {
    bg: "#F8FAFC",
    paper: "#FFFFFF",
    accentBar: isDay ? "#0B2E4E" : "#D32F2F",
    ink: "#0F172A",
    muted: "#64748B",
    border: "#E2E8F0",
    strongBorder: "#CBD5E1",
  };

  let estimatedItemsHeight = 0;
  for (const entry of cartItems) {
    estimatedItemsHeight += 48;
    estimatedItemsHeight += entry.selectedOptions.length * 24;
    if (entry.specialInstructions) estimatedItemsHeight += 26;
    estimatedItemsHeight += 16;
  }

  const height = Math.max(620, 420 + estimatedItemsHeight);
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    throw new Error("No se pudo inicializar el canvas para generar la boleta.");
  }

  // Fondo neutro suave
  ctx.fillStyle = colors.bg;
  ctx.fillRect(0, 0, width, height);

  // Hoja blanca formal
  const cardX = 32;
  const cardY = 32;
  const cardW = width - 64;
  const cardH = height - 64;

  ctx.fillStyle = colors.paper;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 20);
  ctx.fill();

  ctx.strokeStyle = colors.border;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Línea superior discreta de acento (6px)
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, 6, [20, 20, 0, 0]);
  ctx.clip();
  ctx.fillStyle = colors.accentBar;
  ctx.fillRect(cardX, cardY, cardW, 6);
  ctx.restore();

  const shiftInfo = SHIFT_DATA[shift];
  const now = new Date();
  const timeLabel = now.toLocaleTimeString("es-PE", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // Encabezado formal
  let y = cardY + 62;
  ctx.fillStyle = colors.ink;
  ctx.font = "800 28px system-ui, -apple-system, sans-serif";
  ctx.fillText(shiftInfo.brandName, padX, y);

  ctx.fillStyle = colors.muted;
  ctx.font = "600 14px system-ui, -apple-system, sans-serif";
  const rightMeta = `COMPROBANTE · ${timeLabel}`;
  const metaWidth = ctx.measureText(rightMeta).width;
  ctx.fillText(rightMeta, width - padX - metaWidth, y - 4);

  y += 26;
  ctx.fillStyle = colors.muted;
  ctx.font = "500 15px system-ui, -apple-system, sans-serif";
  ctx.fillText(shiftInfo.brandSubtitle, padX, y);

  // Separador
  y += 26;
  ctx.strokeStyle = colors.border;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(width - padX, y);
  ctx.stroke();

  // Encabezado de tabla
  y += 32;
  ctx.fillStyle = colors.muted;
  ctx.font = "700 13px system-ui, -apple-system, sans-serif";
  ctx.fillText("DETALLE DEL PEDIDO", padX, y);
  const impLabel = "IMPORTE";
  ctx.fillText(impLabel, width - padX - ctx.measureText(impLabel).width, y);

  y += 16;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(width - padX, y);
  ctx.stroke();

  y += 32;
  let total = 0;

  for (const entry of cartItems) {
    const lineTotal = entry.unitPrice * entry.quantity;
    total += lineTotal;

    ctx.fillStyle = colors.ink;
    ctx.font = "600 19px system-ui, -apple-system, sans-serif";
    ctx.fillText(`${entry.quantity}x  ${entry.item.name}`, padX, y);

    const priceText = formatPrice(lineTotal);
    ctx.fillText(
      priceText,
      width - padX - ctx.measureText(priceText).width,
      y
    );
    y += 24;

    if (entry.selectedOptions.length > 0) {
      ctx.fillStyle = colors.muted;
      ctx.font = "500 15px system-ui, -apple-system, sans-serif";
      for (const opt of entry.selectedOptions) {
        const qtyPrefix = opt.quantity > 1 ? `${opt.quantity}x ` : "";
        const extra =
          opt.unitPrice > 0
            ? ` (+${formatPrice(opt.unitPrice * opt.quantity)})`
            : "";
        ctx.fillText(`${qtyPrefix}${opt.optionLabel}${extra}`, padX + 34, y);
        y += 22;
      }
    }

    if (entry.specialInstructions) {
      ctx.fillStyle = colors.muted;
      ctx.font = "italic 14px system-ui, -apple-system, sans-serif";
      ctx.fillText(`Nota: ${entry.specialInstructions}`, padX + 34, y);
      y += 22;
    }

    y += 8;
    ctx.strokeStyle = colors.border;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, y);
    ctx.lineTo(width - padX, y);
    ctx.stroke();
    y += 26;
  }

  // Fila de Total formal
  ctx.strokeStyle = colors.strongBorder;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(padX, y - 14);
  ctx.lineTo(width - padX, y - 14);
  ctx.stroke();

  y += 22;
  ctx.fillStyle = colors.muted;
  ctx.font = "600 18px system-ui, -apple-system, sans-serif";
  ctx.fillText("Total estimado", padX, y);

  const totalText = formatPrice(total);
  ctx.fillStyle = colors.ink;
  ctx.font = "800 30px system-ui, -apple-system, sans-serif";
  ctx.fillText(totalText, width - padX - ctx.measureText(totalText).width, y);

  // Datos de entrega
  y += 46;
  ctx.strokeStyle = colors.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padX, y);
  ctx.lineTo(width - padX, y);
  ctx.stroke();

  y += 30;
  ctx.fillStyle = colors.muted;
  ctx.font = "700 13px system-ui, -apple-system, sans-serif";
  ctx.fillText("DATOS DE ENTREGA", padX, y);
  y += 26;

  ctx.fillStyle = colors.ink;
  ctx.font = "500 16px system-ui, -apple-system, sans-serif";

  const infoLines: string[] = [
    `Modalidad: ${DELIVERY_LABELS[details.deliveryMethod]}`,
  ];

  if (details.customerName.trim()) {
    infoLines.unshift(`Cliente: ${details.customerName.trim()}`);
  }

  if (details.deliveryMethod === "delivery") {
    const addr = details.address.trim() || details.location?.address || "";
    if (addr) infoLines.push(`Dirección: ${addr}`);
    if (details.deliveryDetail.trim()) {
      infoLines.push(`Referencia: ${details.deliveryDetail.trim()}`);
    }
  }

  for (const line of infoLines) {
    const wrapped = wrapCanvasText(ctx, line, contentWidth);
    for (const row of wrapped) {
      ctx.fillText(row, padX, y);
      y += 24;
    }
  }

  // Pie discreto
  ctx.fillStyle = colors.muted;
  ctx.font = "500 13px system-ui, -apple-system, sans-serif";
  ctx.fillText(
    `Comprobante informativo · ${shiftInfo.brandName}`,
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
