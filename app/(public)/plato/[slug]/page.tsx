import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ALL_MENU_ITEMS,
  SHIFT_DATA,
  getMenuItemBySlug,
} from "@/features/public/data/menu-data";
import { ProductDetailPage } from "@/features/public/pages/product-detail";
import { formatPrice } from "@/features/public/utils/whatsapp";

type DishRouteProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return ALL_MENU_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: DishRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);

  if (!item) {
    return {
      title: "Plato no encontrado",
    };
  }

  const brandName = SHIFT_DATA[item.shift].brandName;
  const title = `${item.name} (${formatPrice(item.price)})`;
  const description = `${item.description} Pídelo online en ${brandName} por WhatsApp.`;

  return {
    title,
    description,
    alternates: {
      canonical: `/plato/${item.slug}`,
    },
    openGraph: {
      type: "website",
      locale: "es_PE",
      url: `/plato/${item.slug}`,
      title: `${title} · ${brandName}`,
      description,
      images: [
        {
          url: "/images/og-cover.jpg?v=2",
          width: 1200,
          height: 630,
          type: "image/jpeg",
          alt: `${item.name} · ${brandName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · ${brandName}`,
      description,
      images: ["/images/og-cover.jpg?v=2"],
    },
  };
}

export default async function DishDetailRoute({ params }: DishRouteProps) {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);

  if (!item) {
    notFound();
  }

  return <ProductDetailPage item={item} />;
}
