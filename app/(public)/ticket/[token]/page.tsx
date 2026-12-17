import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_CONFIG } from "@/data";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import { TicketPage } from "@/features/public/pages/ticket-page";
import { decodeTicketPayload } from "@/features/public/utils/ticket-codec";
import { formatPrice } from "@/features/public/utils/whatsapp";

type TicketRouteProps = {
  params: Promise<{ token: string }>;
};

export async function generateMetadata({
  params,
}: TicketRouteProps): Promise<Metadata> {
  const { token } = await params;
  const ticket = decodeTicketPayload(token);

  if (!ticket) {
    return {
      title: `Boleta de pedido · ${SITE_CONFIG.groupName}`,
      description: "Resumen visual de pedido digital.",
    };
  }

  const brandName = SHIFT_DATA[ticket.shift].brandName;
  const itemsPreview = ticket.items
    .slice(0, 3)
    .map((item) => `${item.qty}x ${item.name}`)
    .join(", ");
  const extraCount =
    ticket.items.length > 3 ? ` y ${ticket.items.length - 3} más` : "";

  return {
    title: `Pedido #${ticket.code} (${formatPrice(ticket.total)}) · ${brandName}`,
    description: `${itemsPreview}${extraCount}${ticket.customerName ? ` — Cliente: ${ticket.customerName}` : ""}`,
  };
}

async function TicketContent({ params }: TicketRouteProps) {
  const { token } = await params;
  const ticket = decodeTicketPayload(token);

  if (!ticket) {
    notFound();
  }

  return <TicketPage ticket={ticket} />;
}

export default function TicketRoutePage({ params }: TicketRouteProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-sm font-semibold text-muted-foreground">
          Cargando boleta del pedido...
        </div>
      }
    >
      <TicketContent params={params} />
    </Suspense>
  );
}
