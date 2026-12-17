"use client";

import { FiClock } from "react-icons/fi";
import { STORE_ORDER, STORES_DATA } from "@/data";
import { useMenuStore } from "@/features/public/store";

export function FooterSchedule() {
  const { shift, setShift } = useMenuStore();

  return (
    <div className="lg:col-span-3">
      <h3 className="inline-flex items-center gap-2 font-display text-[11px] font-bold tracking-widest text-primary-foreground/55 uppercase">
        <FiClock aria-hidden="true" className="h-3.5 w-3.5" />
        Cartas y horarios
      </h3>

      <div className="mt-4 divide-y divide-white/10 text-sm">
        {STORE_ORDER.map((storeId, index) => {
          const store = STORES_DATA[storeId];
          const isActive = shift === storeId;

          return (
            <button
              key={storeId}
              type="button"
              onClick={() => setShift(storeId)}
              className={`flex w-full flex-col py-3 text-left transition-opacity hover:opacity-100 ${
                index === 0 ? "pt-0" : ""
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span
                  className={
                    isActive
                      ? "font-semibold text-white"
                      : "font-medium text-primary-foreground/75 hover:text-white"
                  }
                >
                  {store.brandName} · {store.shortLabel}
                </span>
                {isActive && (
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold ${store.theme.footerActiveTextClass}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${store.theme.footerActiveDotClass}`}
                    />
                    Activo
                  </span>
                )}
              </span>
              <span className="mt-1 text-xs text-primary-foreground/65">
                Lunes a Domingo · {store.scheduleLabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
