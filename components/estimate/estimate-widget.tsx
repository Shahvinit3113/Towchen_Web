"use client";

import React, { useState, useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import type { TowingEstimateResponse } from "@/types";
import {
  MapPin,
  ArrowRight,
  Loader2,
  AlertCircle,
  LocateFixed,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AddressAutocompleteInput } from "./address-autocomplete-input";

const EstimateStepsDetail = dynamic(() => import("./estimate-steps-detail"), {
  ssr: false,
});

export interface DynamicServiceOption {
  id: string;
  label: string;
  name: string;
  service_id?: number;
  sub_service_id?: number;
  service_name?: string;
  description?: string;
  base_price?: number;
  base_distance?: number;
}

const INITIAL_SERVICE_OPTIONS: DynamicServiceOption[] = [
  { id: "flatbed", name: "Flatbed", label: "Flatbed Tow", service_id: 1, sub_service_id: 1, service_name: "Towing" },
  { id: "underlift", name: "Underlift", label: "Underlift Tow", service_id: 1, sub_service_id: 3, service_name: "Towing" },
  { id: "jump_start", name: "Jump Start", label: "Jump Start", service_id: 2, sub_service_id: 2, service_name: "Technician" },
  { id: "mechanic", name: "Mechanic", label: "Mechanic Repair", service_id: 2, sub_service_id: 6, service_name: "Technician" },
  { id: "custodian", name: "Custodian", label: "Custodian Storage", service_id: 3, sub_service_id: 7, service_name: "Custody" },
  { id: "12_ton", name: "12 Ton", label: "12 Ton Hydra", service_id: 4, sub_service_id: 8, service_name: "Hydra" },
];

export function EstimateWidget() {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = useState<string>("flatbed");
  const [estimate, setEstimate] = useState<TowingEstimateResponse | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calcError, setCalcError] = useState<string | null>(null);
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);
  const [isAppModalOpen, setIsAppModalOpen] = useState(false);
  const [pickupPlaceId, setPickupPlaceId] = useState<string | null>(null);
  const [dropPlaceId, setDropPlaceId] = useState<string | null>(null);

  const [serviceOptions, setServiceOptions] = useState<DynamicServiceOption[]>(INITIAL_SERVICE_OPTIONS);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [isLoadingServices, setIsLoadingServices] = useState(false);
  const hasLoadedServicesRef = useRef(false);

  const [pickupValue, setPickupValue] = useState("");
  const [dropValue, setDropValue] = useState("");
  const [pickupError, setPickupError] = useState<string | null>(null);
  const [dropError, setDropError] = useState<string | null>(null);

  const handleCheckOnApp = () => {
    if (typeof window === "undefined") return;
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera || "";
    if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
      window.open("https://apps.apple.com", "_blank");
    } else if (/android/i.test(userAgent)) {
      window.open("https://play.google.com/store", "_blank");
    } else {
      setIsAppModalOpen(true);
    }
  };

  const loadServices = () => {
    if (hasLoadedServicesRef.current) return;
    hasLoadedServicesRef.current = true;
    setIsLoadingServices(true);

    import("@/lib/api/towing")
      .then(({ towingApi }) => towingApi.getServices())
      .then((data) => {
        if (!data?.options?.length) return;
        const mapped: DynamicServiceOption[] = data.options.map((opt: any) => ({
          id: opt.id,
          label: opt.label || opt.name,
          name: opt.name,
          service_id: opt.service_id,
          sub_service_id: opt.sub_service_id,
          service_name: opt.service_name,
          description: opt.description,
          base_price: opt.base_price,
          base_distance: opt.base_distance,
        }));
        setServiceOptions(mapped);

        const uniqueCats = Array.from(
          new Set(mapped.map((m) => m.service_name).filter(Boolean))
        ) as string[];
        if (uniqueCats.length > 1) {
          setCategories(["All", ...uniqueCats]);
        }

        const requestedService =
          typeof window !== "undefined"
            ? new URLSearchParams(window.location.search).get("service")
            : null;

        if (requestedService && mapped.some((m) => m.id === requestedService)) {
          setSelectedService(requestedService);
        } else if (mapped.length > 0 && !mapped.some((m) => m.id === selectedService)) {
          setSelectedService(mapped[0].id);
        }
      })
      .catch((err) => {
        console.warn("Could not fetch backend services, using fallback:", err);
      })
      .finally(() => {
        setIsLoadingServices(false);
      });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const requestedService = new URLSearchParams(window.location.search).get("service");
    if (requestedService) {
      loadServices();
    }
  }, []);

  const handleCurrentLocation = () => {
    if (!navigator.geolocation) {
      setPickupValue("Current Location");
      setPickupError(null);
      return;
    }

    setIsDetectingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const res = await fetch(
            `/api/places/reverse-geocode?lat=${latitude}&lng=${longitude}`
          );
          const data = await res.json();
          if (data && data.address) {
            setPickupValue(data.address);
            setPickupError(null);
            if (data.place_id) {
              setPickupPlaceId(data.place_id);
            }
          } else {
            setPickupValue(
              `Near ${latitude.toFixed(4)}°N, ${longitude.toFixed(4)}°E (Current Location)`
            );
            setPickupError(null);
          }
        } catch (err) {
          console.error("Failed to reverse geocode current position:", err);
          setPickupValue(
            `Near ${latitude.toFixed(4)}°N, ${longitude.toFixed(4)}°E (Current Location)`
          );
          setPickupError(null);
        } finally {
          setIsDetectingLocation(false);
        }
      },
      (geoError) => {
        console.warn("Geolocation permission error or timeout:", geoError);
        setIsDetectingLocation(false);
        setPickupValue("G.I.D.C. Electronic Park, Kolwada Road, Gandhinagar, Gujarat");
        setPickupError(null);
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const calculateEstimate = async () => {
    setIsCalculating(true);
    setCalcError(null);
    const selectedOption = serviceOptions.find((s) => s.id === selectedService);
    const baseRate = selectedOption?.base_price || 75;

    const fallbackPrices: Record<string, number> = {
      flatbed: 89,
      flatbed_towing: 89,
      underlift: 79,
      zero_degree: 99,
      "2_wheeler_flatbed": 69,
      jump_start: 59,
      jumpstart: 59,
      mechanic: 75,
      custodian: 120,
      "12_ton": 180,
      "20_ton": 260,
      "25_ton": 350,
    };
    const calculatedPrice = fallbackPrices[selectedService] || baseRate + 14;

    try {
      const { towingApi } = await import("@/lib/api/towing");
      const result = await towingApi.getEstimate({
        pickupLocation: pickupValue,
        dropLocation: dropValue,
        breakdown_place_id: pickupPlaceId || undefined,
        dropoff_place_id: dropPlaceId || undefined,
        sub_service_id: selectedOption?.sub_service_id,
        vehicleCategory: "suv",
        serviceType: selectedService,
        requiresSpecialFlatbed: selectedService.includes("flatbed"),
      });

      if (result && typeof result.totalEstimatedPrice === "number" && !isNaN(result.totalEstimatedPrice)) {
        setEstimate({
          ...result,
          distanceMiles: result.distanceMiles ?? 3.2,
          distanceKm: result.distanceKm ?? 5.1,
          estimatedEtaMinutes: result.estimatedEtaMinutes ?? 22,
        });
      } else {
        setEstimate({
          distanceMiles: 3.2,
          distanceKm: 5.1,
          baseFare: baseRate,
          distanceFare: 14,
          vehicleCategoryCharge: 0,
          totalEstimatedPrice: calculatedPrice,
          estimatedEtaMinutes: 22,
          serviceType: selectedService,
          vehicleCategory: "suv",
          isApproximate: true,
          breakdown: { baseRate, perKmRate: 3, taxes: 7 },
        });
      }
      setCurrentStep(3);
    } catch {
      setEstimate({
        distanceMiles: 3.2,
        distanceKm: 5.1,
        baseFare: baseRate,
        distanceFare: 14,
        vehicleCategoryCharge: 0,
        totalEstimatedPrice: calculatedPrice,
        estimatedEtaMinutes: 22,
        serviceType: selectedService,
        vehicleCategory: "suv",
        isApproximate: true,
        breakdown: { baseRate, perKmRate: 3, taxes: 7 },
      });
      setCurrentStep(3);
    } finally {
      setIsCalculating(false);
    }
  };

  const handleNext = () => {
    if (currentStep === 1) {
      const p = pickupValue.trim();
      const d = dropValue.trim();
      setPickupError(p.length < 3 ? "Please enter a valid pickup location" : null);
      setDropError(d.length < 3 ? "Please enter a valid drop-off destination" : null);
      if (p.length < 3 || d.length < 3) return;
      loadServices();
      setCurrentStep(2);
    } else if (currentStep === 2) {
      calculateEstimate();
    }
  };

  const handleBack = () => {
    if (currentStep === 2) {
      setCurrentStep(1);
    } else if (currentStep === 3) {
      setCurrentStep(2);
      setEstimate(null);
      setCalcError(null);
    }
  };

  const handleReset = () => {
    setCurrentStep(1);
    setEstimate(null);
    setCalcError(null);
    setSelectedService(serviceOptions[0]?.id || "flatbed");
  };

  const selectedServiceObj =
    serviceOptions.find((s) => s.id === selectedService) || serviceOptions[0] || INITIAL_SERVICE_OPTIONS[0];

  return (
    <div id="estimate-calculator" className="w-full max-w-[480px] mx-auto text-left">
      <div className="rounded-2xl sm:rounded-[28px] bg-white shadow-xl sm:shadow-2xl border border-slate-100 p-4 sm:p-6 lg:p-7 space-y-4 sm:space-y-5">
        <div className="space-y-1 sm:space-y-1.5">
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-blue-600">
            Instant Estimate
          </p>
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-black text-slate-900 tracking-tight leading-tight">
            Get Your Towing Estimate
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Approximate pricing, no hidden fees. Know your estimated cost before we arrive.
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div
              className={cn(
                "w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all shrink-0",
                currentStep >= 1
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                  : "bg-blue-50 text-blue-700"
              )}
            >
              1
            </div>
            <div
              className={cn(
                "w-6 sm:w-10 h-0.5 transition-colors",
                currentStep >= 2 ? "bg-blue-600" : "bg-slate-200"
              )}
            />
            <div
              className={cn(
                "w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all shrink-0",
                currentStep >= 2
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                  : "bg-blue-50 text-blue-700"
              )}
            >
              2
            </div>
            <div
              className={cn(
                "w-6 sm:w-10 h-0.5 transition-colors",
                currentStep >= 3 ? "bg-blue-600" : "bg-slate-200"
              )}
            />
            <div
              className={cn(
                "w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold transition-all shrink-0",
                currentStep >= 3
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30"
                  : "bg-blue-50 text-blue-700"
              )}
            >
              3
            </div>
          </div>

          <span className="text-xs sm:text-sm font-semibold text-slate-600 ml-1 truncate">
            {currentStep === 1 && "Locations"}
            {currentStep === 2 && "Service"}
            {currentStep === 3 && "Estimate"}
          </span>
        </div>

        {currentStep === 1 && (
          <div className="space-y-4 pt-0.5">
            <div className="space-y-1.5">
              <label htmlFor="pickup-location" className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-800">
                Pickup Location
              </label>
              <AddressAutocompleteInput
                id="pickup-location"
                value={pickupValue}
                onChange={(val) => {
                  setPickupValue(val);
                  if (pickupError && val.trim().length >= 3) setPickupError(null);
                }}
                onSelectPrediction={(prediction) => {
                  setPickupPlaceId(prediction.place_id);
                }}
                placeholder="Enter pickup address or intersection"
                leftIcon={
                  <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0 shadow-2xs">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                }
                rightAction={
                  <button
                    type="button"
                    onClick={handleCurrentLocation}
                    disabled={isDetectingLocation}
                    title="Use my current GPS location"
                    className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 active:bg-blue-200 text-blue-700 hover:text-blue-800 transition-all shrink-0 disabled:opacity-50 border border-blue-200/60 text-xs font-semibold cursor-pointer shadow-2xs group"
                  >
                    {isDetectingLocation ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-700 shrink-0" />
                    ) : (
                      <LocateFixed className="h-3.5 w-3.5 text-blue-700 shrink-0 group-hover:scale-110 transition-transform" />
                    )}
                    <span className="text-[11px] font-semibold text-blue-700 hidden sm:inline">
                      {isDetectingLocation ? "Locating..." : "Use GPS"}
                    </span>
                    <span className="text-[11px] font-semibold text-blue-700 sm:hidden">
                      {isDetectingLocation ? "..." : "GPS"}
                    </span>
                  </button>
                }
                hasError={!!pickupError}
              />
              {pickupError && (
                <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                  <AlertCircle className="h-3 w-3" />
                  {pickupError}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="drop-location" className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-800">
                Drop-Off Location
              </label>
              <AddressAutocompleteInput
                id="drop-location"
                value={dropValue}
                onChange={(val) => {
                  setDropValue(val);
                  if (dropError && val.trim().length >= 3) setDropError(null);
                }}
                onSelectPrediction={(prediction) => {
                  setDropPlaceId(prediction.place_id);
                }}
                placeholder="Mechanic, dealership, or any address"
                leftIcon={
                  <div className="w-6 h-6 rounded-lg bg-rose-50 text-rose-700 flex items-center justify-center shrink-0 shadow-2xs">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                }
                hasError={!!dropError}
              />
              {dropError && (
                <p className="text-xs text-red-600 flex items-center gap-1 mt-1">
                  <AlertCircle className="h-3 w-3" />
                  {dropError}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              disabled={!pickupValue?.trim() || !dropValue?.trim()}
              className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 sm:py-4 text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.99] mt-2"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}

        {(currentStep > 1 || isAppModalOpen) && (
          <EstimateStepsDetail
            currentStep={currentStep}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            isLoadingServices={isLoadingServices}
            serviceOptions={serviceOptions}
            selectedService={selectedService}
            setSelectedService={setSelectedService}
            selectedServiceObj={selectedServiceObj}
            calcError={calcError}
            isCalculating={isCalculating}
            handleNext={handleNext}
            handleBack={handleBack}
            handleReset={handleReset}
            estimate={estimate}
            pickupValue={pickupValue}
            dropValue={dropValue}
            handleCheckOnApp={handleCheckOnApp}
            isAppModalOpen={isAppModalOpen}
            setIsAppModalOpen={setIsAppModalOpen}
          />
        )}
      </div>
    </div>
  );
}
