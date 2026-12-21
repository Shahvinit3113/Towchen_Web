import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  constructMetadata,
  generateServiceSchema,
  generateBreadcrumbSchema,
  generateFaqSchema,
} from "@/config/seo";
import { siteConfig } from "@/config/site";
import { ALL_SERVICES } from "@/lib/constants/services";
import { METRO_LOCATIONS } from "@/lib/constants/locations";
import { FAQS } from "@/lib/constants/faq";
import {
  fetchLiveServicesFromApi,
  findLivePricingForServiceSlug,
} from "@/lib/api/live-pricing";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  PhoneCall,
  MapPin,
  ShieldCheck,
  Clock,
  ArrowRight,
  Truck,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = ALL_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return constructMetadata({ title: "Service Not Found", noIndex: true });
  }

  return constructMetadata({
    title: `${service.title} | 24/7 Dispatch & Upfront Pricing`,
    description: `${service.shortDesc} 24/7 dispatch across India with fixed-cap upfront pricing and live GPS tracking.`,
    keywords: [
      service.title,
      `${service.title} near me`,
      `${service.title} cost`,
      `${service.title} India`,
      service.category === "towing" ? "24/7 towing service" : "roadside assistance",
      "car towing near me",
      "emergency car breakdown",
      siteConfig.name,
    ],
    canonicalUrlRelative: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = ALL_SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const livePricing = await fetchLiveServicesFromApi();
  const liveServiceRate = findLivePricingForServiceSlug(livePricing, service.slug);

  const relatedFaqs = FAQS.filter(
    (f) => f.category === service.category || f.category === "general" || f.category === "pricing"
  );
  const otherServices = ALL_SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);

  const serviceSchema = generateServiceSchema({
    ...service,
    basePrice: liveServiceRate?.basePrice ?? null,
  });
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.title, url: `/services/${service.slug}` },
  ]);
  const faqSchema = generateFaqSchema(relatedFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="py-10 sm:py-14 md:py-16 space-y-12 sm:space-y-16">
        {/* Breadcrumb & Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500 flex items-center gap-2">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span>/</span>
            <Link href="/services" className="hover:text-primary transition-colors">
              Services
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-semibold">{service.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <Badge variant="primary" className="capitalize">
                24/7 {service.category} Service
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                {service.fullDesc}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={`tel:${siteConfig.emergencyPhoneRaw}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3.5 text-sm shadow-md transition-all"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call Dispatch: {siteConfig.emergencyPhone}</span>
                </a>
                <Link href="/#estimate-calculator">
                  <Button variant="outline" size="lg">
                    Calculate Instant Estimate
                  </Button>
                </Link>
              </div>
            </div>

            {/* Citation-Ready Summary Card (GEO) */}
            <div className="lg:col-span-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-bold text-slate-900 text-base">Service Quick Facts</h2>
                    <p className="text-xs text-slate-500">Upfront &amp; Verified Dispatch Specs</p>
                  </div>
                </div>
                {liveServiceRate?.basePrice !== null && liveServiceRate?.basePrice !== undefined ? (
                  <Badge variant="success" className="font-mono">
                    ₹{liveServiceRate.basePrice}
                    {liveServiceRate.baseDistance ? ` / ${liveServiceRate.baseDistance} km` : ""}
                  </Badge>
                ) : (
                  <Badge variant="success">Live Quote</Badge>
                )}
              </div>

              <dl className="space-y-3 text-sm">
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 gap-2">
                  <dt className="text-slate-500 font-medium">Fixed Base Fare</dt>
                  <dd className="font-bold text-slate-900 text-right">
                    {liveServiceRate?.basePrice !== null && liveServiceRate?.basePrice !== undefined ? (
                      <>
                        ₹{liveServiceRate.basePrice} INR
                        {liveServiceRate.baseDistance
                          ? ` (up to ${liveServiceRate.baseDistance} km)`
                          : ""}
                      </>
                    ) : (
                      <Link href="/towing-cost" className="text-primary hover:underline">
                        Check Live API Rate
                      </Link>
                    )}
                  </dd>
                </div>
                {liveServiceRate?.extraDistancePrice !== null &&
                  liveServiceRate?.extraDistancePrice !== undefined &&
                  liveServiceRate?.baseDistance !== null &&
                  liveServiceRate?.baseDistance !== undefined && (
                    <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 gap-2">
                      <dt className="text-slate-500 font-medium">After Distance Cap</dt>
                      <dd className="font-bold text-slate-900 text-right">
                        ₹{liveServiceRate.extraDistancePrice}/km beyond {liveServiceRate.baseDistance} km
                      </dd>
                    </div>
                  )}
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <dt className="text-slate-500 font-medium">Average Arrival ETA</dt>
                  <dd className="font-bold text-slate-900 flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-primary" />
                    15–20 Minutes
                  </dd>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <dt className="text-slate-500 font-medium">Availability</dt>
                  <dd className="font-bold text-emerald-700">{siteConfig.operatingHours}</dd>
                </div>
                <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <dt className="text-slate-500 font-medium">Transit Protection</dt>
                  <dd className="font-bold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    Insured &amp; GPS Tracked
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        {/* Key Specifications */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">
              What Is Included in {service.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {service.features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-start gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* City Coverage Internal Links */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Available Metropolitan Hubs for {service.title}
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Select your city to check local dispatch ETA, active fleet count, and expressway zones.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {METRO_LOCATIONS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/locations/${hub.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-primary/40 hover:shadow-md transition-all space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 group-hover:text-primary transition-colors flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-primary" />
                    {hub.city}
                  </span>
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-primary transition-colors" />
                </div>
                <p className="text-xs text-slate-500">
                  ~{hub.responseTimeMinutes} min ETA • {hub.fleetCount}+ units
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Service FAQs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {relatedFaqs.map((faq, idx) => (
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

        {/* Related Services */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">
              Other Emergency &amp; Recovery Services
            </h2>
            <Link
              href="/towing-cost"
              className="text-sm font-bold text-primary hover:underline"
            >
              View Towing Cost Guide →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherServices.map((item) => {
              const otherLive = findLivePricingForServiceSlug(livePricing, item.slug);
              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-primary/40 transition-all space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="secondary" className="capitalize text-[10px]">
                      {item.category}
                    </Badge>
                    {otherLive?.basePrice !== null && otherLive?.basePrice !== undefined ? (
                      <span className="text-xs font-mono font-bold text-primary">
                        ₹{otherLive.basePrice}+
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-primary">Live Rate</span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm">{item.title}</h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{item.shortDesc}</p>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
