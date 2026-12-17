"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMenuStore } from "@/features/public/store";
import type { ShiftMode } from "@/features/public/types/menu";
import {
  MobileMenuCategories,
  MobileMenuDeliveryApps,
  MobileMenuHeader,
  MobileMenuInfo,
  MobileMenuShiftTabs,
  MobileMenuSocials,
} from "./components";
import { useMobileMenuLock } from "./hooks/useMobileMenuLock";

interface HeaderMobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HeaderMobileMenu({ isOpen, onClose }: HeaderMobileMenuProps) {
  const { shift, shiftContent, setShift, activeCategory, setActiveCategory } =
    useMenuStore();

  useMobileMenuLock(isOpen, onClose);

  const handleSelectShift = (nextShift: ShiftMode) => {
    setShift(nextShift);
    onClose();
  };

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    onClose();
    const targetId = categoryId === "all" ? "carta" : `cat-${categoryId}`;
    document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menú de navegación"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-[82%] max-w-xs flex-col bg-surface text-foreground shadow-2xl"
          >
            <MobileMenuHeader
              shift={shift}
              logo={shiftContent.logo}
              brandName={shiftContent.brandName}
              onClose={onClose}
            />

            <MobileMenuShiftTabs
              shift={shift}
              onSelectShift={handleSelectShift}
            />

            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
              <MobileMenuCategories
                categories={shiftContent.categories}
                activeCategory={activeCategory}
                onSelectCategory={handleSelectCategory}
              />
              <MobileMenuDeliveryApps />
              <MobileMenuInfo scheduleLabel={shiftContent.scheduleLabel} />
            </div>

            <MobileMenuSocials />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
