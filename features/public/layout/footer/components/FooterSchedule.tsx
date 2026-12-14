"use client";

import { FiClock, FiCreditCard } from "react-icons/fi";
import { RESTAURANT_CONFIG } from "@/features/public/data/menu-data";
import { useMenuStore } from "@/features/public/context/menu-store";

const PAYMENT_METHODS = ["Yape", "Plin", "Efectivo", "Tarjetas"] as const;

export function FooterSchedule() {
  const { shift, setShift } = useMenuStore();

  return (
    <div className="lg:col-span-3">
      <h3 className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-widest text-primary-foreground/60 uppercase">
        <FiClock aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
        Horarios de atención
      </h3>

      <div className="mt-4 space-y-2.5 text-sm">
        <button
          type="button"
          onClick={() => setShift("day")}
          className={`flex w-full flex-col rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
            shift === "day"
              ? "border-secondary/60 bg-white/10"
              : "border-white/10 bg-white/[0.03] hover:bg-white/10"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-white">
              Cevichería · Turno Día
            </span>
            {shift === "day" && (
              <span className="rounded-full bg-secondary/25 px-2 py-0.5 text-[10px] font-bold text-[#7DD3FC]">
                Activo
              </span>
            )}
          </div>
          <span className="mt-0.5 text-xs text-primary-foreground/75">
            Lunes a Domingo · {RESTAURANT_CONFIG.daySchedule}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setShift("night")}
          className={`flex w-full flex-col rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
            shift === "night"
              ? "border-cta/60 bg-white/10"
              : "border-white/10 bg-white/[0.03] hover:bg-white/10"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="font-semibold text-white">
              Fast Food · Turno Noche
            </span>
            {shift === "night" && (
              <span className="rounded-full bg-cta/30 px-2 py-0.5 text-[10px] font-bold text-red-200">
                Activo
              </span>
            )}
          </div>
          <span className="mt-0.5 text-xs text-primary-foreground/75">
            Lunes a Domingo · {RESTAURANT_CONFIG.nightSchedule}
          </span>
        </button>
      </div>

      {/* Medios de pago */}
      <div className="mt-5">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-primary-foreground/60 uppercase">
          <FiCreditCard aria-hidden="true" className="h-3.5 w-3.5" />
          Medios de pago aceptados
        </p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {PAYMENT_METHODS.map((method) => (
            <span
              key={method}
              className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-primary-foreground/80"
            >
              {method}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
