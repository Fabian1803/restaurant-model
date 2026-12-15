import type {
  CartItem,
  DeliveryMethod,
  OrderCustomerDetails,
  ShiftMode,
} from "@/features/public/types/menu";

export interface TicketOptionEntry {
  label: string;
  qty: number;
  price: number;
}

export interface TicketItemEntry {
  name: string;
  qty: number;
  unitPrice: number;
  options?: TicketOptionEntry[];
  note?: string;
}

export interface TicketOrderPayload {
  code: string;
  shift: ShiftMode;
  createdAt: string;
  customerName: string;
  deliveryMethod: DeliveryMethod;
  address: string;
  deliveryDetail: string;
  gps?: { lat: number; lng: number };
  items: TicketItemEntry[];
  total: number;
}

interface CompactTicketPayload {
  id: string;
  s: ShiftMode;
  at: string;
  n: string;
  d: DeliveryMethod;
  a: string;
  r?: string;
  g?: [number, number];
  t: number;
  i: {
    n: string;
    q: number;
    u: number;
    o?: [string, number, number][];
    m?: string;
  }[];
}

function toBase64Url(input: string): string {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(input, "utf-8")
      .toString("base64")
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }

  const bytes = new TextEncoder().encode(input);
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function fromBase64Url(token: string): string {
  const padded = token
    .replace(/-/g, "+")
    .replace(/_/g, "/")
    .padEnd(Math.ceil(token.length / 4) * 4, "=");

  if (typeof Buffer !== "undefined") {
    return Buffer.from(padded, "base64").toString("utf-8");
  }

  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function buildOrderCode(total: number, itemCount: number): string {
  const hash = Math.abs(Math.round(total * 37) + itemCount * 101)
    .toString(36)
    .toUpperCase()
    .slice(0, 4)
    .padStart(4, "0");
  return `7M-${hash}`;
}

export function createTicketPayload(
  shift: ShiftMode,
  cartItems: CartItem[],
  details: OrderCustomerDetails,
  createdAtLabel = "Hoy"
): TicketOrderPayload {
  const items: TicketItemEntry[] = cartItems.map((entry) => ({
    name: entry.item.name,
    qty: entry.quantity,
    unitPrice: entry.unitPrice,
    options:
      entry.selectedOptions.length > 0
        ? entry.selectedOptions.map((opt) => ({
            label: opt.optionLabel,
            qty: opt.quantity,
            price: opt.unitPrice,
          }))
        : undefined,
    note: entry.specialInstructions,
  }));

  const total = cartItems.reduce(
    (sum, entry) => sum + entry.unitPrice * entry.quantity,
    0
  );

  const address =
    details.deliveryMethod === "delivery"
      ? details.address.trim() || details.location?.address || ""
      : "";

  return {
    code: buildOrderCode(total, cartItems.length),
    shift,
    createdAt: createdAtLabel,
    customerName: details.customerName.trim(),
    deliveryMethod: details.deliveryMethod,
    address,
    deliveryDetail:
      details.deliveryMethod === "delivery"
        ? details.deliveryDetail.trim()
        : "",
    gps:
      details.deliveryMethod === "delivery" && details.location
        ? { lat: details.location.lat, lng: details.location.lng }
        : undefined,
    items,
    total,
  };
}

export function encodeTicketPayload(payload: TicketOrderPayload): string {
  const compact: CompactTicketPayload = {
    id: payload.code,
    s: payload.shift,
    at: payload.createdAt,
    n: payload.customerName,
    d: payload.deliveryMethod,
    a: payload.address,
    r: payload.deliveryDetail || undefined,
    g: payload.gps
      ? [
          Number(payload.gps.lat.toFixed(5)),
          Number(payload.gps.lng.toFixed(5)),
        ]
      : undefined,
    t: Number(payload.total.toFixed(2)),
    i: payload.items.map((item) => ({
      n: item.name,
      q: item.qty,
      u: Number(item.unitPrice.toFixed(2)),
      o: item.options?.map((opt) => [opt.label, opt.qty, opt.price]),
      m: item.note,
    })),
  };

  return toBase64Url(JSON.stringify(compact));
}

export function decodeTicketPayload(token: string): TicketOrderPayload | null {
  try {
    const raw = fromBase64Url(decodeURIComponent(token));
    const parsed = JSON.parse(raw) as Partial<CompactTicketPayload>;

    if (
      !parsed ||
      (parsed.s !== "day" && parsed.s !== "night") ||
      !Array.isArray(parsed.i) ||
      typeof parsed.t !== "number"
    ) {
      return null;
    }

    return {
      code: parsed.id || "7M-0001",
      shift: parsed.s,
      createdAt: parsed.at || "Hoy",
      customerName: parsed.n || "",
      deliveryMethod: parsed.d === "pickup" ? "pickup" : "delivery",
      address: parsed.a || "",
      deliveryDetail: parsed.r || "",
      gps:
        Array.isArray(parsed.g) && parsed.g.length === 2
          ? { lat: parsed.g[0], lng: parsed.g[1] }
          : undefined,
      total: parsed.t,
      items: parsed.i.map((entry) => ({
        name: entry.n,
        qty: entry.q,
        unitPrice: entry.u,
        options: entry.o?.map(([label, qty, price]) => ({
          label,
          qty,
          price,
        })),
        note: entry.m,
      })),
    };
  } catch {
    return null;
  }
}

export function buildTicketPath(token: string): string {
  return `/ticket/${token}`;
}

export function buildTicketAbsoluteUrl(token: string): string {
  const path = buildTicketPath(token);
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}${path}`;
  }
  return path;
}
