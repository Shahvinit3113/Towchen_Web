import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { ALL_SERVICES } from "@/lib/constants/services";
import { METRO_LOCATIONS } from "@/lib/constants/locations";
import { FAQS } from "@/lib/constants/faq";
import {
  fetchLiveServicesFromApi,
  findLivePricingForServiceSlug,
} from "@/lib/api/live-pricing";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = siteConfig.url;
  const livePricing = await fetchLiveServicesFromApi();

  const sections: string[] = [
    `# ${siteConfig.name} — Complete AI & Search Knowledge Base`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Organization & Dispatch Details",
    `- Website: ${baseUrl}`,
    `- 24/7 Emergency Phone: ${siteConfig.emergencyPhone} (${siteConfig.emergencyPhoneRaw})`,
    `- Support Email: ${siteConfig.supportEmail}`,
    `- Dealer Support Email: ${siteConfig.dealerSupportEmail}`,
    `- Operating Hours: ${siteConfig.operatingHours}`,
    `- Headquarters: ${siteConfig.headquarters.address}, ${siteConfig.headquarters.city}, ${siteConfig.headquarters.state} ${siteConfig.headquarters.postalCode}, ${siteConfig.headquarters.country}`,
    `- Cost Guide URL: ${baseUrl}/towing-cost`,
    "",
    "## Detailed Services",
    ...ALL_SERVICES.flatMap((s) => {
      const live = findLivePricingForServiceSlug(livePricing, s.slug);
      const pricingLines: string[] = [];
      if (live?.basePrice !== null && live?.basePrice !== undefined) {
        pricingLines.push(
          `- Live API Fixed Base Fare: ₹${live.basePrice} INR${live.baseDistance ? ` (covers up to ${live.baseDistance} km)` : ""}`
        );
        if (live.extraDistancePrice !== null && live.baseDistance !== null) {
          pricingLines.push(
            `- Extra Distance Rate: ₹${live.extraDistancePrice}/km beyond ${live.baseDistance} km`
          );
        }
      } else {
        pricingLines.push(`- Pricing: Live quote via ${baseUrl}/towing-cost`);
      }

      return [
        `### ${s.title}`,
        `- URL: ${baseUrl}/services/${s.slug}`,
        `- Category: ${s.category}`,
        ...pricingLines,
        `- Summary: ${s.fullDesc}`,
        `- Key Features: ${s.features.join("; ")}`,
        "",
      ];
    }),
    "## City Coverage & Average Dispatch Times",
    ...METRO_LOCATIONS.flatMap((loc) => [
      `### ${loc.city} (${loc.state})`,
      `- URL: ${baseUrl}/locations/${loc.slug}`,
      `- Average Response Time: ${loc.responseTimeMinutes} minutes`,
      `- Fleet Size: ${loc.fleetCount}+ stationed vehicles (${loc.activeDrivers} active drivers)`,
      `- Covered Highways & Zones: ${loc.coverageAreas.join(", ")}`,
      "",
    ]),
    "## Frequently Asked Questions",
    ...FAQS.flatMap((faq) => [
      `### ${faq.question}`,
      faq.answer,
      "",
    ]),
  ];

  return new NextResponse(sections.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
