"use client";

import { useCallback, useState } from "react";
import type {
  CustomerLocation,
  DeliveryMethod,
  OrderCustomerDetails,
} from "@/features/public/types/menu";
import {
  forwardGeocode,
  reverseGeocode,
  useGeolocation,
} from "./useGeolocation";

export type AddressPickerStep = "choose" | "map" | "confirm";

const DEFAULT_FALLBACK_COORDS = {
  lat: -12.1219,
  lng: -77.0297,
};

export function useAddressPicker(
  initialDetails: OrderCustomerDetails,
  onConfirm: (nextDetails: OrderCustomerDetails) => void,
  onClose: () => void
) {
  const { isLocating, error: geoError, locateUser } = useGeolocation();

  const [mode, setMode] = useState<DeliveryMethod>(
    initialDetails.deliveryMethod
  );
  const [step, setStep] = useState<AddressPickerStep>(() =>
    initialDetails.isAddressConfirmed &&
    initialDetails.deliveryMethod === "delivery" &&
    (initialDetails.location || initialDetails.address.trim())
      ? "confirm"
      : "choose"
  );
  const [draftLocation, setDraftLocation] = useState<CustomerLocation | null>(
    initialDetails.location ?? null
  );
  const [draftAddress, setDraftAddress] = useState(initialDetails.address);
  const [draftDetail, setDraftDetail] = useState(initialDetails.deliveryDetail);
  const [isUpdatingAddress, setIsUpdatingAddress] = useState(false);
  const [isSearchingAddress, setIsSearchingAddress] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const selectMode = (nextMode: DeliveryMethod) => {
    setMode(nextMode);
    if (nextMode === "pickup") {
      setStep("choose");
    }
  };

  const openManualMap = () => {
    if (!draftLocation) {
      setDraftLocation({ ...DEFAULT_FALLBACK_COORDS, address: "" });
    }
    setStep("map");
  };

  const shareCurrentLocation = async () => {
    const detected = await locateUser();
    if (!detected) return;
    setSearchError(null);
    setDraftLocation(detected);
    setDraftAddress(detected.address);
    setStep("map");
  };

  const selectMapCoords = useCallback(async (lat: number, lng: number) => {
    setSearchError(null);
    setIsUpdatingAddress(true);
    setDraftLocation((prev) => ({
      lat,
      lng,
      address: prev?.address || "Buscando dirección...",
    }));

    const resolvedAddress = await reverseGeocode(lat, lng);
    setDraftLocation({ lat, lng, address: resolvedAddress });
    setDraftAddress(resolvedAddress);
    setIsUpdatingAddress(false);
  }, []);

  const searchWrittenAddress = async () => {
    const query = draftAddress.trim();
    if (!query) return;

    setIsSearchingAddress(true);
    setSearchError(null);
    const found = await forwardGeocode(query);
    setIsSearchingAddress(false);

    if (!found) {
      setSearchError(
        "No encontramos esa dirección exacta. Puedes arrastrar el pin en el mapa."
      );
      return;
    }

    setDraftLocation(found);
    setDraftAddress(found.address);
  };

  const confirmPickup = () => {
    onConfirm({
      ...initialDetails,
      deliveryMethod: "pickup",
      address: "",
      deliveryDetail: "",
      location: null,
      isAddressConfirmed: true,
    });
    onClose();
  };

  const confirmDelivery = () => {
    onConfirm({
      ...initialDetails,
      deliveryMethod: "delivery",
      address: draftAddress.trim() || draftLocation?.address || "",
      deliveryDetail: draftDetail.trim(),
      location: draftLocation,
      isAddressConfirmed: true,
    });
    onClose();
  };

  return {
    mode,
    step,
    setStep,
    selectMode,
    draftLocation,
    activeCoords: draftLocation ?? DEFAULT_FALLBACK_COORDS,
    draftAddress,
    setDraftAddress,
    draftDetail,
    setDraftDetail,
    isLocating,
    geoError,
    isUpdatingAddress,
    isSearchingAddress,
    searchError,
    openManualMap,
    shareCurrentLocation,
    selectMapCoords,
    searchWrittenAddress,
    confirmPickup,
    confirmDelivery,
  };
}
