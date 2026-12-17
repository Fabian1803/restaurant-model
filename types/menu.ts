/**
 * Identificadores de las tiendas / rubros gastronómicos disponibles en el modelo.
 * Para agregar un nuevo rubro, añádelo aquí y crea su archivo en /data/stores/.
 */
export type StoreId = "cevicheria" | "burgers" | "polleria";

/** Alias compatible con el resto de la app */
export type ShiftMode = StoreId;

export type DeliveryMethod = "delivery" | "pickup";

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
  slug: string;
  categoryId?: string;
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

export interface StoreThemeTokens {
  /** Indica si la paleta es oscura (útil para bordes de logo y badges) */
  isDark: boolean;
  /** Color de fondo principal para tarjetas OG / recibos */
  ogBgColor: string;
  /** Color de acento para barras de boleta y canvas PNG */
  accentHex: string;
  /** Clases de header al hacer scroll */
  headerScrolledClass: string;
  /** Gradiente principal de la sección Hero */
  heroSectionClass: string;
  /** Resplandor superior radial-gradient (sin blur pesado en iOS) */
  heroTopGlowClass: string;
  /** Resplandor inferior opcional */
  heroBottomGlowClass?: string;
  /** Color del texto resaltado en el H1 del Hero */
  heroHighlightTextClass: string;
  /** Máscara radial para integrar el plato protagonista con el fondo */
  heroPlateMaskClass: string;
  /** Modo de fusión de la imagen del Hero (ej. mix-blend-multiply en fondos claros) */
  heroPlateBlendClass: string;
  /** Indica si el logo debe renderizarse circular */
  logoRounded: boolean;
  /** Clases del botón flotante cuando muestra esta tienda */
  switcherBadgeClass: string;
  /** Color del punto "Activo" en el footer */
  footerActiveDotClass: string;
  /** Color del texto "Activo" en el footer */
  footerActiveTextClass: string;
}

export interface ShiftContent {
  mode: ShiftMode;
  brandName: string;
  brandSubtitle: string;
  shortLabel: string;
  catalogTitle: string;
  searchPlaceholder: string;
  footerDescription: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  toggleLabel: string;
  scheduleLabel: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  heroImage: string;
  heroImageAlt: string;
  theme: StoreThemeTokens;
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
  address: string;
  deliveryDetail: string;
  location?: CustomerLocation | null;
  isAddressConfirmed: boolean;
}
