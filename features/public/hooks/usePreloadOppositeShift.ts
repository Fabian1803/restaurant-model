"use client";

import { useEffect } from "react";
import { getImageProps } from "next/image";
import { SHIFT_DATA } from "@/features/public/data/menu-data";
import type { ShiftMode } from "@/features/public/types/menu";

const HERO_SIZES = "(max-width: 640px) 440px, (max-width: 1024px) 530px, 620px";
const CARD_SIZES = "180px";

const preloadedShifts = new Set<ShiftMode>();

interface PreloadTarget {
  src: string;
  sizes: string;
  decode?: boolean;
}

function shouldSkipPreload(): boolean {
  if (typeof navigator === "undefined") return true;
  const conn = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  return Boolean(conn?.saveData || conn?.effectiveType === "slow-2g");
}

function preloadImageTarget({ src, sizes, decode }: PreloadTarget) {
  const { props } = getImageProps({
    src,
    alt: "",
    fill: true,
    sizes,
  });

  const img = new window.Image();
  img.decoding = "async";
  if (props.sizes) img.sizes = props.sizes;
  if (props.srcSet) img.srcset = props.srcSet;
  img.src = props.src;

  if (decode && typeof img.decode === "function") {
    img.decode().catch(() => {});
  }
}

/**
 * Precarga silenciosamente las imágenes del turno opuesto cuando el hilo
 * principal queda ocioso, usando el mismo srcSet/sizes de next/image para que
 * el primer cambio de turno en iOS/WebKit sea instantáneo.
 */
export function usePreloadOppositeShift(activeShift: ShiftMode) {
  useEffect(() => {
    const opposite: ShiftMode = activeShift === "day" ? "night" : "day";
    if (preloadedShifts.has(opposite) || shouldSkipPreload()) return;

    const runPreload = () => {
      if (preloadedShifts.has(opposite)) return;
      preloadedShifts.add(opposite);

      const content = SHIFT_DATA[opposite];
      const targets: PreloadTarget[] = [
        { src: content.heroImage, sizes: HERO_SIZES, decode: true },
      ];

      const uniqueDishImages = new Set<string>();
      for (const item of content.items) {
        if (item.image) uniqueDishImages.add(item.image);
      }
      for (const highlight of content.highlights) {
        if (highlight.image) uniqueDishImages.add(highlight.image);
      }

      for (const imageSrc of uniqueDishImages) {
        targets.push({ src: imageSrc, sizes: CARD_SIZES });
      }

      targets.forEach(preloadImageTarget);
    };

    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const idleId = win.requestIdleCallback(runPreload, { timeout: 2200 });
      return () => win.cancelIdleCallback?.(idleId);
    }

    const timerId = window.setTimeout(runPreload, 1100);
    return () => window.clearTimeout(timerId);
  }, [activeShift]);
}
