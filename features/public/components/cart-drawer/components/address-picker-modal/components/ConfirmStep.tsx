"use client";

import { FiHome, FiMapPin } from "react-icons/fi";
import type {
  CustomerLocation,
  DeliveryMethod,
} from "@/features/public/types/menu";
import { DeliveryModeToggle } from "./DeliveryModeToggle";
import { InteractiveLocationMap } from "./interactive-location-map";

interface ConfirmStepProps {
  mode: DeliveryMethod;
  location: CustomerLocation | null;
  address: string;
  deliveryDetail: string;
  onChangeMode: (mode: DeliveryMethod) => void;
  onChangeDetail: (value: string) => void;
  onUseAddress: () => void;
  onChangeAddressStep: () => void;
  onClose: () => void;
}

export function ConfirmStep({
  mode,
  location,
  address,
  deliveryDetail,
  onChangeMode,
  onChangeDetail,
  onUseAddress,
  onChangeAddressStep,
  onClose,
}: ConfirmStepProps) {
  return (
    <div className="space-y-4">
      <DeliveryModeToggle mode={mode} onChange={onChangeMode} />

      {location && (
        <InteractiveLocationMap
          lat={location.lat}
          lng={location.lng}
          interactive={false}
          heightClassName="h-40"
        />
      )}

      <div className="flex items-start gap-2.5 rounded-xl border border-border bg-background p-3.5">
        <FiMapPin
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-cta"
        />
        <div className="min-w-0">
          <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            Dirección seleccionada
          </p>
          <p className="mt-0.5 text-sm font-bold text-foreground">
            {address.trim() || location?.address || "Ubicación GPS"}
          </p>
        </div>
      </div>

      <div>
        <label
          htmlFor="delivery-detail-input"
          className="mb-1.5 block text-xs font-semibold text-muted-foreground"
        >
          Detalle de entrega (opcional)
        </label>
        <div className="relative">
          <FiHome
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            id="delivery-detail-input"
            type="text"
            value={deliveryDetail}
            onChange={(e) => onChangeDetail(e.target.value)}
            placeholder="Ej. Dpto 402, casa portón negro, piso 2..."
            className="h-11 w-full rounded-xl border border-border bg-background pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/75 focus:border-cta focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-2 pt-1">
        <button
          type="button"
          onClick={onUseAddress}
          className="flex h-12 w-full items-center justify-center rounded-xl bg-cta px-4 text-sm font-bold text-cta-foreground shadow-sm transition-colors hover:bg-cta-hover"
        >
          Usar dirección
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onChangeAddressStep}
            className="flex h-10 items-center justify-center rounded-xl border border-border bg-background px-3 text-xs font-bold text-foreground transition-colors hover:border-cta"
          >
            Cambiar dirección
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 items-center justify-center rounded-xl border border-border bg-background px-3 text-xs font-bold text-muted-foreground transition-colors hover:text-foreground"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
