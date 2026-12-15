import { notFound } from "next/navigation";
import {
  ALL_MENU_ITEMS,
  getMenuItemBySlug,
} from "@/features/public/data/menu-data";
import { ProductDetailPage } from "@/features/public/pages/product-detail";

export function generateStaticParams() {
  return ALL_MENU_ITEMS.map((item) => ({ slug: item.slug }));
}

export default async function DishDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getMenuItemBySlug(slug);

  if (!item) {
    notFound();
  }

  return <ProductDetailPage item={item} />;
}
