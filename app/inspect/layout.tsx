import type { Metadata } from "next";
import React from "react";
import "@/styles/swal.css";

export const metadata: Metadata = {
  title: "Vehicle Inspection",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function InspectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
