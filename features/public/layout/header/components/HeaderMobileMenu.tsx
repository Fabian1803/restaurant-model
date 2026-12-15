"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { IconType } from "react-icons";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { FiClock, FiExternalLink, FiMapPin, FiX } from "react-icons/fi";
import {
  DELIVERY_APP_CHANNELS,
  SITE_CONTACT,
  SOCIAL_CHANNELS,
} from "@/data";
import { useMenuStore } from "@/features/public/store";
import type { SocialPlatform } from "@/types";

interface HeaderMobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const SOCIAL_ICONS: Record<SocialPlatform, IconType> = {
  instagram: FaInstagram,
  tiktok: FaTiktok,
  facebook: FaFacebookF,
};

export function HeaderMobileMenu({ isOpen, onClose }: HeaderMobileMenuProps) {
  const { shift, shiftContent, setShift, activeCategory, setActiveCategory } =
    useMenuStore();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSelectCategory = (categoryId: string) => {
    setActiveCategory(categoryId);
    onClose();
    const menuSection = document.getElementById("carta");
    menuSection?.scrollIntoView({ behavior: "smooth" });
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
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40"
          />

          {/* Drawer lateral izquierdo deslizable */}
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative z-10 flex h-full w-[82%] max-w-xs flex-col bg-surface text-foreground shadow-2xl"
          >
        {/* Encabezado con logo y botón cerrar */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3.5">
          <Image
            src={shiftContent.logo}
            alt={shiftContent.brandName}
            width={120}
            height={52}
            className={
              shift === "day"
                ? "h-12 w-auto max-w-[100px] object-contain"
                : "h-11 w-11 rounded-full object-contain"
            }
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar menú"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-cta"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* Contenido */}
        <div className="flex-1 space-y-6 overflow-y-auto px-4 py-5">
          {/* Categorías de la carta actual */}
          <div>
            <p className="font-display text-xs font-bold tracking-wider text-muted-foreground uppercase">
              Categorías
            </p>
            <ul className="mt-2.5 space-y-1.5">
              {shiftContent.categories.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <li key={category.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectCategory(category.id)}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                        isActive
                          ? "bg-cta text-cta-foreground"
                          : "bg-background text-foreground hover:border-secondary"
                      }`}
                    >
                      <span aria-hidden="true">{category.emoji}</span>
                      <span>{category.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Cambio de turno */}
          <div>
            <p className="font-display text-xs font-bold tracking-wider text-muted-foreground uppercase">
              Cambiar carta
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setShift("day");
                  onClose();
                }}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                  shift === "day"
                    ? "border-cta bg-cta text-cta-foreground"
                    : "border-border bg-background text-foreground"
                }`}
              >
                Día · Cevichería
              </button>
              <button
                type="button"
                onClick={() => {
                  setShift("night");
                  onClose();
                }}
                className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition-colors ${
                  shift === "night"
                    ? "border-cta bg-cta text-cta-foreground"
                    : "border-border bg-background text-foreground"
                }`}
              >
                Noche · Fast Food
              </button>
            </div>
          </div>

          {/* Apps de delivery (Rappi y PedidosYa) */}
          <div>
            <p className="font-display text-xs font-bold tracking-wider text-muted-foreground uppercase">
              También pídenos en
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              {DELIVERY_APP_CHANNELS.map((app) => (
                <a
                  key={app.id}
                  href={app.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold text-white shadow-2xs transition-opacity hover:opacity-90"
                  style={{ backgroundColor: app.brandColor }}
                >
                  <span>{app.name}</span>
                  <FiExternalLink aria-hidden="true" className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Horario y ubicación */}
          <div className="space-y-2 rounded-xl border border-border bg-background p-3.5 text-xs text-muted-foreground">
            <p className="flex items-center gap-2">
              <FiClock className="h-3.5 w-3.5 shrink-0 text-accent" />
              <span>{shiftContent.scheduleLabel}</span>
            </p>
            <p className="flex items-center gap-2">
              <FiMapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
              <span>{SITE_CONTACT.address}</span>
            </p>
          </div>
        </div>

        {/* Redes sociales al pie del drawer */}
        <div className="border-t border-border px-4 py-3.5">
          <div className="flex items-center justify-center gap-3">
            {SOCIAL_CHANNELS.map((channel) => {
              const Icon = SOCIAL_ICONS[channel.id];
              return (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={channel.name}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-cta hover:text-cta"
                >
                  <Icon aria-hidden="true" className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
