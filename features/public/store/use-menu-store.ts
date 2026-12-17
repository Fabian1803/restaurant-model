"use client";

import { startTransition } from "react";
import { create } from "zustand";
import { DEFAULT_STORE_ID, STORE_ORDER, STORES_DATA } from "@/data";
import type {
  CartItem,
  MenuItem,
  SelectedOptionSummary,
  ShiftContent,
  ShiftMode,
} from "@/types";

export interface AddCustomizedItemPayload {
  item: MenuItem;
  quantity: number;
  selectedOptions: SelectedOptionSummary[];
  specialInstructions?: string;
}

interface MenuStoreState {
  shift: ShiftMode;
  searchQuery: string;
  selectedCategoryByShift: Record<ShiftMode, string>;
  carts: Record<ShiftMode, CartItem[]>;
  isCartOpen: boolean;

  setShift: (mode: ShiftMode) => void;
  toggleShift: () => void;
  setSearchQuery: (query: string) => void;
  setActiveCategory: (categoryId: string) => void;

  addItem: (item: MenuItem) => void;
  addCustomizedItem: (payload: AddCustomizedItemPayload) => void;
  decrementItem: (itemId: string) => void;
  incrementEntry: (cartEntryId: string) => void;
  decrementEntry: (cartEntryId: string) => void;
  removeEntry: (cartEntryId: string) => void;
  clearCart: () => void;

  openCart: () => void;
  closeCart: () => void;
}

function syncDocumentTheme(mode: ShiftMode) {
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", mode);
  }
}

function getNextStoreId(current: ShiftMode): ShiftMode {
  const idx = STORE_ORDER.indexOf(current);
  return STORE_ORDER[(idx + 1) % STORE_ORDER.length];
}

function buildCartEntryId(
  itemId: string,
  selectedOptions: SelectedOptionSummary[],
  specialInstructions?: string
): string {
  const optionsKey = [...selectedOptions]
    .sort((a, b) =>
      `${a.groupId}:${a.optionId}`.localeCompare(`${b.groupId}:${b.optionId}`)
    )
    .map((opt) => `${opt.groupId}:${opt.optionId}x${opt.quantity}`)
    .join("|");
  const noteKey = (specialInstructions ?? "").trim().toLowerCase();
  return `${itemId}__${optionsKey}__${noteKey}`;
}

