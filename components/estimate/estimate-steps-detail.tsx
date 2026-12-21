"use client";

import React from "react";
import type { TowingEstimateResponse } from "@/types";
import {
  MapPin,
  ArrowRight,
  Loader2,
  AlertCircle,
  Info,
  Smartphone,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { DynamicServiceOption } from "./estimate-widget";

function AppleLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.38c.62-.75 1.04-1.8 0.93-2.85-.9.04-1.99.6-2.63 1.35-.57.65-.99 1.7-0.88 2.73 1.01.08 2.02-.51 2.58-1.23z" />
    </svg>
  );
}

function PlayStoreLogo({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.609 1.814L13.793 12 3.61 22.186c-.37-.367-.61-.88-.61-1.45V3.264c0-.57.24-1.083.609-1.45zm11.27 11.272l2.316 2.317-11.83 6.828 9.514-9.145zm0-2.172L5.365 1.769l11.83 6.828-2.316 2.317zm1.446 1.446l3.541 2.044c.983.568.983 1.488 0 2.056l-3.541 2.044-2.146-2.146 2.146-1.998z" />
    </svg>
  );
}

interface EstimateStepsDetailProps {
  currentStep: 1 | 2 | 3;
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  isLoadingServices: boolean;
  serviceOptions: DynamicServiceOption[];
  selectedService: string;
  setSelectedService: (id: string) => void;
  selectedServiceObj: DynamicServiceOption;
  calcError: string | null;
  isCalculating: boolean;
  handleNext: () => void;
  handleBack: () => void;
  handleReset: () => void;
  estimate: TowingEstimateResponse | null;
  pickupValue: string;
  dropValue: string;
  handleCheckOnApp: () => void;
  isAppModalOpen: boolean;
  setIsAppModalOpen: (open: boolean) => void;
}

