"use client";

import { useMemo } from "react";
import Image from "next/image";
import { FiArrowDown, FiStar, FiZap } from "react-icons/fi";
import { Div, H1, P } from "@/components/motion";
import { useMenuStore } from "@/features/public/store";
import { formatPrice } from "@/features/public/utils/whatsapp";

export function HeroSection() {
  const { shift, shiftContent, addItem, openCart } = useMenuStore();

  const promoItem = useMemo(
    () =>
      shiftContent.items.find(
        (item) => item.id === shiftContent.promoBanner.itemId
      ),
    [shiftContent]
  );

  return (
    <section
      className={`relative overflow-hidden ${shift === "day"
          ? "bg-gradient-to-b from-[#DCF0FA] via-[#EAF6FC] to-background"
          : "bg-gradient-to-b from-[#2A0E10] via-[#190B0C] to-background"
        }`}
    >
      {/* Brillos atmosféricos ligeros (radial-gradient sin blur-3xl para fluidez en iOS) */}
      <div
        aria-hidden="true"
        className={
          shift === "day"
            ? "pointer-events-none absolute -top-28 -right-12 h-[560px] w-[560px] bg-[radial-gradient(circle_at_center,rgba(37,150,190,0.22)_0%,rgba(37,150,190,0)_70%)]"
            : "pointer-events-none absolute -top-24 right-[-8%] h-[640px] w-[640px] bg-[radial-gradient(circle_at_center,rgba(211,47,47,0.34)_0%,rgba(211,47,47,0)_70%)]"
        }
      />
      {shift === "night" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-[-10%] h-[420px] w-[420px] bg-[radial-gradient(circle_at_center,rgba(153,27,27,0.24)_0%,rgba(153,27,27,0)_70%)]"
        />
      )}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pt-22 pb-12 sm:px-6 sm:pt-26 sm:pb-16 lg:grid-cols-12 lg:gap-6 lg:px-8 lg:pt-28 lg:pb-20">
        {/* Columna izquierda: copy editorial + acciones */}
        <div key={`hero-copy-${shift}`} className="lg:col-span-6">

          <H1
            immediate
            delay={0.08}
            duration={0.5}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.08] tracking-tight whitespace-pre-line text-foreground sm:text-5xl lg:text-[3.4rem]"
          >
            {shiftContent.heroTitle}{" "}
            <span className={shift === "day" ? "text-secondary" : "text-cta"}>
              {shiftContent.heroHighlight}
            </span>
          </H1>

          <P
            immediate
            delay={0.16}
            duration={0.45}
            className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground"
          >
            {shiftContent.heroDescription}
          </P>

          {/* Barra de acción limpia */}
          <Div
            immediate
            delay={0.22}
            duration={0.45}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#carta"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-cta px-6 text-sm font-bold text-cta-foreground shadow-sm transition-all hover:bg-cta-hover active:scale-[0.98]"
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
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 text-sm font-semibold text-foreground shadow-2xs transition-all hover:border-cta active:scale-[0.98]"
              >
                <FiZap aria-hidden="true" className="h-4 w-4 text-accent" />
                <span>Pedir promo ({formatPrice(promoItem.price)})</span>
              </button>
            )}
          </Div>

          {/* Indicadores rápidos */}
          <Div
            immediate
            preset="fade"
            delay={0.3}
            duration={0.45}
            className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-muted-foreground"
          >
            <span className="inline-flex items-center gap-1.5">
              <FiStar aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
              Preparado al momento
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className={shift === "day" ? "text-secondary" : "text-cta"}>
                ●
              </span>
              Delivery o para llevar
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="text-[#25D366]">●</span> Pedido directo por
              WhatsApp
            </span>
          </Div>
        </div>

        {/* Columna derecha: plato protagonista integrado al fondo */}
        <Div
          key={`hero-plate-${shift}`}
          immediate
          preset="scale"
          delay={0.04}
          duration={0.35}
          className="relative flex items-center justify-center lg:col-span-6 lg:justify-end"
        >
          <div
            className={`relative aspect-square w-full max-w-[440px] sm:max-w-[530px] lg:-my-8 lg:-mr-6 lg:w-[112%] lg:max-w-[620px] ${shift === "day"
                ? "[mask-image:radial-gradient(closest-side,black_76%,transparent_100%)]"
                : "[mask-image:radial-gradient(closest-side,black_66%,transparent_100%)]"
              }`}
          >
            <Image
              key={shiftContent.heroImage}
              src={shiftContent.heroImage}
              alt={
                shift === "day"
                  ? "Ceviche clásico peruano fresco de Los 7 Machos y una Concha"
                  : "Hamburguesa doble smash con queso cheddar y papas de 7 Machos Fast Food"
              }
              fill
              priority
              fetchPriority="high"
              sizes="(max-width: 640px) 440px, (max-width: 1024px) 530px, 620px"
              className={`object-cover object-center transition-transform duration-500 hover:scale-[1.03] ${shift === "day" ? "mix-blend-multiply" : ""
                }`}
            />
          </div>
        </Div>
      </div>
    </section>
  );
}
