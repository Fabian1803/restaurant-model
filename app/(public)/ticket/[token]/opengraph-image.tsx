import { ImageResponse } from "next/og";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import { decodeTicketPayload } from "@/features/public/utils/ticket-codec";
import { formatPrice } from "@/features/public/utils/whatsapp";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const DELIVERY_LABELS = {
  delivery: "Delivery",
  pickup: "Recojo en local",
  table: "En mesa",
} as const;

const PAYMENT_LABELS = {
  yape_plin: "Yape / Plin",
  cash: "Efectivo",
  card: "Tarjeta",
} as const;

export default async function OpenGraphTicketImage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const ticket = decodeTicketPayload(token);

  const isDay = !ticket || ticket.shift === "day";
  const bg = isDay ? "#0B2E4E" : "#121212";
  const accent = isDay ? "#2596BE" : "#D32F2F";
  const brandName = ticket
    ? SHIFT_DATA[ticket.shift].brandName
    : "Los 7 Machos";

  const previewItems = ticket ? ticket.items.slice(0, 4) : [];
  const remainingCount = ticket ? Math.max(0, ticket.items.length - 4) : 0;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: bg,
          color: "#FFFFFF",
          padding: "52px 64px",
          fontFamily: "sans-serif",
          borderTop: `14px solid ${accent}`,
        }}
      >
        {/* Cabecera */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 20,
                fontWeight: 700,
                color: "#F59E0B",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {isDay ? "TURNO DÍA · CEVICHERÍA" : "TURNO NOCHE · FAST FOOD"}
            </span>
            <span
              style={{
                fontSize: 48,
                fontWeight: 800,
                marginTop: 6,
                lineHeight: 1.1,
              }}
            >
              {brandName}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              background: "rgba(255,255,255,0.1)",
              padding: "14px 24px",
              borderRadius: 18,
            }}
          >
            <span style={{ fontSize: 18, opacity: 0.8 }}>BOLETA DIGITAL</span>
            <span style={{ fontSize: 30, fontWeight: 800, color: "#F59E0B" }}>
              #{ticket?.code ?? "7M-0001"}
            </span>
          </div>
        </div>

        {/* Resumen de platos */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: 24,
            padding: "28px 34px",
          }}
        >
          {previewItems.map((item, index) => (
            <div
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: 26,
              }}
            >
              <span style={{ fontWeight: 700 }}>
                {item.qty}x {item.name}
              </span>
              <span style={{ fontWeight: 700, opacity: 0.9 }}>
                {formatPrice(item.unitPrice * item.qty)}
              </span>
            </div>
          ))}
          {remainingCount > 0 && (
            <span style={{ fontSize: 20, opacity: 0.7 }}>
              + {remainingCount} {remainingCount === 1 ? "plato más" : "platos más"} en la boleta
            </span>
          )}
        </div>

        {/* Pie con cliente + total */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            {ticket?.customerName && (
              <span style={{ fontSize: 24, fontWeight: 700 }}>
                Cliente: {ticket.customerName}
              </span>
            )}
            <span style={{ fontSize: 20, opacity: 0.8 }}>
              {ticket
                ? `${DELIVERY_LABELS[ticket.deliveryMethod]} · ${PAYMENT_LABELS[ticket.paymentMethod]}`
                : "Pedido directo por WhatsApp"}
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 16,
              background: "#F59E0B",
              color: "#121212",
              padding: "16px 32px",
              borderRadius: 20,
            }}
          >
            <span style={{ fontSize: 22, fontWeight: 700 }}>TOTAL</span>
            <span style={{ fontSize: 42, fontWeight: 900 }}>
              {formatPrice(ticket?.total ?? 0)}
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
