"use client";

import { useEffect } from "react";
import { motion, useDragControls, type PanInfo } from "motion/react";
import { FiX } from "react-icons/fi";
import type { OrderCustomerDetails } from "@/features/public/types/menu";
import { ChooseStep, ConfirmStep, MapStep } from "./components";
import {
  useAddressPicker,
  type AddressPickerStep,
} from "./hooks/useAddressPicker";

interface AddressPickerModalProps {
  initialDetails: OrderCustomerDetails;
  onClose: () => void;
  onConfirm: (nextDetails: OrderCustomerDetails) => void;
}

const STEP_TITLES: Record<AddressPickerStep, string> = {
  choose: "¿Cómo quieres tu pedido?",
  map: "Confirma tu ubicación",
  confirm: "Confirma tu entrega",
};

export function AddressPickerModal({
  initialDetails,
  onClose,
  onConfirm,
}: AddressPickerModalProps) {
  const picker = useAddressPicker(initialDetails, onConfirm, onClose);
  const dragControls = useDragControls();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.y > 110 || info.velocity.y > 480) {
      onClose();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-black/50 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Configurar entrega del pedido"
    >
      <div onClick={onClose} className="fixed inset-0" />

      <motion.div
        initial={{ opacity: 0, y: "100%" }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: "100%" }}
        transition={{ type: "spring", stiffness: 360, damping: 34 }}
        drag="y"
        dragControls={dragControls}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.18, bottom: 0.85 }}
        onDragEnd={handleDragEnd}
        className="relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-surface text-foreground shadow-2xl sm:max-w-lg sm:rounded-3xl"
      >
        {/* Zona deslizable superior estilo iOS (línea oscura + cabecera) */}
        <div
          onPointerDown={(event) => dragControls.start(event)}
          className="cursor-grab touch-none select-none active:cursor-grabbing"
        >
          <div className="flex justify-center pt-3 pb-1.5 sm:hidden">
            <span className="h-1.5 w-12 rounded-full bg-foreground/40 transition-colors active:bg-foreground/65" />
          </div>

          <div className="flex items-center justify-between px-6 pt-3 pb-3 sm:pt-5">
            <h3 className="font-display text-lg font-extrabold tracking-tight text-foreground">
              {STEP_TITLES[picker.step]}
            </h3>
            <button
              type="button"
              onPointerDown={(event) => event.stopPropagation()}
              onClick={onClose}
              aria-label="Cerrar"
              className="p-1 text-muted-foreground transition-colors hover:text-foreground"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 pt-2 pb-7">
          {picker.step === "choose" && (
            <ChooseStep
              mode={picker.mode}
              isLocating={picker.isLocating}
              geoError={picker.geoError}
              onChangeMode={picker.selectMode}
              onShareLocation={picker.shareCurrentLocation}
              onOpenManualMap={picker.openManualMap}
              onConfirmPickup={picker.confirmPickup}
              onClose={onClose}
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
      </motion.div>
    </motion.div>
  );
}
