export type ShiftMode = "day" | "night";

export type DeliveryMethod = "delivery" | "pickup" | "table";

export type PaymentMethod = "yape_plin" | "cash" | "card";

export interface MenuCategory {
  id: string;
  label: string;
  emoji: string;
}

export interface MenuItem {
  id: string;
  shift: ShiftMode;
  categoryId: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  badge?: string;
  spicyLevel?: 1 | 2 | 3;
  serves?: string;
  accentIcon: string;
  image: string;
}

export interface PromoHighlight {
  id: string;
  title: string;
  subtitle: string;
  categoryId: string;
  image: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface ShiftContent {
  mode: ShiftMode;
  brandName: string;
  brandSubtitle: string;
  logo: string;
  toggleLabel: string;
  scheduleLabel: string;
  badgeText: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  heroImage: string;
  promoBanner: {
    tag: string;
    title: string;
    description: string;
    itemId: string;
  };
  highlights: PromoHighlight[];
  categories: MenuCategory[];
  items: MenuItem[];
}

export interface OrderCustomerDetails {
  customerName: string;
  deliveryMethod: DeliveryMethod;
  addressOrTable: string;
  paymentMethod: PaymentMethod;
  notes: string;
}
