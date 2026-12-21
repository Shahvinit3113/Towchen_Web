import { ServiceItem } from "@/types";

export const ALL_SERVICES: ServiceItem[] = [
  {
    id: "flatbed-towing",
    title: "Flatbed Towing Service",
    slug: "flatbed-towing",
    category: "towing",
    shortDesc:
      "Zero-ground contact hydraulic flatbed car towing for luxury sedans, SUVs, AWDs, and low-clearance vehicles.",
    fullDesc:
      "Our premier 24-hour flatbed towing service utilizes heavy-duty hydraulic tilting platforms. Your car is safely loaded onto the bed without axle stress or tire wear, making it the safest car towing method for all-wheel-drive, low-clearance luxury vehicles, sports cars, and breakdown recovery.",
    iconName: "Truck",
    features: [
      "Zero ground contact car transport",
      "Ideal for AWD, 4x4, & luxury sedans",
      "Hydraulic tilt bed & soft nylon straps",
      "Fully insured transit up to ₹50 Lakhs",
      "Live GPS tracking for customer",
    ],
  },
  {
    id: "wheel-lift-towing",
    title: "Wheel-Lift Car Towing",
    slug: "wheel-lift-towing",
    category: "towing",
    shortDesc:
      "Rapid maneuverable car towing for tight underground parking, basements, and congested city lanes.",
    fullDesc:
      "Engineered specifically for low-clearance basements, tight residential streets, and busy highway breakdowns. Our modern pneumatic wheel-lift cradles the vehicle's tires without touching the bumper or chassis, ensuring fast and affordable car towing.",
    iconName: "Car",
    features: [
      "Underground basement clearance capable",
      "Quick 5-minute hookup time",
      "Equipped with dollies for 4WD towing",
      "Heavy-duty boom arm",
      "Ideal for compact cars & sedans",
    ],
  },
  {
    id: "heavy-duty-towing",
    title: "Heavy-Duty Towing & Commercial Recovery",
    slug: "heavy-duty-towing",
    category: "towing",
    shortDesc:
      "12-ton to 25+ ton heavy-duty tow trucks and hydra cranes for commercial vehicles, SUVs, buses, and highway recovery.",
    fullDesc:
      "When heavy SUVs, commercial vans, tempos, trucks, or buses break down or require highway extraction, standard tow trucks aren't enough. NextTow dispatches certified 12-ton and 25+ ton hydra recovery rigs and underlift tow trucks 24/7.",
    iconName: "Truck",
    features: [
      "12-ton & 25+ ton heavy recovery rigs",
      "Commercial vans, trucks & heavy SUVs",
      "Dual-winch highway extraction",
      "24/7 expressway priority dispatch",
      "Live GPS driver tracking",
    ],
  },
  {
    id: "accident-recovery",
    title: "Accident & Ditch Recovery",
    slug: "accident-recovery",
    category: "towing",
    shortDesc:
      "Heavy winch-out, rollover uprighting, and off-road embankment retrieval by certified recovery specialists.",
    fullDesc:
      "When vehicles slide off the road, roll over, or suffer severe collision damage, standard towing is insufficient. NextTow deploys heavy-duty twin-line winches, crane-assisted booms, and certified scene containment specialists 24/7.",
    iconName: "ShieldAlert",
    features: [
      "Heavy hydraulic 10-ton winch gear",
      "Rollover uprighting & stabilizing",
      "Highway collision scene clearance",
      "Police & insurance documentation support",
      "24/7 rapid priority dispatch",
    ],
  },
  {
    id: "ev-towing",
    title: "Electric Vehicle (EV) Towing",
    slug: "ev-towing",
    category: "towing",
    shortDesc:
      "Specialized OEM-compliant EV flatbed recovery preventing regenerative motor damage and battery risks.",
    fullDesc:
      "Electric and hybrid vehicles have unique high-voltage batteries and cannot be pulled on their drive wheels due to permanent magnet motor resistance. We deploy trained technicians with specialized insulated wheel dollies and flatbed rigs compliant with Tata EV, BYD, MG, and Tesla standards.",
    iconName: "Zap",
    features: [
      "OEM EV-compliant towing protocols",
      "Prevents regenerative braking motor burnout",
      "High-voltage safety certified personnel",
      "Thermal inspection cameras on-board",
      "Direct transit to authorized charging/service hubs",
    ],
  },
  {
    id: "battery-jumpstart",
    title: "Rapid Battery Jumpstart",
    slug: "battery-jumpstart",
    category: "roadside",
    shortDesc:
      "Digital voltage diagnostics, multi-volt boost packs, and on-spot battery health analysis in under 20 mins.",
    fullDesc:
      "Dead battery leaving you stranded? Our roadside units carry professional lithium-ion surge-protected jump packs that safeguard sensitive onboard computers and modern ECUs while starting anything from compact cars to diesel commercial vans.",
    iconName: "BatteryCharging",
    features: [
      "12V / 24V surge-protected jump packs",
      "Alternator & charging system health check",
      "Compatible with all start-stop AGM batteries",
      "New replacement batteries available on-site",
      "Average 15-minute response in city hubs",
    ],
  },
  {
    id: "flat-tire-service",
    title: "Flat Tire Replacement & Puncture",
    slug: "flat-tire-service",
    category: "roadside",
    shortDesc:
      "Spare tire swap, pneumatic torque tightening, and high-pressure tubeless puncture patching.",
    fullDesc:
      "Whether you need your spare tire bolted on with calibrated torque wrenches or require on-the-spot tubeless puncture sealing, NextTow roadside technicians get you back on the road in minutes.",
    iconName: "Disc",
    features: [
      "Spare wheel change & torque calibration",
      "High-grade tubeless puncture sealing",
      "Digital air inflation check",
      "Lug nut extraction for stripped bolts",
      "All weather roadside assistance",
    ],
  },
  {
    id: "fuel-delivery",
    title: "Emergency Fuel Delivery",
    slug: "fuel-delivery",
    category: "roadside",
    shortDesc:
      "Up to 5 liters of verified Petrol or High-Speed Diesel delivered directly to your breakdown spot.",
    fullDesc:
      "Ran out of fuel on the highway or in heavy traffic? We deliver clean, certified fuel in government-approved safety canisters directly to your vehicle, followed by diesel line bleeding if air locked.",
    iconName: "Fuel",
    features: [
      "Petrol and Diesel fuel delivery",
      "Delivered in PESO-approved sealed containers",
      "Diesel fuel-line priming assistance",
      "Available across all major highways",
      "Saves you walking along busy expressways",
    ],
  },
  {
    id: "lockout-assistance",
    title: "Vehicle Lockout Assistance",
    slug: "lockout-assistance",
    category: "roadside",
    shortDesc:
      "Non-destructive inflatable wedge and linkage access to retrieve keys locked inside your vehicle.",
    fullDesc:
      "Keys accidentally locked in the trunk or cabin? Our technicians use damage-free pneumatic air wedges and soft-coated precision probes to gently pop the door lock without scratching paint or damaging weather seals.",
    iconName: "Key",
    features: [
      "100% scratch-free non-destructive entry",
      "Air wedge & specialized linkage rods",
      "Works on luxury & frameless door vehicles",
      "Identity verification required for security",
      "Available day or night",
    ],
  },
];
