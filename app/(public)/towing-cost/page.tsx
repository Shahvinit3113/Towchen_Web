import React from "react";
import Link from "next/link";
import {
  constructMetadata,
  generateBreadcrumbSchema,
  generateFaqSchema,
} from "@/config/seo";
import { siteConfig } from "@/config/site";
import { fetchLiveServicesFromApi } from "@/lib/api/live-pricing";
import { FAQS } from "@/lib/constants/faq";
import { METRO_LOCATIONS } from "@/lib/constants/locations";
import { EstimateWidget } from "@/components/estimate/estimate-widget";
import { Badge } from "@/components/ui/badge";
import {
  Calculator,
  CheckCircle2,
  MapPin,
  PhoneCall,
  Route,
  ShieldCheck,
  Truck,
  ArrowRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = constructMetadata({
  title: "How Much Is a Tow Truck? Towing Cost & Transparent Pricing",
  description:
    "Check live tow truck cost and affordable roadside assistance rates. Fixed base fare up to the included distance cap, transparent per-km rates after, and zero hidden charges.",
  keywords: [
    "towing cost",
    "how much is a tow truck",
    "tow truck cost per km",
    "affordable tow truck near me",
    "cheap tow truck near me",
    "car towing charges",
    "flatbed towing cost",
    "24 hour towing price",
  ],
  canonicalUrlRelative: "/towing-cost",
});

export default async function TowingCostPage() {
  const livePricing = await fetchLiveServicesFromApi();
  const pricingFaqs = FAQS.filter(
    (f) => f.category === "pricing" || f.category === "towing" || f.category === "general"
  );

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Towing Cost & Pricing", url: "/towing-cost" },
  ]);
  const faqSchema = generateFaqSchema(pricingFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="py-10 sm:py-14 md:py-16 space-y-12 sm:space-y-16">
        {/* Hero + Live Instant Estimator */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-5">
              <Badge variant="primary">Live API Pricing &amp; Distance Cap Model</Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                How Much Does a Tow Truck Cost?
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                NextTow uses upfront, transparent pricing powered by our live dispatch
                rate card. Every service includes a <strong>fixed base fare up to its included kilometer cap</strong>—you only pay an extra per-km charge if your trip goes beyond that distance cap.
              </p>

              {/* How the fixed-km cap works */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3 shadow-xs">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Route className="h-5 w-5 text-primary" />
                  How Your Towing Fare Is Calculated
                </h2>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Fixed Base Amount Within Cap:</strong> Each tow truck or roadside unit covers up to its included distance cap at a fixed base fare.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Per-Km Charge Only Beyond Cap:</strong> Extra distance fees apply strictly to kilometers traveled after crossing the included cap.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Upfront Before Dispatch:</strong> Applicable GST and route distance are shown upfront in the estimator before you confirm.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={`tel:${siteConfig.emergencyPhoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3.5 text-sm shadow-md transition-all"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call for Instant Quote: {siteConfig.emergencyPhone}</span>
                </a>
                <Link
                  href="/towing"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-semibold px-6 py-3.5 text-sm transition-all"
                >
                  Compare Towing Trucks
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6" id="cost-calculator">
              <EstimateWidget />
            </div>
          </div>
        </section>

        {/* Live API Rate Table */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">
                <Calculator className="h-4 w-4" />
                <span>Live Dispatch Rate Card</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Current Towing &amp; Roadside Base Rates
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Rates fetched live from the NextTow dispatch API. Final quotes vary by exact route distance and vehicle category.
              </p>
            </div>
            {livePricing.fromApi && (
              <Badge variant="success" className="w-fit font-semibold">
                Live API Rates Active
              </Badge>
            )}
          </div>

          {livePricing.fromApi && livePricing.items.length > 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500">
                      <th className="py-4 px-5">Service Type</th>
                      <th className="py-4 px-5">Category</th>
                      <th className="py-4 px-5">Fixed Base Fare</th>
                      <th className="py-4 px-5">Included Distance Cap</th>
                      <th className="py-4 px-5">Extra Per-Km After Cap</th>
                      <th className="py-4 px-5 text-right">Estimate</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {livePricing.items.map((item) => (
                      <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                        <td className="py-4 px-5 font-bold text-slate-900">
                          <div className="flex items-center gap-2">
                            <Truck className="h-4 w-4 text-primary shrink-0" />
                            <span>{item.name}</span>
                            {item.ton && item.ton > 1.5 && (
                              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                                {item.ton} Ton
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-4 px-5 text-slate-600">{item.serviceName}</td>
                        <td className="py-4 px-5 font-black text-slate-900">
                          {item.basePrice !== null ? `₹${item.basePrice}` : "Live quote"}
                        </td>
                        <td className="py-4 px-5 text-slate-700 font-medium">
                          {item.baseDistance !== null
                            ? `Fixed up to ${item.baseDistance} km`
                            : "Per route"}
                        </td>
                        <td className="py-4 px-5 text-slate-700">
                          {item.extraDistancePrice !== null && item.baseDistance !== null
                            ? `₹${item.extraDistancePrice}/km beyond ${item.baseDistance} km`
                            : item.extraDistancePrice !== null
                            ? `₹${item.extraDistancePrice}/km`
                            : "Calculated by route"}
                        </td>
                        <td className="py-4 px-5 text-right">
                          <Link
                            href="#cost-calculator"
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:text-secondary"
                          >
                            <span>Check route</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>
                  Prices exclude applicable GST. Nearest-unit availability and exact road distance are calculated in real time above.
                </span>
              </div>
            </div>
          ) : (
            <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center space-y-3 shadow-xs">
              <p className="text-base font-bold text-slate-900">
                Live Dispatch Rates Are Calculated Per Route
              </p>
              <p className="text-sm text-slate-600 max-w-xl mx-auto">
                Enter your pickup and drop-off locations in the live estimator above or call{" "}
                <a href={`tel:${siteConfig.emergencyPhoneRaw}`} className="font-bold text-primary hover:underline">
                  {siteConfig.emergencyPhone}
                </a>{" "}
                to see the exact fixed base fare, distance cap, and total price for your route.
              </p>
            </div>
          )}
        </section>

        {/* City Coverage Links */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Check Towing Rates &amp; Arrival Times by City
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              24/7 dispatch hubs across major Indian cities and expressways.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {METRO_LOCATIONS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/locations/${hub.slug}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 hover:border-primary/40 hover:shadow-sm transition-all space-y-1"
              >
                <div className="flex items-center gap-1.5 font-bold text-slate-900 text-sm">
                  <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                  <span className="truncate">{hub.city}</span>
                </div>
                <p className="text-xs text-slate-500">
                  ~{hub.responseTimeMinutes} min ETA • {hub.fleetCount}+ trucks
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Pricing FAQs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Towing Cost Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pricingFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 space-y-2"
              >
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
