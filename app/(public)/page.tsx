import React from "react";
import Link from "next/link";
import {
  constructMetadata,
  generateLocalBusinessSchema,
  generateOrganizationSchema,
  generateWebSiteSchema,
} from "@/config/seo";
import { siteConfig } from "@/config/site";
import { METRO_LOCATIONS } from "@/lib/constants/locations";
import { EstimateWidget } from "@/components/estimate/estimate-widget";
import {
  Truck,
  Phone,
  Clock,
  ShieldCheck,
  CheckCircle2,
  BatteryCharging,
  Disc,
  Fuel,
  Key,
  Shield,
  Star,
  ArrowRight,
  Car,
  MapPin,
} from "lucide-react";

export const metadata = constructMetadata({
  title: "NextTow — 24/7 Towing Service & Emergency Roadside Assistance",
  description:
    "Fast, reliable towing and roadside assistance with upfront pricing and real-time driver tracking. Average 20 minute arrival.",
  canonicalUrlRelative: "",
});

export default function HomePage() {
  const webSiteSchema = generateWebSiteSchema();
  const localBusinessSchema = generateLocalBusinessSchema();
  const organizationSchema = generateOrganizationSchema();

  const services = [
    {
      id: "flatbed-towing",
      title: "Flatbed Towing",
      desc: "Safe transport for all vehicle types including luxury, AWD, and lowered cars.",
      icon: Truck,
      href: "/services/flatbed-towing",
    },
    {
      id: "jumpstart",
      title: "Jump Start",
      desc: "Fast battery boost to get you back on the road in minutes.",
      icon: BatteryCharging,
      href: "/services/battery-jumpstart",
    },
    {
      id: "flat-tire",
      title: "Tire Change",
      desc: "Roadside tire swap with your spare — quick and safe.",
      icon: Disc,
      href: "/services/flat-tire-service",
    },
    {
      id: "fuel-delivery",
      title: "Fuel Delivery",
      desc: "Emergency fuel delivered to your exact location, any time.",
      icon: Fuel,
      href: "/services/fuel-delivery",
    },
    {
      id: "lockout",
      title: "Lockout Service",
      desc: "Professional unlock for cars, trucks, and commercial vehicles.",
      icon: Key,
      href: "/services/lockout-assistance",
    },
    {
      id: "accident-recovery",
      title: "Vehicle Recovery",
      desc: "Off-road, ditch, and accident recovery by certified operators.",
      icon: Shield,
      href: "/services/accident-recovery",
    },
  ];

  const whyChoosePoints = [
    {
      title: "Upfront Transparent Pricing",
      desc: "Know your exact cost before we arrive. No surprise fees.",
    },
    {
      title: "Licensed & Insured Operators",
      desc: "Every driver is background-checked, certified, and fully insured.",
    },
    {
      title: "Real-Time GPS Tracking",
      desc: "Watch your driver approach on a live map — just like a rideshare.",
    },
    {
      title: "Damage-Free Guarantee",
      desc: "Our flatbeds and rigging protect your vehicle during every transport.",
    },
    {
      title: "Nationwide Coverage Network",
      desc: "Thousands of certified partners across all major metropolitan regions.",
    },
  ];

  const testimonials = [
    {
      name: "Karan Patel",
      location: "Ahmedabad, GJ",
      review:
        "Driver arrived in 18 minutes near SG Highway at 1:30 AM. Super professional and loaded my SUV onto the flatbed without a single scratch.",
      rating: 5,
    },
    {
      name: "Hetvi Desai",
      location: "Surat, GJ",
      review:
        "Used the estimate tool before booking near Vesu — the final bill matched to the rupee. No hidden charges. Best towing experience I've had.",
      rating: 5,
    },
    {
      name: "Mihir Shah",
      location: "Vadodara, GJ",
      review:
        "My car battery died in an underground mall parking near Alkapuri. Technician reached in 20 minutes, jump-started it safely, and checked the alternator too.",
      rating: 5,
    },
    {
      name: "Nidhi Jadeja",
      location: "Rajkot, GJ",
      review:
        "Clear upfront pricing in ₹, real-time driver tracking, and polite support on the Rajkot-Ahmedabad Highway. Truly feels like Uber for roadside help.",
      rating: 5,
    },
  ];

  return (
    <>
      {/* Structured SEO Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* 1. HERO SECTION - Desktop 2-column & Compact Mobile Hero */}
      <section className="relative overflow-visible z-20 bg-[linear-gradient(180deg,#003EF9_0%,#0031c7_15%,#081d52_55%,#071330_100%)] text-white pt-20 pb-16 sm:pt-28 sm:pb-20 lg:pt-40 lg:pb-28 lg:min-h-[760px] xl:min-h-[820px] lg:flex lg:items-center border-b border-white/10">
        {/* Subtle background radial glow (GPU-friendly, no CSS blur filter) */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden opacity-40"
          style={{
            background:
              "radial-gradient(circle at 0% 0%, rgba(0,62,249,0.55) 0%, transparent 45%), radial-gradient(circle at 100% 60%, rgba(0,62,249,0.35) 0%, transparent 45%)",
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center">
            {/* Left Column: Hero Text & CTAs */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left">
              {/* Status Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/20 text-[11px] sm:text-xs font-semibold">
                <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5">
                  <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-emerald-400" />
                </span>
                <span className="text-slate-100">
                  Available 24/7 — <strong className="text-white">Avg. 20 Min Arrival</strong>
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl font-black tracking-tight leading-[1.12]">
                <span className="text-white block">Vehicle Stopped? Don't Panic.</span>
                <span className="text-[#a5c4ff] block">We&apos;re On Our Way.</span>
              </h1>

              {/* Subheadline */}
              <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Safe towing and roadside help in minutes - check your price upfront and track your truck live.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1 sm:pt-2">
                <a
                  href={`tel:${siteConfig.emergencyPhoneRaw}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-2xl bg-primary hover:bg-secondary text-white font-bold py-3.5 px-6 sm:py-4 sm:px-8 text-sm sm:text-base shadow-lg shadow-primary/30 transition-all active:scale-95"
                >
                  <Phone className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  <span>CALL NOW — {siteConfig.emergencyPhone}</span>
                </a>

                <a
                  href="#estimate-calculator"
                  className="w-full sm:w-auto inline-flex items-center justify-center rounded-2xl bg-white/15 hover:bg-white/20 text-white border border-white/30 font-bold py-3.5 px-6 sm:py-4 sm:px-8 text-sm sm:text-base transition-all active:scale-95"
                >
                  GET A TOWING ESTIMATE
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="pt-5 sm:pt-6 border-t border-white/15 grid grid-cols-3 gap-2 text-center lg:text-left">
                <div>
                  <p className="text-lg sm:text-2xl lg:text-3xl font-black text-white">40K+</p>
                  <p className="text-[10px] sm:text-xs text-white/85 uppercase tracking-wide mt-0.5">Tows Done</p>
                </div>
                <div>
                  <p className="text-lg sm:text-2xl lg:text-3xl font-black text-emerald-400 flex items-center justify-center lg:justify-start gap-1">
                    4.9<span className="text-amber-400 text-xs sm:text-sm">★</span>
                  </p>
                  <p className="text-[10px] sm:text-xs text-white/85 uppercase tracking-wide mt-0.5">Rating</p>
                </div>
                <div>
                  <p className="text-lg sm:text-2xl lg:text-3xl font-black text-white">24/7</p>
                  <p className="text-[10px] sm:text-xs text-white/85 uppercase tracking-wide mt-0.5">Available</p>
                </div>
              </div>
            </div>

            {/* Right Column: Instant Towing Estimate Calculator Card */}
            <div className="lg:col-span-5 w-full max-w-lg mx-auto scroll-mt-24 sm:scroll-mt-28" id="estimate-calculator">
              <EstimateWidget />
            </div>
          </div>
        </div>
      </section>

      {/* 2. KEY METRICS STRIP */}
      <section className="relative z-10 bg-[#f4f7fe] py-8 sm:py-10 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
            <div className="bg-white lg:bg-transparent rounded-2xl lg:rounded-none p-3.5 sm:p-5 lg:p-0 border border-slate-200/80 lg:border-0 lg:border-r lg:border-slate-200/80 lg:pr-6 text-center lg:text-left shadow-xs lg:shadow-none min-w-0">
              <p className="text-xl sm:text-3xl lg:text-4xl font-black text-slate-900 truncate">20 Min</p>
              <p className="text-[10px] sm:text-xs text-slate-600 font-medium mt-1 leading-snug">Average Arrival Time</p>
            </div>
            <div className="bg-white lg:bg-transparent rounded-2xl lg:rounded-none p-3.5 sm:p-5 lg:p-0 border border-slate-200/80 lg:border-0 lg:border-r lg:border-slate-200/80 lg:pr-6 text-center lg:text-left shadow-xs lg:shadow-none min-w-0">
              <p className="text-xl sm:text-3xl lg:text-4xl font-black text-slate-900 truncate">40,000+</p>
              <p className="text-[10px] sm:text-xs text-slate-600 font-medium mt-1 leading-snug">Vehicles Towed</p>
            </div>
            <div className="bg-white lg:bg-transparent rounded-2xl lg:rounded-none p-3.5 sm:p-5 lg:p-0 border border-slate-200/80 lg:border-0 lg:border-r lg:border-slate-200/80 lg:pr-6 text-center lg:text-left shadow-xs lg:shadow-none min-w-0">
              <p className="text-xl sm:text-3xl lg:text-4xl font-black text-slate-900 truncate">4.9 / 5</p>
              <p className="text-[10px] sm:text-xs text-slate-600 font-medium mt-1 leading-snug">Customer Rating</p>
            </div>
            <div className="bg-white lg:bg-transparent rounded-2xl lg:rounded-none p-3.5 sm:p-5 lg:p-0 border border-slate-200/80 lg:border-0 text-center lg:text-left shadow-xs lg:shadow-none min-w-0">
              <p className="text-xl sm:text-3xl lg:text-4xl font-black text-emerald-700 truncate">98.6%</p>
              <p className="text-[10px] sm:text-xs text-slate-600 font-medium mt-1 leading-snug">On-Time Arrival</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE DO (Services We Offer) */}
      <section className="py-10 sm:py-16 lg:py-20 bg-white" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-16 space-y-2 sm:space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              WHAT WE DO
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Services We Offer
            </h2>
            <p className="text-xs sm:text-sm sm:text-base text-slate-600">
              From flatbed towing to emergency lockout — one call covers everything.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {services.map((srv) => {
              const Icon = srv.icon;
              return (
                <div
                  key={srv.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-xs hover:shadow-xl hover:border-primary/40 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-3 sm:space-y-4">
                    <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">
                      {srv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {srv.desc}
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-100">
                    <Link
                      href={srv.href}
                      className="text-xs sm:text-sm font-bold text-primary hover:text-secondary inline-flex items-center gap-1.5 transition-colors min-h-[36px]"
                    >
                      <span>Explore {srv.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SIMPLE PROCESS (HELP IN 3 STEPS) */}
      <section className="py-10 sm:py-16 lg:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-16 space-y-2 sm:space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              SIMPLE PROCESS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Help in 3 Steps
            </h2>
            <p className="text-xs sm:text-sm sm:text-base text-slate-600">
              Fast, transparent roadside assistance dispatched straight to your vehicle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {/* Step 1 */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-3 sm:space-y-4 text-center">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 text-primary font-black text-base sm:text-lg flex items-center justify-center mx-auto shadow-xs">
                01
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">Get Instant Estimate</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Enter your pickup and drop-off to receive an accurate, upfront price in seconds.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-3 sm:space-y-4 text-center">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary text-white font-black text-base sm:text-lg flex items-center justify-center mx-auto shadow-md shadow-primary/30">
                02
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">Driver Dispatched</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                A certified, background-checked driver is assigned and on the way — avg. 20 minutes.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-8 shadow-xs space-y-3 sm:space-y-4 text-center">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-emerald-50 text-emerald-700 font-black text-base sm:text-lg flex items-center justify-center mx-auto shadow-xs">
                03
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">Repaired or Towed</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Real-time GPS tracking until your vehicle is safely delivered. Pay after service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY NEXTTOW (PREMIUM STANDARD) */}
      <section className="py-10 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Points */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-6">
              <span className="inline-block px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
                WHY NEXTTOW
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                The Premium Standard in Roadside Assistance
              </h2>
              <p className="text-xs sm:text-sm sm:text-base text-slate-600">
                We set the benchmark for modern emergency logistics with technology, vetted drivers, and total transparency.
              </p>

              <div className="space-y-3 sm:space-y-4 pt-1">
                {whyChoosePoints.map((pt, i) => (
                  <div key={i} className="flex items-start gap-3 sm:gap-3.5">
                    <div className="p-1 rounded-full bg-primary/10 text-primary shrink-0 mt-0.5">
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">{pt.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{pt.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Container with Floating Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-br from-[#0b193c] to-[#071330] p-6 sm:p-8 text-white min-h-[300px] sm:min-h-[400px] flex flex-col justify-between shadow-2xl border border-white/10">
                <div className="space-y-3 sm:space-y-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-primary flex items-center justify-center text-white shadow-lg shadow-primary/30">
                    <Truck className="h-6 w-6 sm:h-8 sm:w-8" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    NextTow Certified Fleet
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Heavy-duty hydraulic flatbeds, soft wheel-strapping systems, and GPS telemetry active 24/7.
                  </p>
                </div>

                {/* Floating Glass ETA Card */}
                <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/15 border border-white/20 flex items-center gap-3.5 mt-4">
                  <div className="p-2.5 sm:p-3 rounded-xl bg-primary text-white shrink-0">
                    <Clock className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div>
                    <span className="text-[10px] sm:text-xs uppercase font-bold text-slate-300 tracking-wider">
                      Avg. Arrival
                    </span>
                    <p className="text-lg sm:text-xl font-black text-white">20 Minutes</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. REAL REVIEWS (TRUSTED BY THOUSANDS) */}
      <section className="py-10 sm:py-16 lg:py-20 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-16 space-y-2 sm:space-y-3">
            <span className="inline-block px-3.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider">
              REAL REVIEWS
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight">
              Trusted by Thousands
            </h2>
            <div className="flex items-center justify-center gap-1.5 pt-1">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs sm:text-sm font-bold text-slate-800 ml-1">4.9</span>
              <span className="text-xs sm:text-sm text-slate-600">from 8,200+ reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 italic leading-relaxed">
                    &ldquo;{t.review}&rdquo;
                  </p>
                </div>
                <div className="pt-3 sm:pt-4 border-t border-slate-100 mt-4">
                  <p className="text-sm font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-slate-600">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. COVERAGE MAP CALLOUT */}
      <section className="py-10 sm:py-16 bg-white border-t border-slate-200" id="coverage">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#f4f7fe] border border-slate-200">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider">
                <MapPin className="h-4 w-4" />
                <span>Extensive Coverage Area</span>
              </div>
              <h2 className="text-lg sm:text-2xl font-black text-slate-900">
                Operating Across All Major Metropolitan Corridors
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                Stationed at key highway junctions and city intersections for rapid arrival.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <Link
                href="/towing-cost"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 font-bold px-6 py-3.5 text-sm transition-all active:scale-95"
              >
                <span>View Towing Cost</span>
              </Link>
              <Link
                href="/locations"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold px-6 py-3.5 text-sm transition-all active:scale-95"
              >
                <span>Explore Coverage Zones</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {METRO_LOCATIONS.map((hub) => (
              <Link
                key={hub.slug}
                href={`/locations/${hub.slug}`}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-primary/40 p-3.5 transition-all"
              >
                <span className="text-sm font-bold text-slate-900 block truncate">
                  Towing in {hub.city}
                </span>
                <span className="text-xs text-slate-600">
                  ~{hub.responseTimeMinutes} min ETA • {hub.fleetCount}+ units
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. EMERGENCY CALLOUT BANNER (PRIMARY BLUE) */}
      <section className="py-10 sm:py-16 bg-primary text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 mx-auto flex items-center justify-center text-white">
            <Car className="h-6 w-6 sm:h-8 sm:w-8" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
            Stuck on the Road? Help is One Call Away.
          </h2>
          <p className="text-white/90 text-xs sm:text-sm sm:text-base max-w-xl mx-auto">
            Available 24 hours a day, 7 days a week. A certified driver is always ready.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-1 sm:pt-2">
            <a
              href={`tel:${siteConfig.emergencyPhoneRaw}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-slate-100 text-primary font-black px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base shadow-xl transition-all active:scale-95"
            >
              <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
              <span>CALL NOW — {siteConfig.emergencyPhone}</span>
            </a>

            <a
              href="#estimate-calculator"
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-primary hover:bg-secondary text-white border-2 border-white/40 font-bold px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base transition-colors active:scale-95"
            >
              Get Approx Estimate →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
