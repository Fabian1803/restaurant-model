import {
  ALL_MENU_ITEMS,
  SITE_CONFIG,
  STORES_DATA,
  getMenuItemBySlug,
  getOptionGroupsForItem,
} from "@/data";

/**
 * Puente re-exportado desde @/data para mantener compatibilidad en imports existentes.
 * Toda la información principal del negocio y tiendas vive centralizada en /data y /types.
 */
export const RESTAURANT_CONFIG = {
  name: SITE_CONFIG.groupName,
  currencySymbol: SITE_CONFIG.currencySymbol,
} as const;

export const SHIFT_DATA = STORES_DATA;

export { ALL_MENU_ITEMS, getMenuItemBySlug, getOptionGroupsForItem };
