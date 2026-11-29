export type CarSegmentType = "Basic" | "Standard" | "Premium";
export type CoverageTierLabel = "Gold" | "Platinum" | "Diamond";

export interface VehicleSegmentDefinition {
  segment: CarSegmentType;
  tierLabel: CoverageTierLabel;
  packageTitle: string;
  profile: string;
  makes: string[];
  patterns: RegExp[];
}

export const VEHICLE_SEGMENTS: Record<CarSegmentType, VehicleSegmentDefinition> = {
  Basic: {
    segment: "Basic",
    tierLabel: "Gold",
    packageTitle: "Basic RSA Package (Gold)",
    profile: "Hatchbacks, compact sedans, and budget/older mass-market cars.",
    makes: [
      "Maruti Suzuki",
      "Tata Motors",
      "Hyundai",
      "Renault",
      "Nissan",
      "Citroen",
      "Datsun",
      "Fiat",
      "Chevrolet",
      "Hindustan Motors",
      "Premier",
    ],
    patterns: [
      /\bmaruti\b/i,
      /\bsuzuki\b/i,
      /\btata\b/i,
      /\bhyundai\b/i,
      /\brenault\b/i,
      /\bnissan\b/i,
      /\bcitroen\b/i,
      /\bdatsun\b/i,
      /\bfiat\b/i,
      /\bchevrolet\b/i,
      /\bchevy\b/i,
      /\bhindustan\b/i,
      /\bambassador\b/i,
      /\bpremier\b/i,
      /\bpadmini\b/i,
    ],
  },
  Standard: {
    segment: "Standard",
    tierLabel: "Platinum",
    packageTitle: "Standard RSA Package (Platinum)",
    profile: "Mid-size to full-size SUVs, sedans, lifestyle/utility vehicles, and mainstream EVs.",
    makes: [
      "Mahindra",
      "Kia",
      "Toyota",
      "Honda",
      "MG Motor",
      "Skoda",
      "Volkswagen",
      "Jeep",
      "Force Motors",
      "Isuzu",
      "BYD",
      "VinFast",
      "Ford",
      "Mitsubishi",
      "SsangYong",
    ],
    patterns: [
      /\bmahindra\b/i,
      /\bm&m\b/i,
      /\bkia\b/i,
      /\btoyota\b/i,
      /\bhonda\b/i,
      /\bmg\b/i,
      /\bmorris\s*garages\b/i,
      /\bskoda\b/i,
      /\bvolkswagen\b/i,
      /\bvw\b/i,
      /\bjeep\b/i,
      /\bforce\b/i,
      /\bgurkha\b/i,
      /\btrax\b/i,
      /\bisuzu\b/i,
      /\bbyd\b/i,
      /\bvinfast\b/i,
      /\bford\b/i,
      /\bmitsubishi\b/i,
      /\bssangyong\b/i,
    ],
  },
  Premium: {
    segment: "Premium",
    tierLabel: "Diamond",
    packageTitle: "Premium RSA Package (Diamond)",
    profile: "Luxury sedans/SUVs, AWD/4WD vehicles, low-ground-clearance cars, and supercars.",
    makes: [
      "Mercedes-Benz",
      "BMW",
      "Audi",
      "Volvo",
      "Jaguar",
      "Land Rover",
      "Lexus",
      "Mini",
      "Porsche",
      "Tesla",
      "Lamborghini",
      "Ferrari",
      "Rolls-Royce",
      "Bentley",
      "Aston Martin",
      "Maserati",
      "McLaren",
    ],
    patterns: [
      /\bmercedes\b/i,
      /\bbenz\b/i,
      /\bdaimler\b/i,
      /\bbmw\b/i,
      /\baudi\b/i,
      /\bvolvo\b/i,
      /\bjaguar\b/i,
      /\bland\s*rover\b/i,
      /\brange\s*rover\b/i,
      /\bdefender\b/i,
      /\bevoque\b/i,
      /\blexus\b/i,
      /\bmini\b/i,
      /\bcooper\b/i,
      /\bporsche\b/i,
      /\btesla\b/i,
      /\blamborghini\b/i,
      /\bferrari\b/i,
      /\brolls\s*[-]?\s*royce\b/i,
      /\bbentley\b/i,
      /\baston\s*martin\b/i,
      /\bmaserati\b/i,
      /\bmclaren\b/i,
    ],
  },
};

