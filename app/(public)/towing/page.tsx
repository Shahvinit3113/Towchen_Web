import React from "react";
import Link from "next/link";
import {
  constructMetadata,
  generateServiceSchema,
  generateBreadcrumbSchema,
} from "@/config/seo";
import { siteConfig } from "@/config/site";
import { ALL_SERVICES } from "@/lib/constants/services";
import {
  fetchLiveServicesFromApi,
  findLivePricingForServiceSlug,
} from "@/lib/api/live-pricing";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Truck,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Clock,
  PhoneCall,
  ShieldAlert,
  ArrowRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = constructMetadata({
  title: "24/7 Towing Company | Car, Flatbed & Heavy Duty Tow Truck Service",
  description:
    "Reliable 24-hour towing company for car towing, hydraulic flatbed transport, wheel-lift basement extraction, and heavy-duty recovery with upfront pricing.",
  keywords: [
    "towing near me",
    "tow company",
    "towing company near me",
    "car towing near me",
    "tow truck service near me",
    "24 hour towing near me",
    "heavy duty towing near me",
    "flatbed towing near me",
  ],
  canonicalUrlRelative: "/towing",
});

export default async function TowingPage() {
  const towingServices = ALL_SERVICES.filter((s) => s.category === "towing");
  const livePricing = await fetchLiveServicesFromApi();
  const serviceSchemas = towingServices.map((s) => {
    const live = findLivePricingForServiceSlug(livePricing, s.slug);
    return generateServiceSchema({
      ...s,
      basePrice: live?.basePrice ?? null,
    });
  });
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Towing Services", url: "/towing" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {serviceSchemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <div className="py-8 sm:py-12 md:py-16 space-y-10 sm:space-y-16">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3 sm:space-y-4">
          <Badge variant="primary">24/7 Heavy & Flatbed Fleet</Badge>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            24/7 Car Towing, Flatbed &amp; Heavy-Duty Tow Truck Service
          </h1>
          <p className="text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
            From tight basement car extraction to heavy-duty highway recovery,
            NextTow is a 24-hour towing company dispatching hydraulic flatbeds,
            wheel-lifts, and heavy winches with transparent distance-cap pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={`tel:${siteConfig.emergencyPhoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white font-bold px-6 py-3.5 text-sm shadow-md transition-all active:scale-95"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Call Hotline: {siteConfig.emergencyPhone}</span>
            </a>
            <Link
              href="/towing-cost"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold px-6 py-3.5 text-sm transition-all active:scale-95"
            >
              Check Towing Cost
            </Link>
          </div>
        </div>
      </section>

      {/* Towing Services Deep-Dive */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {towingServices.map((srv) => {
            const live = findLivePricingForServiceSlug(livePricing, srv.slug);
            return (
              <div
                key={srv.id}
                className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-white p-5 sm:p-8 shadow-sm hover:border-primary/30 transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center">
                      <Truck className="h-6 w-6" />
                    </div>
                    {live?.basePrice !== null && live?.basePrice !== undefined ? (
                      <Badge variant="secondary" className="font-mono">
                        ₹{live.basePrice}
                        {live.baseDistance ? ` (up to ${live.baseDistance} km)` : ""}
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Upfront Live Quote</Badge>
                    )}
                  </div>

                  <h2 className="text-2xl font-bold text-slate-900">{srv.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {srv.fullDesc}
                  </p>

                  <div className="pt-4 border-t border-slate-100 space-y-2">
                    <p className="text-xs font-bold uppercase text-slate-600 tracking-wider">
                      Key Specifications:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {srv.features.map((feat, idx) => (
                        <div
                          key={idx}
                          className="text-xs text-slate-700 flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/services/${srv.slug}`}
                    className="text-xs font-bold text-primary hover:text-secondary inline-flex items-center gap-1"
                  >
                    <span>Explore {srv.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/towing-cost"
                    className="text-xs font-semibold text-slate-600 hover:text-primary"
                  >
                    View Cost Guide
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Safety & Protocol Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl dark-gradient text-white p-8 md:p-12 space-y-6">
          <div className="max-w-2xl space-y-2">
            <Badge variant="primary" className="bg-primary/50/20 text-blue-300 border-blue-400/30">
              Zero-Damage Promise
            </Badge>
            <h2 className="text-3xl font-black tracking-tight">
              Strict OEM-Compliant Towing Safety Standards
            </h2>
            <p className="text-slate-300 text-sm">
              We never tow all-wheel-drive or electric vehicles with drive wheels
              dragging. Our certified equipment prevents mechanical stress on
              differentials, gearboxes, and suspension.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-800">
            <div className="space-y-1">
              <ShieldCheck className="h-6 w-6 text-blue-400" />
              <h3 className="font-bold text-base">₹50 Lakhs Transit Cover</h3>
              <p className="text-xs text-slate-400">
                Full comprehensive marine/cargo transit insurance coverage on every dispatched trip.
              </p>
            </div>
            <div className="space-y-1">
              <Zap className="h-6 w-6 text-blue-400" />
              <h3 className="font-bold text-base">Electric Vehicle Qualified</h3>
              <p className="text-xs text-slate-400">
                Trained on high-voltage cutoff switches and regenerative motor free-wheeling protocols.
              </p>
            </div>
            <div className="space-y-1">
              <Clock className="h-6 w-6 text-blue-400" />
              <h3 className="font-bold text-base">Real-time GPS Tracking</h3>
              <p className="text-xs text-slate-400">
                Watch the tow truck approach your location on a live interactive map link.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Rapid Dispatch Assistance Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl blue-gradient text-white p-8 sm:p-12 text-center space-y-6 shadow-xl shadow-primary/20">
          <div className="w-14 h-14 rounded-2xl bg-white/10 mx-auto flex items-center justify-center text-white">
            <Truck className="h-7 w-7" />
          </div>
          <div className="max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Immediate Tow Truck Dispatch Required?
            </h2>
            <p className="text-blue-100 text-sm sm:text-base">
              Our central dispatch operators connect directly with stationed flatbed drivers in your sector. Average 20-minute arrival guarantee.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={`tel:${siteConfig.emergencyPhoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-white hover:bg-slate-100 text-primary font-bold py-4 px-8 text-base shadow-lg transition-transform active:scale-95"
            >
              <PhoneCall className="h-5 w-5" />
              <span>Call Dispatch: {siteConfig.emergencyPhone}</span>
            </a>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-white/10 hover:bg-white/15 text-white border border-white/30 font-bold py-4 px-8 text-base transition-colors"
            >
              Online Dispatch Request
            </Link>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}
