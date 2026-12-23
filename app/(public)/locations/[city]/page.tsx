import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import {
  constructMetadata,
  generateCityServiceSchema,
  generateBreadcrumbSchema,
  generateFaqSchema,
} from "@/config/seo";
import { METRO_LOCATIONS } from "@/lib/constants/locations";
import { ALL_SERVICES } from "@/lib/constants/services";
import { siteConfig } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ServicesCatalog } from "@/components/services/services-catalog";
import {
  MapPin,
  Clock,
  Truck,
  PhoneCall,
  ShieldCheck,
  CheckCircle2,
  Navigation,
} from "lucide-react";

interface Props {
  params: Promise<{ city: string }>;
}

export async function generateStaticParams() {
  return METRO_LOCATIONS.map((loc) => ({
    city: loc.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const hub = METRO_LOCATIONS.find((loc) => loc.slug === city);
  if (!hub) return constructMetadata({ title: "Location Not Found", noIndex: true });

  return constructMetadata({
    title: `24-Hour Car Towing & Tow Truck Service in ${hub.city}`,
    description: `Need a tow truck near you in ${hub.city}? ${hub.fleetCount}+ flatbeds, wheel-lifts, and heavy-duty recovery rigs covering ${hub.coverageAreas.slice(0, 3).join(", ")} with ~${hub.responseTimeMinutes}-minute arrival.`,
    keywords: [
      `towing near me ${hub.city}`,
      `car towing ${hub.city}`,
      `tow truck service ${hub.city}`,
      `24 hour towing ${hub.city}`,
      `flatbed towing ${hub.city}`,
      `heavy duty towing ${hub.city}`,
    ],
    canonicalUrlRelative: `/locations/${hub.slug}`,
  });
}

export default async function CityLocationPage({ params }: Props) {
  const { city } = await params;
  const hub = METRO_LOCATIONS.find((loc) => loc.slug === city);

  if (!hub) {
    notFound();
  }

  const cityFaqs = [
    {
      question: `How fast can a NextTow tow truck reach me in ${hub.city}?`,
      answer: `Our average arrival time across ${hub.city} is ${hub.responseTimeMinutes} minutes, backed by ${hub.activeDrivers} active drivers covering ${hub.coverageAreas.slice(0, 3).join(", ")} and surrounding highways.`,
    },
    {
      question: `How is towing cost calculated in ${hub.city}?`,
      answer: `Every service includes a fixed base fare up to the included kilometer cap. Distance beyond that cap is billed transparently per km. You can check live API pricing or calculate your exact ${hub.city} route estimate upfront before dispatch.`,
    },
    {
      question: `What types of towing are available 24/7 in ${hub.city}?`,
      answer: `We deploy hydraulic flatbed towing for luxury, EV, and AWD vehicles, wheel-lift car towing for tight basement parking, and heavy-duty recovery cranes across ${hub.city}.`,
    },
  ];

  const citySchema = generateCityServiceSchema(hub);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Locations", url: "/locations" },
    { name: hub.city, url: `/locations/${hub.slug}` },
  ]);
  const faqSchema = generateFaqSchema(cityFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(citySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="py-12 md:py-16 space-y-16">
      {/* City Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{hub.activeDrivers} Tow Trucks Active in {hub.city}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              24-Hour Car Towing &amp; Tow Truck Service in{" "}
              <span className="text-primary">{hub.city}</span>
            </h1>

            <p className="text-slate-600 text-base leading-relaxed">
              Looking for reliable towing near you across {hub.state}? Whether you
              need flatbed car towing, basement wheel-lift extraction, or heavy-duty
              roadside recovery, our nearest truck reaches you in ~{hub.responseTimeMinutes} minutes with fixed-cap upfront pricing.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`tel:${siteConfig.emergencyPhoneRaw}`}
                className="inline-flex items-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3.5 text-sm shadow-md"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Call {hub.city} Dispatch: {siteConfig.emergencyPhone}</span>
              </a>
              <Link href="/towing-cost">
                <Button variant="outline" size="lg">
                  View Towing Cost
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xl space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-900">{hub.city} Dispatch Hub</h2>
                    <p className="text-xs text-slate-600">Live operational command center</p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-600" />
                  Active Units
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs text-slate-500 font-medium">Average Response Time</span>
                  <span className="text-xs font-bold text-slate-900">{hub.responseTimeMinutes} Minutes</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs text-slate-500 font-medium">Dedicated Fleet Size</span>
                  <span className="text-xs font-bold text-slate-900">{hub.fleetCount}+ Stationed Trucks</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-xs text-slate-600 font-medium">Coverage Readiness</span>
                  <span className="text-xs font-bold text-emerald-700">24/7 Priority Emergency</span>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={`tel:${siteConfig.emergencyPhoneRaw}`}
                  className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-secondary text-white font-bold py-3.5 text-sm shadow-md transition-colors"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call {hub.city} Fleet Dispatch Now</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Areas within this Metro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Key Expressways & Zones Covered in {hub.city}
            </h2>
            <p className="text-slate-500 text-sm mt-1">
              Stationed units with rapid entry permissions and bypass clearances.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {hub.coverageAreas.map((area, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-semibold text-slate-800 flex items-center gap-2"
              >
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services available in this city */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Towing &amp; Recovery Services in {hub.city}
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Dedicated pages for specialized car towing, flatbed transport, and heavy recovery.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ALL_SERVICES.filter((s) => s.category === "towing").map((srv) => (
            <Link
              key={srv.slug}
              href={`/services/${srv.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-primary/40 hover:shadow-sm transition-all space-y-1.5"
            >
              <h3 className="font-bold text-slate-900 text-base">{srv.title} in {hub.city}</h3>
              <p className="text-xs text-slate-600 line-clamp-2">{srv.shortDesc}</p>
            </Link>
          ))}
        </div>
        <ServicesCatalog />
      </section>

      {/* City FAQs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <h2 className="text-2xl font-bold text-slate-900">
          {hub.city} Towing FAQs
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {cityFaqs.map((faq, idx) => (
            <div key={idx} className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2">
              <h3 className="font-bold text-slate-900 text-base">{faq.question}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
    </>
  );
}