export const useMenuStoreRaw = create<MenuStoreState>((set, get) => ({
  shift: DEFAULT_STORE_ID,
  searchQuery: "",
  selectedCategoryByShift: {
    cevicheria: "all",
    burgers: "all",
    polleria: "all",
  },
  carts: {
    cevicheria: [],
    burgers: [],
    polleria: [],
  },
  isCartOpen: false,

  setShift: (mode) => {
    if (get().shift === mode) return;
    syncDocumentTheme(mode);
    startTransition(() => {
      set({ shift: mode, searchQuery: "" });
    });
  },

  toggleShift: () => {
    const next = getNextStoreId(get().shift);
    syncDocumentTheme(next);
    startTransition(() => {
      set({ shift: next, searchQuery: "" });
    });
  },

  setSearchQuery: (query) => set({ searchQuery: query }),

  setActiveCategory: (categoryId) =>
    set((state) => ({
      selectedCategoryByShift: {
        ...state.selectedCategoryByShift,
        [state.shift]: categoryId,
      },
    })),

  addItem: (item) =>
    set((state) => {
      const targetCart = state.carts[item.shift];
      const cartEntryId = buildCartEntryId(item.id, [], "");
      const existing = targetCart.find(
        (entry) => entry.cartEntryId === cartEntryId
      );

      const updatedCart = existing
        ? targetCart.map((entry) =>
            entry.cartEntryId === cartEntryId
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          )
        : [
            ...targetCart,
            {
              cartEntryId,
              item,
              quantity: 1,
              unitPrice: item.price,
              selectedOptions: [],
            },
          ];

      return {
        carts: { ...state.carts, [item.shift]: updatedCart },
      };
    }),

  addCustomizedItem: ({
    item,
    quantity,
    selectedOptions,
    specialInstructions,
  }) =>
    set((state) => {
      const cleanNote = specialInstructions?.trim() || undefined;
      const extrasTotal = selectedOptions.reduce(
        (sum, opt) => sum + opt.unitPrice * opt.quantity,
        0
      );
      const unitPrice = item.price + extrasTotal;
      const cartEntryId = buildCartEntryId(
        item.id,
        selectedOptions,
        cleanNote
      );

      const targetCart = state.carts[item.shift];
      const existing = targetCart.find(
        (entry) => entry.cartEntryId === cartEntryId
      );

      const updatedCart = existing
        ? targetCart.map((entry) =>
            entry.cartEntryId === cartEntryId
              ? { ...entry, quantity: entry.quantity + quantity }
              : entry
          )
        : [
            ...targetCart,
            {
              cartEntryId,
              item,
              quantity,
              unitPrice,
              selectedOptions,
              specialInstructions: cleanNote,
            },
          ];

      return {
        carts: { ...state.carts, [item.shift]: updatedCart },
      };
    }),

  decrementItem: (itemId) =>
    set((state) => {
      const targetCart = state.carts[state.shift];
      const lastIndex = [...targetCart]
        .reverse()
        .findIndex((entry) => entry.item.id === itemId);

      if (lastIndex === -1) return state;

      const actualIndex = targetCart.length - 1 - lastIndex;
      const updatedCart = targetCart
        .map((entry, idx) =>
          idx === actualIndex
            ? { ...entry, quantity: entry.quantity - 1 }
            : entry
        )
        .filter((entry) => entry.quantity > 0);

      return {
        carts: { ...state.carts, [state.shift]: updatedCart },
      };
    }),

  incrementEntry: (cartEntryId) =>
    set((state) => ({
      carts: {
        ...state.carts,
        [state.shift]: state.carts[state.shift].map((entry) =>
          entry.cartEntryId === cartEntryId
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        ),
      },
    })),

  decrementEntry: (cartEntryId) =>
    set((state) => ({
      carts: {
        ...state.carts,
        [state.shift]: state.carts[state.shift]
          .map((entry) =>
            entry.cartEntryId === cartEntryId
              ? { ...entry, quantity: entry.quantity - 1 }
              : entry
          )
          .filter((entry) => entry.quantity > 0),
      },
    })),

  removeEntry: (cartEntryId) =>
    set((state) => ({
      carts: {
        ...state.carts,
        [state.shift]: state.carts[state.shift].filter(
          (entry) => entry.cartEntryId !== cartEntryId
        ),
      },
    })),

  clearCart: () =>
    set((state) => ({
      carts: { ...state.carts, [state.shift]: [] },
    })),

  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),
}));

/**
 * Hook principal del store con selectores derivados.
 */
export function useMenuStore() {
  const state = useMenuStoreRaw();
  const shiftContent: ShiftContent = STORES_DATA[state.shift];
  const cartItems = state.carts[state.shift];
  const activeCategory = state.selectedCategoryByShift[state.shift];

  const totalItems = cartItems.reduce((acc, entry) => acc + entry.quantity, 0);
  const subtotal = cartItems.reduce(
    (acc, entry) => acc + entry.unitPrice * entry.quantity,
    0
  );

  const getItemQuantity = (itemId: string) =>
    cartItems
      .filter((entry) => entry.item.id === itemId)
      .reduce((acc, entry) => acc + entry.quantity, 0);

  return {
    shift: state.shift,
    shiftContent,
    setShift: state.setShift,
    toggleShift: state.toggleShift,
    searchQuery: state.searchQuery,
    setSearchQuery: state.setSearchQuery,
    activeCategory,
    setActiveCategory: state.setActiveCategory,
    cartItems,
    totalItems,
    subtotal,
    getItemQuantity,
    addItem: state.addItem,
    addCustomizedItem: state.addCustomizedItem,
    decrementItem: state.decrementItem,
    incrementEntry: state.incrementEntry,
    decrementEntry: state.decrementEntry,
    removeEntry: state.removeEntry,
    removeItem: state.removeEntry,
    clearCart: state.clearCart,
    isCartOpen: state.isCartOpen,
    openCart: state.openCart,
    closeCart: state.closeCart,
  };
}
