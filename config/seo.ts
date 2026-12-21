import { Metadata } from "next";
import { siteConfig } from "./site";
import { METRO_LOCATIONS } from "@/lib/constants/locations";
import { LocationHub } from "@/types";

interface MetadataProps {
  title?: string;
  description?: string;
  keywords?: string[];
  canonicalUrlRelative?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export function constructMetadata({
  title,
  description = siteConfig.description,
  keywords = [
    "towing service",
    "roadside assistance",
    "24/7 tow truck",
    "flatbed towing",
    "EV towing India",
    "battery jumpstart",
    "emergency vehicle recovery",
    "puncture repair",
    "car breakdown assistance",
  ],
  canonicalUrlRelative = "/",
  ogImage = siteConfig.ogImage,
  noIndex = false,
}: MetadataProps = {}): Metadata {
  const defaultTitle = `${siteConfig.name} | 24/7 Towing & Roadside Assistance`;
  const resolvedTitle = title
    ? title.includes(siteConfig.name)
      ? title
      : `${title} | ${siteConfig.name}`
    : defaultTitle;

  const nextTitle: Metadata["title"] = title
    ? title.includes(siteConfig.name)
      ? { absolute: title }
      : title
    : {
        default: defaultTitle,
        template: `%s | ${siteConfig.name}`,
      };

  const normalizedPath =
    canonicalUrlRelative === "/" ? "" : canonicalUrlRelative;
  const canonicalUrl = `${siteConfig.url}${normalizedPath}`;

  return {
    title: nextTitle,
    description,
    applicationName: siteConfig.name,
    keywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrlRelative || "/",
    },
    icons: {
      icon: [
        { url: "/favicon.ico" },
        { url: "/favicon.ico", sizes: "32x32" },
      ],
      shortcut: "/favicon.ico",
      apple: "/favicon.ico",
    },
    openGraph: {
      title: resolvedTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: resolvedTitle,
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [ogImage],
      creator: "@nexttow",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    name: siteConfig.name,
    alternateName: ["NextTow", "NextTow Roadside Assistance", "nextow.in"],
    url: siteConfig.url,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
  };
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/NEXPOW1.png`,
    sameAs: [siteConfig.links.twitter, siteConfig.links.linkedin],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.emergencyPhoneRaw,
        contactType: "emergency",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Gujarati"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "00:00",
          closes: "23:59",
        },
      },
    ],
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EmergencyService",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    description: siteConfig.description,
    image: siteConfig.ogImage,
    url: siteConfig.url,
    telephone: siteConfig.emergencyPhoneRaw,
    email: siteConfig.supportEmail,
    priceRange: "₹₹",
    parentOrganization: {
      "@id": `${siteConfig.url}/#organization`,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.headquarters.address,
      addressLocality: siteConfig.headquarters.city,
      addressRegion: siteConfig.headquarters.state,
      postalCode: siteConfig.headquarters.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 28.4986,
      longitude: 77.0878,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    areaServed: METRO_LOCATIONS.map((loc) => ({
      "@type": "City",
      name: loc.city,
    })),
  };
}

export function generateCityServiceSchema(hub: LocationHub) {
  return {
    "@context": "https://schema.org",
    "@type": "EmergencyService",
    "@id": `${siteConfig.url}/locations/${hub.slug}#localbusiness`,
    name: `${siteConfig.name} ${hub.city}`,
    description: `24/7 car towing, flatbed tow truck service, and roadside assistance in ${hub.city} (${hub.state}). Average ${hub.responseTimeMinutes}-minute arrival with ${hub.fleetCount}+ stationed vehicles.`,
    url: `${siteConfig.url}/locations/${hub.slug}`,
    telephone: siteConfig.emergencyPhoneRaw,
    priceRange: "₹₹",
    parentOrganization: {
      "@id": `${siteConfig.url}/#organization`,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: hub.city,
      addressRegion: hub.state,
      addressCountry: "IN",
    },
    ...(hub.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: hub.geo.latitude,
            longitude: hub.geo.longitude,
          },
        }
      : {}),
    areaServed: [
      {
        "@type": "City",
        name: hub.city,
      },
      ...hub.coverageAreas.map((area) => ({
        "@type": "Place",
        name: area,
      })),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Towing & Roadside Services in ${hub.city}`,
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Flatbed Towing Service" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wheel-Lift Car Towing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Heavy-Duty Towing & Recovery" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "24/7 Roadside Assistance" } },
      ],
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
  };
}

export function generateFaqSchema(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateServiceSchema(service: {
  title: string;
  fullDesc: string;
  basePrice?: number | null;
  slug?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.fullDesc,
    url: service.slug
      ? `${siteConfig.url}/services/${service.slug}`
      : `${siteConfig.url}/services`,
    provider: {
      "@id": `${siteConfig.url}/#organization`,
      "@type": "EmergencyService",
      name: siteConfig.name,
      telephone: siteConfig.emergencyPhoneRaw,
    },
    areaServed: METRO_LOCATIONS.map((loc) => ({
      "@type": "City",
      name: loc.city,
    })),
    ...(typeof service.basePrice === "number" && service.basePrice > 0
      ? {
          offers: {
            "@type": "Offer",
            price: service.basePrice,
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
          },
        }
      : {}),
  };
}

export function generateBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${siteConfig.url}${item.url}`,
    })),
  };
}
