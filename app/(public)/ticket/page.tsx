import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import { TicketPage } from "@/features/public/pages/ticket-page";
import { decodeTicketPayload } from "@/features/public/utils/ticket-codec";
import { formatPrice } from "@/features/public/utils/whatsapp";

type TicketSearchProps = {
  searchParams: Promise<{ d?: string }>;
};

export async function generateMetadata({
  searchParams,
}: TicketSearchProps): Promise<Metadata> {
  const { d } = await searchParams;
  const ticket = d ? decodeTicketPayload(d) : null;

  if (!ticket || !d) {
    return {
      title: `Boleta de pedido · ${SITE_CONFIG.groupName}`,
      description: "Resumen visual de pedido digital.",
      robots: { index: false, follow: false },
    };
  }

  const brandName = SHIFT_DATA[ticket.shift].brandName;
  const itemsPreview = ticket.items
    .slice(0, 3)
    .map((item) => `${item.qty}x ${item.name}`)
    .join(", ");
  const extraCount =
    ticket.items.length > 3 ? ` y ${ticket.items.length - 3} más` : "";

  const title = `Pedido #${ticket.code} (${formatPrice(ticket.total)}) · ${brandName}`;
  const description = `${itemsPreview}${extraCount}${ticket.customerName ? ` — Cliente: ${ticket.customerName}` : ""}`;
  const ogImageUrl = `/api/ticket-og?d=${encodeURIComponent(d)}`;

  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: {
      type: "website",
      locale: "es_PE",
      title,
      description,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

async function TicketQueryContent({ searchParams }: TicketSearchProps) {
  const { d } = await searchParams;
  const ticket = d ? decodeTicketPayload(d) : null;

  if (!ticket) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center text-foreground">
        <p className="font-display text-lg font-extrabold">
          No pudimos abrir esta boleta
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          El enlace del pedido está incompleto o vencido.
        </p>
        <Link
          href="/"
          className="mt-5 text-sm font-semibold text-foreground underline underline-offset-4 hover:text-cta"
        >
          Volver a la carta
        </Link>
      </div>
    );
  }

  return <TicketPage ticket={ticket} />;
}

export default function TicketQueryRoutePage({
  searchParams,
}: TicketSearchProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-background text-sm font-semibold text-muted-foreground">
          Cargando boleta del pedido...
        </div>
      }
    >
      <TicketQueryContent searchParams={searchParams} />
    </Suspense>
  );
}