export default function EstimateStepsDetail({
  currentStep,
  categories,
  selectedCategory,
  setSelectedCategory,
  isLoadingServices,
  serviceOptions,
  selectedService,
  setSelectedService,
  selectedServiceObj,
  calcError,
  isCalculating,
  handleNext,
  handleBack,
  handleReset,
  estimate,
  pickupValue,
  dropValue,
  handleCheckOnApp,
  isAppModalOpen,
  setIsAppModalOpen,
}: EstimateStepsDetailProps) {
  return (
    <>
      {currentStep === 2 && (
        <div className="space-y-3.5 pt-0.5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-slate-800">
              Select your service type
            </p>
            <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full flex items-center gap-1.5 border border-blue-100">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Live Services
            </span>
          </div>

          {categories.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar -mx-1 px-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "px-3 py-1 rounded-xl text-xs font-bold whitespace-nowrap transition-all",
                    selectedCategory === cat
                      ? "bg-blue-600 text-white shadow-xs"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {isLoadingServices && serviceOptions.length === 0 ? (
            <div className="h-[185px] overflow-hidden">
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-[52px] rounded-2xl bg-slate-100 animate-pulse"
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="h-[185px] overflow-y-auto pr-1">
              <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                {(selectedCategory === "All"
                  ? serviceOptions
                  : serviceOptions.filter((s) => s.service_name === selectedCategory)
                ).map((service) => {
                  const isSelected = selectedService === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedService(service.id)}
                      className={cn(
                        "h-[52px] px-3 rounded-2xl border text-left transition-all relative overflow-hidden group flex flex-col justify-center",
                        isSelected
                          ? "border-2 border-blue-600 bg-blue-50/80 shadow-sm shadow-blue-500/10"
                          : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50"
                      )}
                    >
                      <div className="min-w-0 w-full">
                        <span
                          className={cn(
                            "text-xs sm:text-sm font-bold truncate block leading-tight",
                            isSelected ? "text-blue-900" : "text-slate-800"
                          )}
                        >
                          {service.label}
                        </span>
                        {service.service_name && (
                          <span
                            className={cn(
                              "text-[10px] font-semibold block truncate mt-0.5",
                              isSelected ? "text-blue-700" : "text-slate-600"
                            )}
                          >
                            {service.service_name}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {calcError && (
            <div className="rounded-xl bg-red-50 border border-red-200 p-2.5 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{calcError}</span>
            </div>
          )}

          <button
            type="button"
            onClick={handleNext}
            disabled={isCalculating}
            className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 sm:py-4 text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all disabled:opacity-50 active:scale-[0.99] mt-2"
          >
            {isCalculating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Calculating Approx. Price...</span>
              </>
            ) : (
              <>
                <span>Get Estimate</span>
                <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleBack}
            className="w-full text-center text-xs sm:text-sm text-slate-600 hover:text-slate-900 font-semibold transition-colors mt-1"
          >
            ← Back
          </button>
        </div>
      )}

      {currentStep === 3 && estimate && (
        <div className="space-y-3.5 pt-0.5">
          <div>
            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-blue-50 text-blue-700 text-xs font-bold border border-blue-100/80">
              <span>{selectedServiceObj.label}</span>
              {selectedServiceObj.service_name && (
                <span className="text-[10px] text-blue-700 font-medium ml-1.5 pl-1.5 border-l border-blue-200">
                  {selectedServiceObj.service_name}
                </span>
              )}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-2 sm:p-3 text-center flex flex-col justify-center min-w-0">
              <p className="text-base sm:text-xl lg:text-2xl font-black text-blue-600 truncate">
                {estimate.distanceFormatted ||
                  (typeof estimate.distanceMiles === "number" && !isNaN(estimate.distanceMiles)
                    ? `${estimate.distanceMiles}mi`
                    : `${estimate.distanceKm || 5.1}km`)}
              </p>
              <p className="text-[9px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-1 truncate">
                Distance
              </p>
            </div>

            <div className="rounded-2xl bg-blue-600 text-white p-2 sm:p-3 text-center shadow-lg shadow-blue-600/30 flex flex-col justify-center min-w-0">
              <p
                className="text-base sm:text-xl lg:text-2xl font-black tracking-tight text-white truncate"
                title={estimate.totalEstimatedPriceFormatted || `~$${estimate.totalEstimatedPrice ?? 89}`}
              >
                {estimate.totalEstimatedPriceFormatted
                  ? estimate.totalEstimatedPriceFormatted.replace(/\.00$/, "")
                  : `~$${estimate.totalEstimatedPrice ?? 89}`}
              </p>
              <p className="text-[9px] sm:text-[11px] font-bold text-blue-100 uppercase tracking-wider mt-1 truncate">
                Approx. Price
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-2 sm:p-3 text-center flex flex-col justify-center min-w-0">
              <p className="text-base sm:text-xl lg:text-2xl font-black text-blue-600 truncate">
                {estimate.durationFormatted || `${estimate.estimatedEtaMinutes ?? 22}m`}
              </p>
              <p className="text-[9px] sm:text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-1 truncate">
                ETA
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 space-y-2">
            <div className="flex items-start gap-2.5">
              <span className="w-2 h-2 rounded-full bg-blue-600 shrink-0 mt-1 shadow-xs" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Pickup (From)
                </p>
                <p className="text-xs font-semibold text-slate-800 leading-snug truncate mt-0.5" title={pickupValue}>
                  {pickupValue || "Pickup Location"}
                </p>
              </div>
            </div>

            <div className="ml-2.5 pl-2.5 border-l-2 border-dashed border-slate-200 h-2 -my-0.5" />

            <div className="flex items-start gap-2.5">
              <MapPin className="w-3 h-3 text-blue-600 shrink-0 mt-0.5" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-rose-700">
                  Drop-Off (To)
                </p>
                <p className="text-xs font-semibold text-slate-800 leading-snug truncate mt-0.5" title={dropValue}>
                  {dropValue || "Drop Destination"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-blue-50/70 border border-blue-100 p-2.5 text-[11px] text-slate-700 flex items-start gap-2">
            <Info className="h-4 w-4 text-blue-700 shrink-0 mt-0.5" />
            <span className="leading-tight">
              <strong>Instant Booking:</strong> Confirm this estimate, track your tow driver in real time, and pay securely on the NextTow App.
            </span>
          </div>

          <div className="space-y-2 pt-0.5">
            <button
              type="button"
              onClick={handleCheckOnApp}
              className="w-full rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 sm:py-4 px-4 text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg shadow-blue-600/30 active:scale-[0.99] transition-all"
            >
              <Smartphone className="h-4 w-4 shrink-0" />
              <span>Check on App</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 sm:gap-2 py-2 px-2 sm:px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-[11px] sm:text-xs font-bold transition-all hover:border-slate-300 truncate"
              >
                <AppleLogo className="h-3.5 w-3.5 fill-current text-slate-900 shrink-0" />
                <span className="truncate">App Store</span>
              </a>
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 sm:gap-2 py-2 px-2 sm:px-3 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-[11px] sm:text-xs font-bold transition-all hover:border-slate-300 truncate"
              >
                <PlayStoreLogo className="h-3.5 w-3.5 fill-current text-slate-900 shrink-0" />
                <span className="truncate">Play Store</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="w-full text-center text-xs sm:text-sm text-slate-600 hover:text-slate-900 font-medium transition-colors pt-1"
          >
            Start New Estimate
          </button>
        </div>
      )}

      {isAppModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setIsAppModalOpen(false)}
        >
          <div
            className="relative w-full max-w-sm rounded-[28px] bg-white p-6 shadow-2xl border border-slate-100 space-y-4 text-center animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close modal"
              onClick={() => setIsAppModalOpen(false)}
              className="absolute right-4 top-4 p-1.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mx-auto shadow-xs">
              <Smartphone className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h3 className="text-lg font-bold text-slate-900">
                NextTow Mobile App
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Track your driver live on GPS, confirm this estimate, and manage roadside assistance 24/7.
              </p>
            </div>

            <div className="space-y-2.5 pt-1">
              <a
                href="https://apps.apple.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl bg-slate-900 hover:bg-black text-white py-3 px-4 flex items-center justify-center gap-3 transition-colors shadow-md text-xs sm:text-sm"
              >
                <AppleLogo className="w-4 h-4 fill-current shrink-0" />
                <div className="text-left leading-tight">
                  <p className="text-[10px] text-slate-300">Download on the</p>
                  <p className="font-bold text-white">App Store</p>
                </div>
              </a>

              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl bg-slate-900 hover:bg-black text-white py-3 px-4 flex items-center justify-center gap-3 transition-colors shadow-md text-xs sm:text-sm"
              >
                <PlayStoreLogo className="w-4 h-4 fill-current shrink-0" />
                <div className="text-left leading-tight">
                  <p className="text-[10px] text-slate-300">Get it on</p>
                  <p className="font-bold text-white">Google Play</p>
                </div>
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsAppModalOpen(false)}
              className="text-xs text-slate-600 hover:text-slate-900 font-semibold pt-1"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
