import { ALL_MENU_ITEMS, SITE_CONFIG, isValidStoreId } from "@/data";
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
  s: ShiftMode | "day" | "night";
  at: string;
  n?: string;
  d: DeliveryMethod;
  a?: string;
  r?: string;
  g?: [number, number];
  t: number;
  i: {
    /** Índice del plato en ALL_MENU_ITEMS para acortar la URL */
    x?: number;
    /** Nombre directo (respaldo si no hay índice) */
    n?: string;
    q: number;
    u: number;
    o?: [string, number, number][];
    m?: string;
  }[];
}

const BASE62_ALPHABET =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

/**
 * Codifica texto UTF-8 a una cadena alfanumérica pura [0-9A-Za-z] (Base62).
 * Evita "_", "~", "*" y "." para que WhatsApp nunca rompa ni formatee el enlace.
 */
function encodeBase62(input: string): string {
  const utf8 = new TextEncoder().encode(input);
  // Byte centinela 0x01 al inicio para preservar ceros iniciales
  let value = BigInt(1);
  const byteBase = BigInt(256);

  for (const byte of utf8) {
    value = value * byteBase + BigInt(byte);
  }

  const base = BigInt(62);
  let encoded = "";
  while (value > BigInt(0)) {
    const remainder = Number(value % base);
    encoded = BASE62_ALPHABET[remainder] + encoded;
    value = value / base;
  }

  return encoded || "0";
}

function decodeBase62(token: string): string {
  const base = BigInt(62);
  let value = BigInt(0);

  for (const char of token) {
    const idx = BASE62_ALPHABET.indexOf(char);
    if (idx === -1) {
      throw new Error("Caracter inválido en token Base62");
    }
    value = value * base + BigInt(idx);
  }

  const bytes: number[] = [];
  const byteBase = BigInt(256);
  while (value > BigInt(0)) {
    bytes.push(Number(value % byteBase));
    value = value / byteBase;
  }
  bytes.reverse();

  // Quita el byte centinela 0x01
  if (bytes[0] !== 1) {
    throw new Error("Sentinel inválido en token Base62");
  }

  return new TextDecoder().decode(new Uint8Array(bytes.slice(1)));
}

/** Respaldo para decodificar enlaces antiguos en Base64URL */
function decodeLegacyBase64Url(token: string): string {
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
  return `${SITE_CONFIG.orderCodePrefix}-${hash}`;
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
    n: payload.customerName || undefined,
    d: payload.deliveryMethod,
    a: payload.address || undefined,
    r: payload.deliveryDetail || undefined,
    g: payload.gps
      ? [
          Number(payload.gps.lat.toFixed(5)),
          Number(payload.gps.lng.toFixed(5)),
        ]
      : undefined,
    t: Number(payload.total.toFixed(2)),
    i: payload.items.map((item) => {
      const catalogIndex = ALL_MENU_ITEMS.findIndex(
        (menuItem) => menuItem.name === item.name
      );
      return {
        ...(catalogIndex >= 0 ? { x: catalogIndex } : { n: item.name }),
        q: item.qty,
        u: Number(item.unitPrice.toFixed(2)),
        o: item.options?.map((opt) => [opt.label, opt.qty, opt.price]),
        m: item.note,
      };
    }),
  };

  return encodeBase62(JSON.stringify(compact));
}

export function decodeTicketPayload(token: string): TicketOrderPayload | null {
  const cleanToken = decodeURIComponent(token).trim();
  if (!cleanToken) return null;

  let rawJson: string | null = null;

  // 1. Intenta Base62 (formato nuevo seguro para WhatsApp)
  try {
    rawJson = decodeBase62(cleanToken);
  } catch {
    // 2. Respaldo para enlaces antiguos Base64URL
    try {
      rawJson = decodeLegacyBase64Url(cleanToken);
    } catch {
      return null;
    }
  }

  try {
    const parsed = JSON.parse(rawJson) as Partial<CompactTicketPayload>;

    if (!parsed || !Array.isArray(parsed.i) || typeof parsed.t !== "number") {
      return null;
    }

    const mappedShift: ShiftMode | null =
      parsed.s === "day"
        ? "cevicheria"
        : parsed.s === "night"
          ? "burgers"
          : parsed.s && isValidStoreId(parsed.s)
            ? parsed.s
            : null;

    if (!mappedShift) {
      return null;
    }

    return {
      code: parsed.id || `${SITE_CONFIG.orderCodePrefix}-0001`,
      shift: mappedShift,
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
        name:
          typeof entry.x === "number" && ALL_MENU_ITEMS[entry.x]
            ? ALL_MENU_ITEMS[entry.x].name
            : entry.n || "Plato",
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
  return `/ticket?d=${token}`;
}

export function buildTicketAbsoluteUrl(token: string): string {
  const path = buildTicketPath(token);
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}${path}`;
  }
  return path;
}
