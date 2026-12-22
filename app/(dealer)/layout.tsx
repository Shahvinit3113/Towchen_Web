import type { Metadata } from "next";
import React from "react";
import "@/styles/swal.css";
import { DealerShell } from "@/components/layout/dealer-shell";
import { ReactQueryProvider } from "@/components/providers/query-provider";

export const metadata: Metadata = {
  title: "Dealer Partner Portal",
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

export default function DealerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ReactQueryProvider>
      <DealerShell>{children}</DealerShell>
    </ReactQueryProvider>
  );
}
