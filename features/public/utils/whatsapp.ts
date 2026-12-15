import { SITE_CONTACT } from "@/data";
import { RESTAURANT_CONFIG, SHIFT_DATA } from "@/features/public/data/menu-data";
import type {
  CartItem,
  DeliveryMethod,
  OrderCustomerDetails,
  PaymentMethod,
  ShiftMode,
} from "@/features/public/types/menu";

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

export function formatPrice(amount: number): string {
  return `${RESTAURANT_CONFIG.currencySymbol} ${amount.toFixed(2)}`;
}

export function buildGoogleMapsLink(lat: number, lng: number): string {
  return `https://maps.google.com/?q=${lat.toFixed(6)},${lng.toFixed(6)}`;
}

export function buildWhatsAppOrderMessage(
  shift: ShiftMode,
  cartItems: CartItem[],
  details: OrderCustomerDetails,
  ticketUrl?: string
): string {
  const brandName = SHIFT_DATA[shift].brandName;
  const shiftTitle =
    shift === "day"
      ? "Turno Día · Cevichería"
      : "Turno Noche · Fast Food";

  const lines: string[] = [
    `¡Hola *${brandName}*! 👋`,
    `Quisiera realizar el siguiente pedido:`,
    ``,
    `*${shiftTitle}*`,
    `────────────────────`,
  ];

  let total = 0;

  for (const entry of cartItems) {
    const subtotal = entry.unitPrice * entry.quantity;
    total += subtotal;
    lines.push(
      `• ${entry.quantity}x ${entry.item.name} — ${formatPrice(subtotal)}`
    );

    if (entry.selectedOptions.length > 0) {
      for (const opt of entry.selectedOptions) {
        const qtyPrefix = opt.quantity > 1 ? `${opt.quantity}x ` : "";
        const priceSuffix =
          opt.unitPrice > 0
            ? ` (+${formatPrice(opt.unitPrice * opt.quantity)})`
            : "";
        lines.push(
          `   ◦ ${opt.groupTitle}: ${qtyPrefix}${opt.optionLabel}${priceSuffix}`
        );
      }
    }

    if (entry.specialInstructions) {
      lines.push(`   ◦ Nota: ${entry.specialInstructions}`);
    }
  }

  lines.push(`────────────────────`);
  lines.push(`*Total estimado: ${formatPrice(total)}*`);
  lines.push(``);
  lines.push(`📋 *Datos del pedido*`);

  if (details.customerName.trim()) {
    lines.push(`• Nombre: ${details.customerName.trim()}`);
  }

  lines.push(`• Modalidad: ${DELIVERY_LABELS[details.deliveryMethod]}`);

  if (details.deliveryMethod === "delivery") {
    const addressText =
      details.addressOrTable.trim() || details.location?.address || "";
    if (addressText) {
      lines.push(`• Dirección: ${addressText}`);
    }
    if (details.location) {
      lines.push(
        `• Ubicación GPS: ${buildGoogleMapsLink(details.location.lat, details.location.lng)}`
      );
    }
  } else if (
    details.deliveryMethod === "table" &&
    details.addressOrTable.trim()
  ) {
    lines.push(`• Mesa N°: ${details.addressOrTable.trim()}`);
  }

  lines.push(`• Pago: ${PAYMENT_LABELS[details.paymentMethod]}`);

  if (ticketUrl) {
    lines.push(``);
    lines.push(`🧾 *Ver boleta visual del pedido:*`);
    lines.push(ticketUrl);
  }

  lines.push(``);
  lines.push(`¡Muchas gracias!`);

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONTACT.whatsapp.number.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
