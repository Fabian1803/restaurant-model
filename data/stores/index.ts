import type { MenuItem, MenuOptionGroup, ShiftContent, StoreId } from "@/types";
import { BURGERS_STORE } from "./burgers";
import { CEVICHERIA_STORE } from "./cevicheria";
import {
  BURGERS_OPTION_GROUPS,
  CEVICHERIA_OPTION_GROUPS,
  POLLERIA_OPTION_GROUPS,
} from "./option-groups";
import { POLLERIA_STORE } from "./polleria";

export const STORE_ORDER: StoreId[] = ["cevicheria", "burgers", "polleria"];

export const DEFAULT_STORE_ID: StoreId = "cevicheria";

export const STORES_DATA: Record<StoreId, ShiftContent> = {
  cevicheria: CEVICHERIA_STORE,
  burgers: BURGERS_STORE,
  polleria: POLLERIA_STORE,
};

export const STORE_OPTION_GROUPS: Record<StoreId, MenuOptionGroup[]> = {
  cevicheria: CEVICHERIA_OPTION_GROUPS,
  burgers: BURGERS_OPTION_GROUPS,
  polleria: POLLERIA_OPTION_GROUPS,
};

export const ALL_MENU_ITEMS: MenuItem[] = STORE_ORDER.flatMap(
  (storeId) => STORES_DATA[storeId].items
);

export function getMenuItemBySlug(slug: string): MenuItem | undefined {
  return ALL_MENU_ITEMS.find((item) => item.slug === slug);
}

export function getOptionGroupsForItem(item: MenuItem): MenuOptionGroup[] {
  if (item.optionGroups) return item.optionGroups;
  return STORE_OPTION_GROUPS[item.shift];
}

export function isValidStoreId(value: string): value is StoreId {
  return value === "cevicheria" || value === "burgers" || value === "polleria";
}
