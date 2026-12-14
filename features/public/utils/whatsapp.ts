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

export function buildWhatsAppOrderMessage(
  shift: ShiftMode,
  cartItems: CartItem[],
  details: OrderCustomerDetails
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

  for (const { item, quantity } of cartItems) {
    const subtotal = item.price * quantity;
    total += subtotal;
    lines.push(`• ${quantity}x ${item.name} — ${formatPrice(subtotal)}`);
  }

  lines.push(`────────────────────`);
  lines.push(`*Total estimado: ${formatPrice(total)}*`);
  lines.push(``);
  lines.push(`📋 *Datos del pedido*`);

  if (details.customerName.trim()) {
    lines.push(`• Nombre: ${details.customerName.trim()}`);
  }

  lines.push(`• Modalidad: ${DELIVERY_LABELS[details.deliveryMethod]}`);

  if (details.deliveryMethod === "delivery" && details.addressOrTable.trim()) {
    lines.push(`• Dirección: ${details.addressOrTable.trim()}`);
  } else if (
    details.deliveryMethod === "table" &&
    details.addressOrTable.trim()
  ) {
    lines.push(`• Mesa N°: ${details.addressOrTable.trim()}`);
  }

  lines.push(`• Pago: ${PAYMENT_LABELS[details.paymentMethod]}`);

  if (details.notes.trim()) {
    lines.push(`• Notas: ${details.notes.trim()}`);
  }

  lines.push(``);
  lines.push(`¡Muchas gracias!`);

  return lines.join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = RESTAURANT_CONFIG.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
