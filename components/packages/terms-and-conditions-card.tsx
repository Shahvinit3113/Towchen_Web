"use client";

import React from "react";
import { FileText, Phone, Mail, Globe, MapPin } from "lucide-react";

interface TermsSection {
  title: string;
  paragraphs?: string[];
  bullets?: { label?: string; text: string }[];
  subsections?: {
    title: string;
    bullets: { label?: string; text: string }[];
  }[];
}

const TERMS_SECTIONS: TermsSection[] = [
  {
    title: "1. Definitions",
    bullets: [
      {
        label: '"Company" / "We" / "Us" / "Our"',
        text: "Refers to Nextow Mobility Solutions and its parent operating entity, Vinway Assist Private Limited.",
      },
      {
        label: '"Member" / "Customer" / "You"',
        text: "The registered owner or authorized driver of the covered vehicle whose details are printed on the Certificate of Membership.",
      },
      {
        label: '"Covered Vehicle"',
        text: "The specific private motor vehicle registered under individual ownership whose registration number (RC) and chassis/VIN number are listed in the policy schedule.",
      },
      {
        label: '"Workshop Partner"',
        text: "The authorized dealership service center (e.g., Concept Hyundai) where the membership was purchased or designated as the default return-to-workshop facility.",
      },
      {
        label: '"Subscription Period"',
        text: "365 calendar days commencing from the policy effective date and time stated on the Certificate of Membership.",
      },
    ],
  },
  {
    title: "2. Vehicle Eligibility & Age Criteria",
    bullets: [
      {
        label: "Private Passenger Vehicles Only",
        text: "This membership is valid exclusively for private, four-wheeled passenger cars bearing white registration number plates.",
      },
      {
        label: "Commercial Vehicle Exclusion",
        text: "Commercial taxi fleets (Ola, Uber, Rapido), self-drive rental cars, driving school cars, goods carriers, and yellow-plate vehicles are strictly ineligible. If a policy is issued for an ineligible vehicle, the membership will be terminated immediately with full forfeiture of the subscription fee.",
      },
      {
        label: "Vehicle Age Limit",
        text: "The program covers vehicles aged up to 8 years from the initial date of registration. Vehicles older than 8 years are not eligible.",
      },
    ],
  },
  {
    title: "3. Cooling-Off Period & Pre-Existing Defect Policy",
    bullets: [
      {
        label: "72-Hour Activation Window",
        text: "All service entitlements become active 72 hours (3 calendar days) after the date and exact timestamp of policy purchase. Incidents occurring prior to or within this 72-hour window are not covered.",
      },
      {
        label: "Odometer Delta Rule (Early Mechanical Claims)",
        text: "For any mechanical breakdown or towing claim initiated within the first 15 days of membership activation, the vehicle must reflect a minimum odometer advancement of 25 kilometers from the odometer reading recorded at issuance. If the odometer reading has not increased by at least 25 km, or if the odometer is tampered with or disconnected, the immobilization shall be classified as a pre-existing mechanical failure. In such instances, free towing will not apply, and recovery will be offered at standard commercial tariffs.",
      },
      {
        label: "Garage Origin Exclusion",
        text: "Roadside assistance is intended solely for sudden breakdowns on public roads. Services will not be provided for vehicles immobilized inside, parked at, or originating from a garage, workshop, body shop, or vehicle yard.",
      },
    ],
  },
  {
    title: "4. Schedule of Covered Benefits (Gold Annual Pass)",
    paragraphs: [
      "Subject to an overall cap of three (3) eligible service dispatches per 365-day membership year:",
    ],
    bullets: [
      {
        label: "Breakdown Towing",
        text: "Complimentary flatbed or underlift towing up to a maximum distance of 50 kilometers per incident. Distance is measured along the shortest motorable route from the breakdown scene directly to the designated Workshop Partner facility. Excess Mileage: Any towing distance exceeding 50 km will be charged at a fixed rate of ₹45 per kilometer, payable directly by the customer prior to towing.",
      },
      {
        label: "Battery Jump-Start",
        text: "Free technician labor to inspect terminals and jump-start a discharged battery using booster cables or battery packs. Cost of replacement batteries is not included.",
      },
      {
        label: "Flat Tyre Assistance",
        text: "Free on-site labor to replace a flat tyre with the vehicle's functional spare wheel (stepney). If the spare wheel is flat, missing, or unusable, the vehicle can be towed under the standard towing entitlement.",
      },
      {
        label: "Emergency Fuel Delivery",
        text: "Free delivery service of up to 5 litres of petrol or diesel in the event of an empty tank. The actual cost of fuel must be paid by the customer at prevailing local pump rates.",
      },
      {
        label: "Key Lockout / Retrieval",
        text: "Complimentary labor for certified technician assistance if keys are inadvertently locked inside the vehicle. Specialized key-cutting or transponder reprogramming is excluded.",
      },
    ],
    subsections: [
      {
        title: "4.1 Special Provisions & Restrictions for Electric Vehicles (EVs)",
        bullets: [
          {
            label: "Out of Charge (OOC) Routing",
            text: "An EV battery depletion event is classified as an energy replenishment event, not a mechanical failure. Therefore, towing for an uncharged EV is routed exclusively to the nearest compatible public charging station, subject to a maximum distance cap of 20 kilometers from the breakdown point. Towing to private residences, hotels, or distant service centers will be billed at standard commercial rates.",
          },
          {
            label: "Mandatory State of Charge (SoC) Proof",
            text: 'Prior to flatbed allocation, the customer must submit a digital photograph or video of the vehicle instrument cluster confirming a traction battery level of 5% or less, or an active "Turtle Mode / Battery Depleted" cluster warning.',
          },
          {
            label: "False Claim / Dry-Run Penalty",
            text: "If an attending technician or flatbed driver inspects the vehicle and discovers that the traction battery retains drivable charge (exceeding 10% SoC), the towing service will be denied. The incident will be logged as fraudulent convenience usage, a non-negotiable Dry-Run Penalty of ₹1,000 will be levied, and policy entitlements will remain frozen until cleared.",
          },
          {
            label: "12V Auxiliary Battery Exception",
            text: "If the 12V low-voltage auxiliary battery is depleted while the main high-voltage pack has charge, assistance is strictly limited to an on-site 12V jump-start. Flatbed towing will not be provided for a drained 12V battery if the high-voltage pack is functional.",
          },
        ],
      },
    ],
  },
  {
    title: "5. Non-Covered Minor Inconveniences",
    paragraphs: [
      "Roadside assistance is provided strictly for immobilizing mechanical, electrical, or accidental breakdowns. The program does not cover non-immobilizing complaints, including:",
    ],
    bullets: [
      {
        text: "Non-functioning air conditioning, heater, audio, or infotainment systems.",
      },
      {
        text: "Defective power windows, sunroofs, or boot-lid mechanisms when weather conditions permit safe driving.",
      },
      {
        text: "Faulty fuel gauges, speedometers, or odometers.",
      },
      {
        text: "Illumination of dashboard warning lights (e.g., ABS, Airbag, Check Engine, TPMS) if the vehicle remains drivable to the nearest workshop.",
      },
      {
        text: "Depleted windshield wiper fluid or worn wiper blades during clear weather.",
      },
      {
        text: "Vehicle pickup or drop-off for routine periodic maintenance or cosmetic detailing.",
      },
    ],
  },
  {
    title: "6. Emergency SOS Protocol & Call Center Requirements",
    bullets: [
      {
        label: "Mandatory Control Room Logging",
        text: "To claim benefits, the customer must contact the Nextow 24x7 Control Room via the official Toll-Free Number (1800-XXX-XXXX) or the authorized WhatsApp dispatch system before initiating any assistance.",
      },
      {
        label: "Unauthorized Self-Arrangements",
        text: "The company will not reimburse expenses incurred for towing or repairs arranged independently without prior written authorization and a logged ticket number from Nextow.",
      },
      {
        label: "Customer Presence & Attendance",
        text: "The customer or their designated adult representative must remain present with the vehicle. If our dispatched team arrives and finds the vehicle unattended, or if the customer fails to answer after three (3) phone calls within 30 minutes, the case will be closed and counted as a utilized service call.",
      },
      {
        label: "Digital OTP Verification",
        text: "Service delivery is confirmed via a secure One-Time Password (OTP) sent to the registered mobile number. Providing the OTP to the attending technician constitutes formal acceptance of completed service.",
      },
    ],
  },
  {
    title: "7. Special Recovery, Winching & Extreme Conditions",
    bullets: [
      {
        label: "Off-Road / Non-Paved Extraction",
        text: "Standard coverage applies only to vehicles on paved, motorable roads. If a vehicle skids into a ravine, culvert, agricultural field, or water body, specialized extraction equipment (such as heavy hydraulic cranes or winches) will be billed at actual vendor rates to the customer.",
      },
      {
        label: "Monsoon & Flood Safety",
        text: "During heavy waterlogging, flash floods, natural calamities, or civil unrest, dispatches will be prioritized based on human safety and prevailing police advisories. Submerged vehicle salvage from flooded roads or basements is excluded from standard roadside recovery.",
      },
    ],
  },
  {
    title: "8. Interstate Border Regulations & Accident Protocols",
    bullets: [
      {
        label: "Interstate Permits & Tolls",
        text: "For inter-state towing, all statutory documentation, state entry permits, toll fees, and border taxes must be cleared and paid directly by the customer.",
      },
      {
        label: "Police Cases / Accidental Impoundment",
        text: "Where an accident involves police investigation, FIR filing, or vehicle impoundment, assistance services can only begin after formal written clearance and physical release of the vehicle by law enforcement.",
      },
      {
        label: "Waiting Charges",
        text: "If our recovery fleet is delayed at a police station or border checkpost due to pending customer paperwork for more than 60 minutes, a detention fee of ₹1,000 per hour will be charged.",
      },
    ],
  },
  {
    title: "9. Workshop Routing Policy",
    paragraphs: [
      "All towing dispatches under this program are defaulted to the designated Workshop Partner (Concept Hyundai) to protect vehicle warranty status, ensure genuine OEM parts fitment, and enable direct cashless insurance survey processing. Delivery to alternate private locations within the 50 km entitlement may be requested, provided the customer signs a written drop-off indemnity.",
    ],
  },
  {
    title: "10. Cancellation & Refund Policy",
    bullets: [
      {
        label: "Free-Look Period",
        text: "The membership can be cancelled within 7 days of purchase for a refund (less a ₹150 administrative processing fee), provided zero service requests or claims have been made.",
      },
      {
        label: "Beyond 7 Days (8 to 30 days)",
        text: "50% refund of base fee (if no claims filed).",
      },
      {
        label: "Beyond 7 Days (31 to 90 days)",
        text: "25% refund of base fee (if no claims filed).",
      },
      {
        label: "Beyond 90 days",
        text: "Non-refundable.",
      },
      {
        label: "Utilized Policies",
        text: "Once any roadside assistance service (including minor fixes or jump-starts) has been provided, the policy becomes non-refundable under all circumstances.",
      },
    ],
  },
  {
    title: "11. Right of Refusal & Policy Termination",
    paragraphs: [
      "The company reserves the right to decline service and immediately void membership without refund if:",
    ],
    bullets: [
      {
        text: "False vehicle identification details (VIN, plate number, or ownership) were submitted at registration.",
      },
      {
        text: "A claim is made for damage or breakdown that occurred prior to policy purchase.",
      },
      {
        text: "The customer displays abusive, threatening, or hazardous behavior toward roadside technicians or contact center personnel.",
      },
    ],
  },
  {
    title: "12. Governing Law & Jurisdiction",
    paragraphs: [
      "These terms and conditions are governed exclusively by the laws of India. Any unresolved dispute arising out of or in connection with this membership shall be subject to the exclusive jurisdiction of the competent civil courts in Ahmedabad, Gujarat, India.",
    ],
  },
];

