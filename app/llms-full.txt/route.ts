import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { ALL_SERVICES } from "@/lib/constants/services";
import { METRO_LOCATIONS } from "@/lib/constants/locations";
import { FAQS } from "@/lib/constants/faq";

export const revalidate = 3600;

export async function GET() {
  const baseUrl = siteConfig.url;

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
    "",
    "## Detailed Services & Starting Prices (INR)",
    ...ALL_SERVICES.flatMap((s) => [
      `### ${s.title}`,
      `- URL: ${baseUrl}/services/${s.slug}`,
      `- Category: ${s.category}`,
      `- Starting Base Price: ₹${s.basePrice} INR`,
      `- Summary: ${s.fullDesc}`,
      `- Key Features: ${s.features.join("; ")}`,
      "",
    ]),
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
