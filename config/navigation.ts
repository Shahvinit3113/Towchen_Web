export interface NavItem {
  title: string;
  href: string;
  badge?: string;
  icon?: string;
}

export const publicNavLinks: NavItem[] = [
  { title: "Towing", href: "/towing" },
  { title: "Roadside Assistance", href: "/roadside-assistance" },
  { title: "Services", href: "/services" },
  { title: "Locations", href: "/locations" },
  { title: "About", href: "/about" },
  { title: "FAQ", href: "/faq" },
  { title: "Contact", href: "/contact" },
];

export const dealerNavLinks: NavItem[] = [
  { title: "Dashboard", href: "/dealer/dashboard", icon: "LayoutDashboard" },
  { title: "RSA Plans", href: "/dealer/packages", icon: "ShieldCheck" },
  { title: "Package Form", href: "/dealer/package-form", icon: "FileText" },
  { title: "Package History", href: "/dealer/package-history", icon: "History" },
  { title: "Wallet & Payouts", href: "/dealer/wallet", icon: "Wallet" },
  { title: "Profile", href: "/dealer/profile", icon: "User" },
];