export interface DetectedSegmentResult {
  segment: CarSegmentType;
  tierLabel: CoverageTierLabel;
  packageTitle: string;
  profile: string;
  matchedMakeName: string | null;
  isAutoDetected: boolean;
}

/**
 * Detects the applicable roadside assistance package segment based on the vehicle make string.
 */
export function detectVehicleSegment(makeInput: string | null | undefined): DetectedSegmentResult {
  const raw = (makeInput || "").trim();
  if (!raw) {
    return {
      segment: "Basic",
      tierLabel: "Gold",
      packageTitle: VEHICLE_SEGMENTS.Basic.packageTitle,
      profile: VEHICLE_SEGMENTS.Basic.profile,
      matchedMakeName: null,
      isAutoDetected: false,
    };
  }

  // 1. Check Premium first (to prevent any false standard matches)
  for (const pattern of VEHICLE_SEGMENTS.Premium.patterns) {
    if (pattern.test(raw)) {
      const canonical = VEHICLE_SEGMENTS.Premium.makes.find((m) =>
        raw.toLowerCase().includes(m.toLowerCase())
      ) || raw;
      return {
        segment: "Premium",
        tierLabel: "Diamond",
        packageTitle: VEHICLE_SEGMENTS.Premium.packageTitle,
        profile: VEHICLE_SEGMENTS.Premium.profile,
        matchedMakeName: canonical,
        isAutoDetected: true,
      };
    }
  }

  // 2. Check Standard
  for (const pattern of VEHICLE_SEGMENTS.Standard.patterns) {
    if (pattern.test(raw)) {
      const canonical = VEHICLE_SEGMENTS.Standard.makes.find((m) =>
        raw.toLowerCase().includes(m.toLowerCase())
      ) || raw;
      return {
        segment: "Standard",
        tierLabel: "Platinum",
        packageTitle: VEHICLE_SEGMENTS.Standard.packageTitle,
        profile: VEHICLE_SEGMENTS.Standard.profile,
        matchedMakeName: canonical,
        isAutoDetected: true,
      };
    }
  }

  // 3. Check Basic
  for (const pattern of VEHICLE_SEGMENTS.Basic.patterns) {
    if (pattern.test(raw)) {
      const canonical = VEHICLE_SEGMENTS.Basic.makes.find((m) =>
        raw.toLowerCase().includes(m.toLowerCase())
      ) || raw;
      return {
        segment: "Basic",
        tierLabel: "Gold",
        packageTitle: VEHICLE_SEGMENTS.Basic.packageTitle,
        profile: VEHICLE_SEGMENTS.Basic.profile,
        matchedMakeName: canonical,
        isAutoDetected: true,
      };
    }
  }

  // 4. Default if make string not recognized in any catalog
  return {
    segment: "Basic",
    tierLabel: "Gold",
    packageTitle: VEHICLE_SEGMENTS.Basic.packageTitle,
    profile: VEHICLE_SEGMENTS.Basic.profile,
    matchedMakeName: null,
    isAutoDetected: false,
  };
}

/**
 * Returns all predefined vehicle makes across all 3 tiers for auto-completion / datalist.
 */
export const ALL_PREDEFINED_MAKES = [
  ...VEHICLE_SEGMENTS.Basic.makes,
  ...VEHICLE_SEGMENTS.Standard.makes,
  ...VEHICLE_SEGMENTS.Premium.makes,
].sort();
