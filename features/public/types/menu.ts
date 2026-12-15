export type ShiftMode = "day" | "night";

export type DeliveryMethod = "delivery" | "pickup" | "table";

export type PaymentMethod = "yape_plin" | "cash" | "card";

export type OptionSelectionType = "single" | "multiple" | "quantity";

export interface MenuOptionItem {
  id: string;
  label: string;
  price?: number;
}

export interface MenuOptionGroup {
  id: string;
  title: string;
  subtitle?: string;
  required: boolean;
  type: OptionSelectionType;
  minSelect?: number;
  maxSelect?: number;
  options: MenuOptionItem[];
}

export interface SelectedOptionSummary {
  groupId: string;
  groupTitle: string;
  optionId: string;
  optionLabel: string;
  quantity: number;
  unitPrice: number;
}

export interface MenuCategory {
  id: string;
  label: string;
  emoji: string;
}

export interface MenuItem {
  id: string;
  slug: string;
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
  optionGroups?: MenuOptionGroup[];
}

export interface PromoHighlight {
  id: string;
  title: string;
  subtitle: string;
  categoryId: string;
  image: string;
}

export interface CartItem {
  cartEntryId: string;
  item: MenuItem;
  quantity: number;
  unitPrice: number;
  selectedOptions: SelectedOptionSummary[];
  specialInstructions?: string;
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

export interface CustomerLocation {
  lat: number;
  lng: number;
  address: string;
}

export interface OrderCustomerDetails {
  customerName: string;
  deliveryMethod: DeliveryMethod;
  addressOrTable: string;
  paymentMethod: PaymentMethod;
  location?: CustomerLocation | null;
}
