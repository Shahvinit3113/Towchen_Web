"use client";

import React, { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getClientSession, clearClientSession, setClientSession } from "@/lib/auth/session";
import { useDealerMeQuery } from "@/lib/hooks/use-dealer-queries";
import { DealerSidebar } from "@/components/layout/dealer-sidebar";
import { DealerHeader } from "@/components/layout/dealer-header";
import { X } from "lucide-react";

export function DealerShell({ children }: { children: React.ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [authVerified, setAuthVerified] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === "/dealer/login";

  useEffect(() => {
    if (isLoginPage) return;

    const session = getClientSession();
    if (!session || session.role !== "dealer") {
      setAuthVerified(false);
      router.replace("/dealer/login");
    } else {
      setAuthVerified(true);
    }
  }, [isLoginPage, router]);

  const meQuery = useDealerMeQuery(authVerified && !isLoginPage);

  useEffect(() => {
    if (meQuery.data) {
      const session = getClientSession();
      if (session?.token) {
        setClientSession({
          ...session,
          id: String(meQuery.data.id || session.id),
          dealerId: meQuery.data.formated_id || session.dealerId,
          name: meQuery.data.name || session.name,
          businessName: meQuery.data.businessName || meQuery.data.name || session.businessName,
          email: meQuery.data.email || session.email,
          phone: meQuery.data.number || meQuery.data.phone || session.phone,
        });
      }
    }
  }, [meQuery.data]);

  useEffect(() => {
    const status = (meQuery.error as { status?: number } | null)?.status;
    if (status === 401) {
      clearClientSession();
      setAuthVerified(false);
      router.replace("/dealer/login");
    }
  }, [meQuery.error, router]);

  if (isLoginPage) {
    return <div className="min-h-screen bg-slate-100">{children}</div>;
  }

  if (!authVerified) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
          <span className="text-xs font-semibold text-slate-500">Authenticating...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <div className="hidden lg:block h-full">
        <DealerSidebar />
      </div>

      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative z-10 w-72 h-full bg-slate-900 shadow-2xl flex flex-col">
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={() => setMobileSidebarOpen(false)}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <DealerSidebar onItemClick={() => setMobileSidebarOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <DealerHeader onOpenMobileSidebar={() => setMobileSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}
