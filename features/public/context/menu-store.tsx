"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import type {
  CartItem,
  MenuItem,
  ShiftContent,
  ShiftMode,
} from "@/features/public/types/menu";

interface MenuStoreContextValue {
  shift: ShiftMode;
  shiftContent: ShiftContent;
  setShift: (mode: ShiftMode) => void;
  toggleShift: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  activeCategory: string;
  setActiveCategory: (categoryId: string) => void;
  cartItems: CartItem[];
  totalItems: number;
  subtotal: number;
  getItemQuantity: (itemId: string) => number;
  addItem: (item: MenuItem) => void;
  decrementItem: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const MenuStoreContext = createContext<MenuStoreContextValue | null>(null);

export function MenuStoreProvider({ children }: { children: ReactNode }) {
  const [shift, setShiftState] = useState<ShiftMode>("day");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryByShift, setSelectedCategoryByShift] = useState<
    Record<ShiftMode, string>
  >({
    day: "all",
    night: "all",
  });
  const [carts, setCarts] = useState<Record<ShiftMode, CartItem[]>>({
    day: [],
    night: [],
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  const activeCategory = selectedCategoryByShift[shift];

  const setActiveCategory = useCallback(
    (categoryId: string) => {
      setSelectedCategoryByShift((prev) => ({
        ...prev,
        [shift]: categoryId,
      }));
    },
    [shift]
  );

  // Sincroniza el atributo data-theme del HTML con el turno activo
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", shift);
  }, [shift]);

  const setShift = useCallback((mode: ShiftMode) => {
    setShiftState(mode);
    setSearchQuery("");
  }, []);

  const toggleShift = useCallback(() => {
    setShiftState((prev) => (prev === "day" ? "night" : "day"));
    setSearchQuery("");
  }, []);

  const cartItems = carts[shift];

  const getItemQuantity = useCallback(
    (itemId: string) => {
      const found = carts[shift].find((entry) => entry.item.id === itemId);
      return found ? found.quantity : 0;
    },
    [carts, shift]
  );

  const addItem = useCallback((item: MenuItem) => {
    setCarts((prev) => {
      const targetCart = prev[item.shift];
      const existing = targetCart.find((entry) => entry.item.id === item.id);
      const updatedCart = existing
        ? targetCart.map((entry) =>
            entry.item.id === item.id
              ? { ...entry, quantity: entry.quantity + 1 }
              : entry
          )
        : [...targetCart, { item, quantity: 1 }];

      return { ...prev, [item.shift]: updatedCart };
    });
  }, []);

  const decrementItem = useCallback(
    (itemId: string) => {
      setCarts((prev) => {
        const targetCart = prev[shift];
        const updatedCart = targetCart
          .map((entry) =>
            entry.item.id === itemId
              ? { ...entry, quantity: entry.quantity - 1 }
              : entry
          )
          .filter((entry) => entry.quantity > 0);

        return { ...prev, [shift]: updatedCart };
      });
    },
    [shift]
  );

  const removeItem = useCallback(
    (itemId: string) => {
      setCarts((prev) => ({
        ...prev,
        [shift]: prev[shift].filter((entry) => entry.item.id !== itemId),
      }));
    },
    [shift]
  );

  const clearCart = useCallback(() => {
    setCarts((prev) => ({ ...prev, [shift]: [] }));
  }, [shift]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const totalItems = useMemo(
    () => cartItems.reduce((acc, entry) => acc + entry.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () =>
      cartItems.reduce(
        (acc, entry) => acc + entry.item.price * entry.quantity,
        0
      ),
    [cartItems]
  );

  const value = useMemo<MenuStoreContextValue>(
    () => ({
      shift,
      shiftContent: SHIFT_DATA[shift],
      setShift,
      toggleShift,
      searchQuery,
      setSearchQuery,
      activeCategory,
      setActiveCategory,
      cartItems,
      totalItems,
      subtotal,
      getItemQuantity,
      addItem,
      decrementItem,
      removeItem,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
    }),
    [
      shift,
      setShift,
      toggleShift,
      searchQuery,
      activeCategory,
      setActiveCategory,
      cartItems,
      totalItems,
      subtotal,
      getItemQuantity,
      addItem,
      decrementItem,
      removeItem,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
    ]
  );

  return (
    <MenuStoreContext.Provider value={value}>
      {children}
    </MenuStoreContext.Provider>
  );
}

export function useMenuStore() {
  const context = useContext(MenuStoreContext);
  if (!context) {
    throw new Error("useMenuStore debe usarse dentro de MenuStoreProvider");
  }
  return context;
}
