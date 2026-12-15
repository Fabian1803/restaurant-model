"use client";

import { FiMapPin } from "react-icons/fi";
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
    <div className="space-y-5">
      {/* 1. Delivery | Para llevar */}
      <DeliveryModeToggle mode={mode} onChange={onChangeMode} />

      {/* 2. Mapa */}
      {location && (
        <InteractiveLocationMap
          lat={location.lat}
          lng={location.lng}
          interactive={false}
          heightClassName="h-44"
        />
      )}

      {/* 3. Dirección escrita sin cajas pesadas */}
      <div className="flex items-start gap-2.5 pt-1">
        <FiMapPin
          aria-hidden="true"
          className="mt-0.5 h-4 w-4 shrink-0 text-cta"
        />
        <p className="text-sm font-semibold leading-snug text-foreground">
          {address.trim() || location?.address || "Ubicación GPS"}
        </p>
      </div>

      {/* 4. Input limpio de detalle de entrega */}
      <div>
        <input
          id="delivery-detail-input"
          type="text"
          aria-label="Detalle de entrega"
          value={deliveryDetail}
          onChange={(e) => onChangeDetail(e.target.value)}
          placeholder="Detalle de entrega (dpto, casa, piso, referencia...)"
          className="h-11 w-full border-b border-border bg-transparent text-sm text-foreground placeholder:text-muted-foreground/75 transition-colors focus:border-cta focus:outline-none"
        />
      </div>

      {/* 5. Acciones: Usar dirección + Cambiar dirección + Cerrar (solo texto) */}
      <div className="space-y-3 pt-2">
        <button
          type="button"
          onClick={onUseAddress}
          className="flex h-11 w-full items-center justify-center rounded-xl bg-cta px-4 text-sm font-semibold text-cta-foreground transition-colors hover:bg-cta-hover"
        >
          Usar dirección
        </button>

        <div className="flex flex-col items-center gap-2 pt-1">
          <button
            type="button"
            onClick={onChangeAddressStep}
            className="text-sm font-semibold text-foreground underline decoration-foreground/50 underline-offset-4 transition-colors hover:text-cta hover:decoration-cta"
          >
            Cambiar dirección
          </button>

          <button
            type="button"
            onClick={onClose}
            className="pt-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
}
