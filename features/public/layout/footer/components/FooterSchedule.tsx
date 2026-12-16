"use client";

import { FiClock } from "react-icons/fi";
import { RESTAURANT_CONFIG } from "@/features/public/data/menu-data";
import { useMenuStore } from "@/features/public/store";

export function FooterSchedule() {
  const { shift, setShift } = useMenuStore();

  return (
    <div className="lg:col-span-3">
      <h3 className="inline-flex items-center gap-2 font-display text-[11px] font-bold tracking-widest text-primary-foreground/55 uppercase">
        <FiClock aria-hidden="true" className="h-3.5 w-3.5" />
        Horarios de atención
      </h3>

      <div className="mt-4 divide-y divide-white/10 text-sm">
        <button
          type="button"
          onClick={() => setShift("day")}
          className="flex w-full flex-col py-3 pt-0 text-left transition-opacity hover:opacity-100"
        >
          <span className="flex items-center justify-between gap-2">
            <span
              className={
                shift === "day"
                  ? "font-semibold text-white"
                  : "font-medium text-primary-foreground/75 hover:text-white"
              }
            >
              Cevichería · Día
            </span>
            {shift === "day" && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7DD3FC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7DD3FC]" />
                Activo
              </span>
            )}
          </span>
          <span className="mt-1 text-xs text-primary-foreground/65">
            Lunes a Domingo · {RESTAURANT_CONFIG.daySchedule}
          </span>
        </button>

        <button
          type="button"
          onClick={() => setShift("night")}
          className="flex w-full flex-col py-3 text-left transition-opacity hover:opacity-100"
        >
          <span className="flex items-center justify-between gap-2">
            <span
              className={
                shift === "night"
                  ? "font-semibold text-white"
                  : "font-medium text-primary-foreground/75 hover:text-white"
              }
            >
              Fast Food · Noche
            </span>
            {shift === "night" && (
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-red-300">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                Activo
              </span>
            )}
          </span>
          <span className="mt-1 text-xs text-primary-foreground/65">
            Lunes a Domingo · {RESTAURANT_CONFIG.nightSchedule}
          </span>
        </button>
      </div>
    </div>
  );
}
