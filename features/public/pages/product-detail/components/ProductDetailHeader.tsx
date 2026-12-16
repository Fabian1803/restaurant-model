"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiChevronLeft } from "react-icons/fi";
import { HeaderCartButton } from "@/features/public/layout/header/components";
import { useMenuStore } from "@/features/public/store";

export function ProductDetailHeader() {
  const router = useRouter();
  const { shift, shiftContent } = useMenuStore();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/95 text-foreground backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-4xl grid-cols-3 items-center px-4 sm:px-6">
        {/* Izquierda: [< Volver] */}
        <div className="flex justify-start">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex h-10 items-center gap-1 rounded-full border border-border bg-background px-3 text-sm font-semibold text-foreground transition-all hover:border-cta active:scale-95"
          >
            <FiChevronLeft aria-hidden="true" className="h-4.5 w-4.5" />
            <span>Volver</span>
          </button>
        </div>

        {/* Centro: Logo */}
        <div className="flex justify-center">
          <Image
            src={shiftContent.logo}
            alt={shiftContent.brandName}
            width={shift === "day" ? 500 : 414}
            height={shift === "day" ? 281 : 414}
            priority
            className={
              shift === "day"
                ? "h-12 w-auto object-contain"
                : "h-11 w-auto rounded-full object-contain ring-1 ring-border"
            }
          />
        </div>

        {/* Derecha: Cesta */}
        <div className="flex justify-end">
          <HeaderCartButton />
        </div>
      </div>
    </header>
  );
}
