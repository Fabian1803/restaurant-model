"use client";

import { FiCrosshair, FiShoppingBag } from "react-icons/fi";
import type { DeliveryMethod } from "@/features/public/types/menu";
import { DeliveryModeToggle } from "./DeliveryModeToggle";

interface ChooseStepProps {
  mode: DeliveryMethod;
  isLocating: boolean;
  geoError: string | null;
  onChangeMode: (mode: DeliveryMethod) => void;
  onShareLocation: () => void;
  onOpenManualMap: () => void;
  onConfirmPickup: () => void;
}

export function ChooseStep({
  mode,
  isLocating,
  geoError,
  onChangeMode,
  onShareLocation,
  onOpenManualMap,
  onConfirmPickup,
}: ChooseStepProps) {
  return (
    <div className="space-y-5">
      <DeliveryModeToggle mode={mode} onChange={onChangeMode} />

      {mode === "delivery" ? (
        <div className="space-y-3">
          <button
            type="button"
            disabled={isLocating}
            onClick={onShareLocation}
            className="flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-cta px-4 text-sm font-bold text-cta-foreground shadow-sm transition-colors hover:bg-cta-hover disabled:opacity-60"
          >
            <FiCrosshair
              aria-hidden="true"
              className={`h-4.5 w-4.5 ${isLocating ? "animate-spin" : ""}`}
            />
            <span>
              {isLocating ? "Obteniendo ubicación..." : "Compartir ubicación"}
            </span>
          </button>

          {geoError && (
            <div className="space-y-2 rounded-xl border border-red-500/30 bg-red-500/5 p-3 text-xs text-red-500">
              <p>{geoError}</p>
              <button
                type="button"
                onClick={onOpenManualMap}
                className="font-bold text-foreground underline"
              >
                Elegir en el mapa o escribir dirección
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-background p-4 text-center">
            <FiShoppingBag className="mx-auto h-7 w-7 text-secondary night:text-accent" />
            <p className="mt-2 text-sm font-bold text-foreground">
              Pedido para llevar
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Recogerás tu pedido directamente en nuestro local.
            </p>
          </div>

          <button
            type="button"
            onClick={onConfirmPickup}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-cta px-4 text-sm font-bold text-cta-foreground shadow-sm transition-colors hover:bg-cta-hover"
          >
            Aceptar
          </button>
        </div>
      )}
    </div>
  );
}
