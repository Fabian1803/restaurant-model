"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FiChevronLeft } from "react-icons/fi";
import { HeaderCartButton } from "@/features/public/layout/header/components";
import { useMenuStore } from "@/features/public/store";

export function ProductDetailHeader() {
  const router = useRouter();
  const { shiftContent } = useMenuStore();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-surface/95 text-foreground backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-3xl grid-cols-3 items-center px-4 sm:px-6">
        {/* Izquierda: < Volver minimalista */}
        <div className="flex justify-start">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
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
            width={shiftContent.logoWidth}
            height={shiftContent.logoHeight}
            priority
            className={
              shiftContent.theme.logoRounded
                ? "h-12 w-auto rounded-full object-contain ring-1 ring-border"
                : "h-12 w-auto object-contain"
            }
          />
        </div>

        {/* Derecha: Tu pedido */}
        <div className="flex justify-end">
          <HeaderCartButton />
        </div>
      </div>
    </header>
  );
}
