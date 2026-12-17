"use client";

import { useMemo } from "react";
import Image from "next/image";
import { FiArrowDown } from "react-icons/fi";
import { Div, H1, P } from "@/components/motion";
import { useMenuStore } from "@/features/public/store";
import { formatPrice } from "@/features/public/utils/whatsapp";

export function HeroSection() {
  const { shift, shiftContent, addItem, openCart } = useMenuStore();
  const { theme } = shiftContent;

  const promoItem = useMemo(
    () =>
      shiftContent.items.find(
        (item) => item.id === shiftContent.promoBanner.itemId
      ),
    [shiftContent]
  );

  return (
    <section className={`relative overflow-hidden ${theme.heroSectionClass}`}>
      {/* Brillos atmosféricos ligeros (radial-gradient sin blur-3xl para fluidez en iOS) */}
      <div aria-hidden="true" className={theme.heroTopGlowClass} />
      {theme.heroBottomGlowClass && (
        <div aria-hidden="true" className={theme.heroBottomGlowClass} />
      )}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pt-24 pb-12 sm:px-6 sm:pt-28 sm:pb-16 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pt-30 lg:pb-20">
        {/* Columna izquierda: copy editorial limpio */}
        <div key={`hero-copy-${shift}`} className="lg:col-span-6">
          <P
            immediate
            delay={0.05}
            duration={0.55}
            distance={20}
            className="text-xs font-semibold tracking-widest text-muted-foreground uppercase"
          >
            {shiftContent.brandSubtitle} · {shiftContent.scheduleLabel}
          </P>

          <H1
            immediate
            delay={0.12}
            duration={0.75}
            distance={32}
            className="mt-3 font-display text-4xl font-extrabold leading-[1.08] tracking-tight whitespace-pre-line text-foreground sm:text-5xl lg:text-[3.4rem]"
          >
            {shiftContent.heroTitle}{" "}
            <span className={theme.heroHighlightTextClass}>
              {shiftContent.heroHighlight}
            </span>
          </H1>

          <P
            immediate
            delay={0.22}
            duration={0.7}
            distance={26}
            className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            {shiftContent.heroDescription}
          </P>

          {/* Acción principal + enlace minimalista a la promo */}
          <Div
            immediate
            delay={0.32}
            duration={0.65}
            distance={24}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <a
              href="#carta"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-cta px-7 text-sm font-bold text-cta-foreground shadow-sm transition-all hover:bg-cta-hover active:scale-[0.98]"
            >
              <span>Ver la carta</span>
              <FiArrowDown aria-hidden="true" className="h-4 w-4" />
            </a>

            {promoItem && (
              <button
                type="button"
                onClick={() => {
                  addItem(promoItem);
                  openCart();
                }}
                className="text-sm font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-cta"
              >
                Pedir promo ({formatPrice(promoItem.price)})
              </button>
            )}
          </Div>
        </div>

        {/* Columna derecha: plato protagonista integrado al fondo */}
        <Div
          key={`hero-plate-${shift}`}
          immediate
          preset="scale"
          delay={0.12}
          duration={0.85}
          className="relative flex items-center justify-center lg:col-span-6 lg:justify-end"
        >
          <div
            className={`relative aspect-square w-full max-w-[440px] sm:max-w-[530px] lg:-my-8 lg:-mr-6 lg:w-[112%] lg:max-w-[620px] ${theme.heroPlateMaskClass}`}
          >
            <Image
              key={shiftContent.heroImage}
              src={shiftContent.heroImage}
              alt={shiftContent.heroImageAlt}
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 440px, (max-width: 1024px) 530px, 620px"
              className={`object-cover object-center transition-transform duration-500 hover:scale-[1.03] ${theme.heroPlateBlendClass}`}
            />
          </div>
        </Div>
      </div>
    </section>
  );
}
