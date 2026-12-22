export interface LiveSubServicePricing {
  id: number;
  serviceId: number;
  serviceName: string;
  name: string;
  slug: string;
  basePrice: number | null;
  baseDistance: number | null;
  extraDistancePrice: number | null;
  ton: number | null;
  journeyType: string | null;
  conditions: string[];
}

export interface LivePricingResult {
  fromApi: boolean;
  items: LiveSubServicePricing[];
}

function getApiBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_API_URL || "https://towchen-api-1.onrender.com";
  return raw.replace(/\/+$/, "");
}

function toNumberOrNull(val: unknown): number | null {
  if (val === null || val === undefined || val === "") return null;
  const num = Number(val);
  return Number.isFinite(num) ? num : null;
}

/**
 * Fetches live service & sub-service pricing directly from the backend API.
 * Never falls back to hardcoded prices: returns `fromApi: false` if the API
 * cannot be reached or returns no pricing records.
 */
export async function fetchLiveServicesFromApi(): Promise<LivePricingResult> {
  const baseUrl = getApiBaseUrl();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 4000);

  try {
    const res = await fetch(`${baseUrl}/service?include_sub_services=true`, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
      cache: "no-store",
    });

    clearTimeout(timeout);

    if (!res.ok) {
      return { fromApi: false, items: [] };
    }

    const json = await res.json();
    const services = json?.data ?? json;

    if (!Array.isArray(services) || services.length === 0) {
      return { fromApi: false, items: [] };
    }

    const items: LiveSubServicePricing[] = [];

    for (const service of services) {
      const subServices = Array.isArray(service?.sub_services)
        ? service.sub_services
        : [];

      for (const sub of subServices) {
        if (sub?.is_active === false || !sub?.name) continue;

        const basePrice = toNumberOrNull(sub.base_price);
        const baseDistance = toNumberOrNull(sub.base_distance);
        const extraDistancePrice = toNumberOrNull(sub.extra_distance_price);

        const conditions = Array.isArray(sub.conditions)
          ? sub.conditions
              .map((c: any) => (typeof c === "string" ? c : c?.condition))
              .filter((c: unknown): c is string => Boolean(c))
          : [];

        items.push({
          id: Number(sub.id),
          serviceId: Number(service.id),
          serviceName: String(service.name || "Towing"),
          name: String(sub.name),
          slug: String(sub.name)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, ""),
          basePrice,
          baseDistance,
          extraDistancePrice,
          ton: toNumberOrNull(sub.ton),
          journeyType: sub.journey_type ? String(sub.journey_type) : null,
          conditions,
        });
      }
    }

    const hasApiRates = items.some((item) => item.basePrice !== null);
    return {
      fromApi: hasApiRates,
      items: hasApiRates ? items : [],
    };
  } catch {
    clearTimeout(timeout);
    return { fromApi: false, items: [] };
  }
}

const SLUG_MATCH_TERMS: Record<string, string[]> = {
  "flatbed-towing": ["flatbed"],
  "wheel-lift-towing": ["underlift", "wheel-lift", "wheel lift"],
  "heavy-duty-towing": ["12 ton", "25+ ton", "25 ton", "heavy", "hydra"],
  "accident-recovery": ["12 ton", "hydra", "recovery", "winch"],
  "ev-towing": ["zero degree", "flatbed", "ev"],
  "battery-jumpstart": ["jump start", "jumpstart", "battery"],
  "flat-tire-service": ["tire", "tyre", "puncture", "mechanic"],
  "fuel-delivery": ["fuel"],
  "lockout-assistance": ["lock", "custod"],
};

export function findLivePricingForServiceSlug(
  liveResult: LivePricingResult,
  serviceSlug: string
): LiveSubServicePricing | null {
  if (!liveResult.fromApi || liveResult.items.length === 0) {
    return null;
  }

  const normalizedSlug = serviceSlug.toLowerCase();
  const direct = liveResult.items.find((item) => item.slug === normalizedSlug);
  if (direct && direct.basePrice !== null) {
    return direct;
  }

  const terms = SLUG_MATCH_TERMS[normalizedSlug] || [
    normalizedSlug.replace(/-/g, " "),
  ];

  for (const term of terms) {
    const match = liveResult.items.find((item) => {
      if (item.basePrice === null) return false;
      const haystack = `${item.name} ${item.serviceName}`.toLowerCase();
      if (normalizedSlug === "flatbed-towing" && haystack.includes("2-wheeler")) {
        return false;
      }
      return haystack.includes(term);
    });
    if (match) return match;
  }

  return null;
}
