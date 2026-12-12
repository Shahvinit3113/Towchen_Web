export type InspectionPhotoKey =
  | "front"
  | "rear"
  | "left"
  | "right"
  | "odometer"
  | "chassis"
  | "rcFront"
  | "rcBack";

export interface InspectionPhotoSlot {
  key: InspectionPhotoKey;
  label: string;
  shortLabel: string;
  guide: string;
  required: boolean;
  isRcFallback?: boolean;
}

export const INSPECTION_PHOTO_SLOTS: InspectionPhotoSlot[] = [
  {
    key: "front",
    label: "1. Front View (with Number Plate)",
    shortLabel: "Front View",
    guide: "Stand directly in front of the vehicle showing the entire front bumper, windshield, and clearly readable number plate.",
    required: true,
  },
  {
    key: "rear",
    label: "2. Rear View (with Number Plate)",
    shortLabel: "Rear View",
    guide: "Stand directly behind the vehicle showing the full rear profile, tail lights, and clearly readable number plate.",
    required: true,
  },
  {
    key: "left",
    label: "3. Left Side Full Profile",
    shortLabel: "Left Side",
    guide: "Capture the complete left side profile of the vehicle from front bumper to rear bumper.",
    required: true,
  },
  {
    key: "right",
    label: "4. Right Side Full Profile",
    shortLabel: "Right Side",
    guide: "Capture the complete right side profile of the vehicle from front bumper to rear bumper.",
    required: true,
  },
  {
    key: "odometer",
    label: "5. Live Odometer & Instrument Cluster",
    shortLabel: "Live Odometer",
    guide: "Ignition ON / engine idling, clearly showing active RPM, no critical warning lights, and exact km reading.",
    required: true,
  },
  {
    key: "chassis",
    label: "6. Chassis / VIN Plate",
    shortLabel: "Chassis / VIN",
    guide: "Close-up of the stamped Chassis / VIN number on the door pillar, under hood, or windshield corner.",
    required: true,
  },
  {
    key: "rcFront",
    label: "7a. Registration Certificate (RC) Front",
    shortLabel: "RC Front",
    guide: "Clear photo of the front side of the Vehicle Registration Certificate (fallback if Vahan RC API lookup fails).",
    required: false,
    isRcFallback: true,
  },
  {
    key: "rcBack",
    label: "7b. Registration Certificate (RC) Back",
    shortLabel: "RC Back",
    guide: "Clear photo of the back side of the Vehicle Registration Certificate (fallback if Vahan RC API lookup fails).",
    required: false,
    isRcFallback: true,
  },
];

export const MANDATORY_INSPECTION_KEYS: InspectionPhotoKey[] = [
  "front",
  "rear",
  "left",
  "right",
  "odometer",
  "chassis",
];

export function createEmptyInspectionFiles(): Record<InspectionPhotoKey, File | null> {
  return {
    front: null,
    rear: null,
    left: null,
    right: null,
    odometer: null,
    chassis: null,
    rcFront: null,
    rcBack: null,
  };
}

export function createEmptyInspectionPreviews(): Record<InspectionPhotoKey, string | null> {
  return {
    front: null,
    rear: null,
    left: null,
    right: null,
    odometer: null,
    chassis: null,
    rcFront: null,
    rcBack: null,
  };
}
