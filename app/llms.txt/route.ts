import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { ALL_SERVICES } from "@/lib/constants/services";
import { METRO_LOCATIONS } from "@/lib/constants/locations";

export const revalidate = 3600;

export async function GET() {
  const baseUrl = siteConfig.url;

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Core Facts",
    `- Brand: ${siteConfig.name}`,
    `- Operating Hours: ${siteConfig.operatingHours}`,
    `- 24/7 Emergency Hotline: ${siteConfig.emergencyPhone}`,
    `- Support Email: ${siteConfig.supportEmail}`,
    `- Headquarters: ${siteConfig.headquarters.address}, ${siteConfig.headquarters.city}, ${siteConfig.headquarters.state} ${siteConfig.headquarters.postalCode}, ${siteConfig.headquarters.country}`,
    `- Pricing Model: Upfront transparent pricing in INR (₹) with live GPS driver tracking`,
    "",
    "## Primary Pages",
    `- [Home & Instant Estimate](${baseUrl}/): Instant fare calculator and 24/7 emergency dispatch`,
    `- [Towing Services](${baseUrl}/towing): Flatbed, wheel-lift, accident recovery, and EV-safe towing`,
    `- [Roadside Assistance](${baseUrl}/roadside-assistance): Battery jumpstart, flat tire repair, fuel delivery, and lockout rescue`,
    `- [Full Service Catalog](${baseUrl}/services): Complete towing and RSA directory with upfront rates`,
    `- [Metropolitan Coverage](${baseUrl}/locations): Active city hubs, response times, and highway corridors`,
    `- [FAQ](${baseUrl}/faq): Answers on pricing, EV safety, response times, and dealer partnerships`,
    `- [About](${baseUrl}/about): Company mission and fleet standards`,
    `- [Contact](${baseUrl}/contact): 24/7 dispatch & partnership inquiries`,
    "",
    "## Services",
    ...ALL_SERVICES.map(
      (s) =>
        `- [${s.title}](${baseUrl}/services/${s.slug}): Starting at ₹${s.basePrice} — ${s.shortDesc}`
    ),
    "",
    "## Metropolitan Hubs",
    ...METRO_LOCATIONS.map(
      (loc) =>
        `- [${loc.city}, ${loc.state}](${baseUrl}/locations/${loc.slug}): ~${loc.responseTimeMinutes} min avg arrival, ${loc.fleetCount}+ units (${loc.coverageAreas.slice(0, 3).join(", ")})`
    ),
    "",
    "## Extended Knowledge Base",
    `- [Full AI Knowledge Base (llms-full.txt)](${baseUrl}/llms-full.txt): Complete service specifications, pricing, coverage areas, and FAQs`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
