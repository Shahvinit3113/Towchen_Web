import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Direct Package Payment | Towchen",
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

export default function PayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
