"use client";

import { FiCrosshair } from "react-icons/fi";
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
  onClose: () => void;
}

export function ChooseStep({
  mode,
  isLocating,
  geoError,
  onChangeMode,
  onShareLocation,
  onOpenManualMap,
  onConfirmPickup,
  onClose,
}: ChooseStepProps) {
  return (
    <div className="space-y-6">
      <DeliveryModeToggle mode={mode} onChange={onChangeMode} />

      {mode === "delivery" ? (
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Comparte tu ubicación para ubicar tu entrega en el mapa al instante.
          </p>

          <button
            type="button"
            disabled={isLocating}
            onClick={onShareLocation}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-cta px-4 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta-hover disabled:opacity-60"
          >
            <FiCrosshair
              aria-hidden="true"
              className={`h-4 w-4 ${isLocating ? "animate-spin" : ""}`}
            />
            <span>
              {isLocating ? "Obteniendo ubicación..." : "Compartir ubicación"}
            </span>
          </button>

          {geoError && (
            <div className="space-y-1.5 text-center text-xs">
              <p className="text-red-500">{geoError}</p>
              <button
                type="button"
                onClick={onOpenManualMap}
                className="font-semibold text-foreground underline underline-offset-4 hover:text-cta"
              >
                Elegir en el mapa manualmente
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          <p className="text-sm text-muted-foreground">
            Recogerás tu pedido directamente en el local sin costo de envío.
          </p>

          <button
            type="button"
            onClick={onConfirmPickup}
            className="flex h-11 w-full items-center justify-center rounded-xl bg-cta px-4 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta-hover"
          >
            Aceptar
          </button>
        </div>
      )}

      <div className="pt-1 text-center">
        <button
          type="button"
          onClick={onClose}
          className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}
