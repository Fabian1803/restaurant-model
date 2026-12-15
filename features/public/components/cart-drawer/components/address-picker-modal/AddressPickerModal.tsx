"use client";

import { useEffect } from "react";
import { FiX } from "react-icons/fi";
import type { OrderCustomerDetails } from "@/features/public/types/menu";
import { ChooseStep, ConfirmStep, MapStep } from "./components";
import { useAddressPicker, type AddressPickerStep } from "./hooks/useAddressPicker";

interface AddressPickerModalProps {
  initialDetails: OrderCustomerDetails;
  onClose: () => void;
  onConfirm: (nextDetails: OrderCustomerDetails) => void;
}

const STEP_TITLES: Record<AddressPickerStep, string> = {
  choose: "¿Cómo quieres tu pedido?",
  map: "Ajusta tu ubicación",
  confirm: "Detalle de entrega",
};

export function AddressPickerModal({
  initialDetails,
  onClose,
  onConfirm,
}: AddressPickerModalProps) {
  const picker = useAddressPicker(initialDetails, onConfirm, onClose);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/75 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Configurar entrega del pedido"
    >
      <div onClick={onClose} className="fixed inset-0" />

      <div className="animate-sheet-up relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl border border-border bg-surface text-foreground shadow-2xl sm:max-w-md sm:rounded-3xl">
        <div className="flex justify-center pt-2.5 pb-1 sm:hidden">
          <span className="h-1.5 w-12 rounded-full bg-border" />
        </div>

        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h3 className="font-display text-base font-extrabold text-foreground sm:text-lg">
            {STEP_TITLES[picker.step]}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-cta hover:text-foreground"
          >
            <FiX className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {picker.step === "choose" && (
            <ChooseStep
              mode={picker.mode}
              isLocating={picker.isLocating}
              geoError={picker.geoError}
              onChangeMode={picker.selectMode}
              onShareLocation={picker.shareCurrentLocation}
              onOpenManualMap={picker.openManualMap}
              onConfirmPickup={picker.confirmPickup}
            />
          )}

          {picker.step === "map" && (
            <MapStep
              lat={picker.activeCoords.lat}
              lng={picker.activeCoords.lng}
              address={picker.draftAddress}
              hasLocation={Boolean(picker.draftLocation)}
              isLocating={picker.isLocating}
              isUpdatingAddress={picker.isUpdatingAddress}
              isSearchingAddress={picker.isSearchingAddress}
              searchError={picker.searchError}
              onChangeAddress={picker.setDraftAddress}
              onSelectCoords={picker.selectMapCoords}
              onRecenterGps={picker.shareCurrentLocation}
              onSearchAddress={picker.searchWrittenAddress}
              onBack={() => picker.setStep("choose")}
              onAccept={() => picker.setStep("confirm")}
            />
          )}

          {picker.step === "confirm" && (
            <ConfirmStep
              mode={picker.mode}
              location={picker.draftLocation}
              address={picker.draftAddress}
              deliveryDetail={picker.draftDetail}
              onChangeMode={picker.selectMode}
              onChangeDetail={picker.setDraftDetail}
              onUseAddress={picker.confirmDelivery}
              onChangeAddressStep={() => picker.setStep("map")}
              onClose={onClose}
            />
          )}
        </div>
      </div>
    </div>
  );
}