export function TermsAndConditionsCard() {
  return (
    <div className="rounded-2xl sm:rounded-3xl border border-slate-200 bg-white shadow-2xs overflow-hidden">
      {/* Header */}
      <div className="p-4 sm:p-5 border-b border-slate-100 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
          </div>
          <div>
            <h2 className="font-bold text-slate-900 text-sm sm:text-base">
              Terms And Policies
            </h2>
            <p className="text-[11px] sm:text-xs text-slate-500">
              NEXTOW MOBILITY SOLUTIONS — Full Membership Terms &amp; Conditions
            </p>
          </div>
        </div>
      </div>

      {/* Sections */}
      <div className="p-4 sm:p-5 space-y-5 text-xs sm:text-[13px] leading-relaxed text-slate-700">
        {TERMS_SECTIONS.map((section) => (
          <section
            key={section.title}
            className="pb-4 border-b border-slate-100 last:border-b-0 last:pb-0 space-y-2"
          >
            <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
              {section.title}
            </h3>

            {section.paragraphs?.map((para, idx) => (
              <p key={idx} className="text-slate-600">
                {para}
              </p>
            ))}

            {section.bullets && (
              <ul className="space-y-1.5 list-disc pl-5 text-slate-600">
                {section.bullets.map((item, idx) => (
                  <li key={idx}>
                    {item.label ? (
                      <>
                        <span className="font-semibold text-slate-800">
                          {item.label}:{" "}
                        </span>
                        {item.text}
                      </>
                    ) : (
                      item.text
                    )}
                  </li>
                ))}
              </ul>
            )}

            {section.subsections?.map((sub) => (
              <div
                key={sub.title}
                className="mt-3 rounded-xl bg-slate-50 border border-slate-200/80 p-3 sm:p-3.5 space-y-2"
              >
                <h4 className="font-bold text-slate-800 text-xs sm:text-[13px]">
                  {sub.title}
                </h4>
                <ul className="space-y-1.5 list-disc pl-5 text-slate-600">
                  {sub.bullets.map((item, idx) => (
                    <li key={idx}>
                      {item.label ? (
                        <>
                          <span className="font-semibold text-slate-800">
                            {item.label}:{" "}
                          </span>
                          {item.text}
                        </>
                      ) : (
                        item.text
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>
        ))}

        {/* Contact & Support Desk */}
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 sm:p-4 space-y-2">
          <h3 className="font-bold text-slate-900 text-xs sm:text-sm">
            Contact &amp; Support Desk
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>
                <strong className="text-slate-800">24x7 Emergency Helpline:</strong>{" "}
                1800-XXX-XXXX
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>
                <strong className="text-slate-800">Dispatch &amp; WhatsApp SOS:</strong>{" "}
                +91 79 XXXX XXXX
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>
                <strong className="text-slate-800">Email Support:</strong>{" "}
                support@nextowmobility.in
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>
                <strong className="text-slate-800">Official Web Portal:</strong>{" "}
                www.nextowmobility.in
              </span>
            </div>
            <div className="flex items-start gap-2 sm:col-span-2">
              <MapPin className="h-3.5 w-3.5 text-primary shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-800">Registered Office:</strong>{" "}
                Vinway Assist Pvt. Ltd., Ahmedabad, Gujarat, India
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
