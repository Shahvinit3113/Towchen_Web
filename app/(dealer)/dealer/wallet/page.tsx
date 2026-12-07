"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { packagesApi } from "@/lib/api/packages";
import { clearClientSession } from "@/lib/auth/session";
import { useDebounce } from "@/lib/hooks/use-debounce";
import { showToast } from "@/lib/swal";
import { formatDate } from "@/lib/utils";
import type {
  DealerPackageOrderItem,
  DealerPayoutHistoryItem,
  DealerPayoutRequestStatus,
  PaginationMeta,
} from "@/types";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import {
  Wallet,
  TrendingUp,
  History,
  Building,
  CheckCircle2,
  Clock,
  Search,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Lock,
  AlertCircle,
  X,
  Car,
  User,
  FileText,
  PackageCheck,
  XCircle,
} from "lucide-react";

type WalletTab = "packages" | "history";
type PayoutQuickPreset = "all" | "eligible" | "Unpaid" | "PayoutPending" | "Paid";
type HistoryStatusFilter = "all" | DealerPayoutRequestStatus;

const PAGE_LIMIT = 10;

function formatAmount(amount: number): string {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(num);
}

function getPayoutStatusMeta(status?: string) {
  switch (status) {
    case "Paid":
      return {
        label: "Paid",
        variant: "success" as const,
        icon: CheckCircle2,
      };
    case "PayoutPending":
      return {
        label: "Payout Pending",
        variant: "warning" as const,
        icon: Lock,
      };
    case "Unpaid":
    default:
      return {
        label: "Unpaid",
        variant: "neutral" as const,
        icon: Clock,
      };
  }
}

function getPackageStatusVariant(status?: string) {
  switch (status) {
    case "Active":
      return "success" as const;
    case "PendingInspection":
      return "warning" as const;
    case "Expired":
    case "Cancelled":
      return "danger" as const;
    default:
      return "neutral" as const;
  }
}

function getHistoryStatusMeta(status?: string) {
  switch (status) {
    case "Paid":
      return {
        label: "Paid",
        variant: "success" as const,
        icon: CheckCircle2,
      };
    case "Rejected":
      return {
        label: "Rejected",
        variant: "danger" as const,
        icon: XCircle,
      };
    case "Pending":
    default:
      return {
        label: "Pending Approval",
        variant: "warning" as const,
        icon: Clock,
      };
  }
}

function getIneligibleReason(item: DealerPackageOrderItem): string {
  if (item.payout_status === "PayoutPending") {
    return "Locked: Payout request is in progress";
  }
  if (item.payout_status === "Paid") {
    return "Already finalized and paid out";
  }
  if (item.status !== "Active") {
    return `Package status is ${item.status} (must be Active)`;
  }
  if (item.payment_status !== "Completed") {
    return `Payment is ${item.payment_status} (must be Completed)`;
  }
  if (!(Number(item.payout_amount) > 0)) {
    return "Payout amount must be greater than ₹0";
  }
  return "Not eligible for payout";
}

export default function WalletPage() {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<WalletTab>("packages");

  // KPI Summary State (derived from full dealer package snapshot)
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [kpiSummary, setKpiSummary] = useState({
    availableBalance: 0,
    availableCount: 0,
    pendingPayouts: 0,
    pendingCount: 0,
    totalWithdrawn: 0,
    paidCount: 0,
    lifetimeEarned: 0,
    totalPackages: 0,
  });

  // Packages Table State
  const [orders, setOrders] = useState<DealerPackageOrderItem[]>([]);
  const [ordersPagination, setOrdersPagination] = useState<PaginationMeta>({
    page: 1,
    limit: PAGE_LIMIT,
    total: 0,
    total_pages: 1,
  });
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 350);

  const [payoutPreset, setPayoutPreset] = useState<PayoutQuickPreset>("all");
  const [statusFilter, setStatusFilter] = useState<string>("");
  const [paymentStatusFilter, setPaymentStatusFilter] = useState<string>("");
  const [ordersPage, setOrdersPage] = useState(1);

  // Selected Packages for Payout (persisted across pages by order ID)
  const [selectedOrdersMap, setSelectedOrdersMap] = useState<
    Record<number, DealerPackageOrderItem>
  >({});

  // Payout History State
  const [payoutHistory, setPayoutHistory] = useState<DealerPayoutHistoryItem[]>([]);
  const [historyPagination, setHistoryPagination] = useState<PaginationMeta>({
    page: 1,
    limit: PAGE_LIMIT,
    total: 0,
    total_pages: 1,
  });
  const [historyLoading, setHistoryLoading] = useState(true);
  const [historyStatus, setHistoryStatus] = useState<HistoryStatusFilter>("all");
  const [historyPage, setHistoryPage] = useState(1);
  const [expandedPayoutIds, setExpandedPayoutIds] = useState<Record<number, boolean>>({});

  // Payout Request Modal State
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false);
  const [remarks, setRemarks] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [refreshNonce, setRefreshNonce] = useState(0);

  const handleAuthError = useCallback(
    (err: unknown) => {
      const status =
        typeof err === "object" && err !== null && "status" in err
          ? (err as { status?: number }).status
          : undefined;
      if (status === 401) {
        clearClientSession();
        router.replace("/dealer/login");
        return true;
      }
      return false;
    },
    [router]
  );

  useEffect(() => {
    let active = true;
    packagesApi
      .getAllDealerPackageOrdersSnapshot()
      .then((allOrders) => {
        if (!active) return;
        let availableBalance = 0;
        let availableCount = 0;
        let pendingPayouts = 0;
        let pendingCount = 0;
        let totalWithdrawn = 0;
        let paidCount = 0;
        let lifetimeEarned = 0;

        for (const item of allOrders) {
          const amt = Number(item.payout_amount) || 0;
          if (item.isPayoutAvailable) {
            availableBalance += amt;
            availableCount += 1;
            lifetimeEarned += amt;
          } else if (item.payout_status === "PayoutPending") {
            pendingPayouts += amt;
            pendingCount += 1;
            lifetimeEarned += amt;
          } else if (item.payout_status === "Paid") {
            totalWithdrawn += amt;
            paidCount += 1;
            lifetimeEarned += amt;
          }
        }

        setKpiSummary({
          availableBalance: Number(availableBalance.toFixed(2)),
          availableCount,
          pendingPayouts: Number(pendingPayouts.toFixed(2)),
          pendingCount,
          totalWithdrawn: Number(totalWithdrawn.toFixed(2)),
          paidCount,
          lifetimeEarned: Number(lifetimeEarned.toFixed(2)),
          totalPackages: allOrders.length,
        });
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (!handleAuthError(err)) {
          console.error("Failed to load wallet summary:", err);
        }
      })
      .finally(() => {
        if (active) setSummaryLoading(false);
      });

    return () => {
      active = false;
    };
  }, [handleAuthError, refreshNonce]);

  useEffect(() => {
    let active = true;
    const queryStatus =
      payoutPreset === "eligible" ? "Active" : statusFilter || undefined;
    const queryPaymentStatus =
      payoutPreset === "eligible" ? "Completed" : paymentStatusFilter || undefined;
    const queryPayoutStatus =
      payoutPreset === "eligible"
        ? "Unpaid"
        : payoutPreset === "all"
          ? undefined
          : payoutPreset;

    packagesApi
      .getDealerPackageOrdersList({
        page: ordersPage,
        limit: PAGE_LIMIT,
        search: debouncedSearch || undefined,
        status: queryStatus,
        payment_status: queryPaymentStatus,
        payout_status: queryPayoutStatus,
      })
      .then((res) => {
        if (!active) return;
        setOrders(res.items);
        setOrdersPagination(res.pagination);

        setSelectedOrdersMap((prev) => {
          const next = { ...prev };
          let changed = false;
          for (const item of res.items) {
            if (next[item.id]) {
              if (!item.isPayoutAvailable) {
                delete next[item.id];
                changed = true;
              } else {
                next[item.id] = item;
              }
            }
          }
          return changed ? next : prev;
        });
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (!handleAuthError(err)) {
          console.error("Failed to load package orders:", err);
          setOrders([]);
        }
      })
      .finally(() => {
        if (active) setOrdersLoading(false);
      });

    return () => {
      active = false;
    };
  }, [
    ordersPage,
    debouncedSearch,
    payoutPreset,
    statusFilter,
    paymentStatusFilter,
    handleAuthError,
    refreshNonce,
  ]);

  useEffect(() => {
    let active = true;
    packagesApi
      .getDealerPayouts({
        page: historyPage,
        limit: PAGE_LIMIT,
        status: historyStatus === "all" ? undefined : historyStatus,
      })
      .then((res) => {
        if (!active) return;
        setPayoutHistory(res.items);
        setHistoryPagination(res.pagination);
      })
      .catch((err: unknown) => {
        if (!active) return;
        if (!handleAuthError(err)) {
          console.error("Failed to load payout history:", err);
          setPayoutHistory([]);
        }
      })
      .finally(() => {
        if (active) setHistoryLoading(false);
      });

    return () => {
      active = false;
    };
  }, [historyPage, historyStatus, handleAuthError, refreshNonce]);

  const handleRefreshAll = () => {
    setSummaryLoading(true);
    setOrdersLoading(true);
    setHistoryLoading(true);
    setRefreshNonce((n) => n + 1);
  };

  // Selection helpers (strictly driven by item.isPayoutAvailable)
  const selectedOrders = useMemo(
    () => Object.values(selectedOrdersMap),
    [selectedOrdersMap]
  );

  const selectedIds = useMemo(
    () => selectedOrders.map((item) => item.id),
    [selectedOrders]
  );

  const selectedTotalAmount = useMemo(
    () =>
      Number(
        selectedOrders
          .reduce((sum, item) => sum + (Number(item.payout_amount) || 0), 0)
          .toFixed(2)
      ),
    [selectedOrders]
  );

  const eligibleOnCurrentPage = useMemo(
    () => orders.filter((item) => Boolean(item.isPayoutAvailable)),
    [orders]
  );

  const allPageEligibleSelected =
    eligibleOnCurrentPage.length > 0 &&
    eligibleOnCurrentPage.every((item) => Boolean(selectedOrdersMap[item.id]));

  const toggleOrderSelection = (item: DealerPackageOrderItem) => {
    if (!item.isPayoutAvailable) return;
    setSelectedOrdersMap((prev) => {
      const next = { ...prev };
      if (next[item.id]) {
        delete next[item.id];
      } else {
        next[item.id] = item;
      }
      return next;
    });
  };

  const toggleSelectAllOnPage = () => {
    if (eligibleOnCurrentPage.length === 0) return;
    setSelectedOrdersMap((prev) => {
      const next = { ...prev };
      if (allPageEligibleSelected) {
        for (const item of eligibleOnCurrentPage) {
          delete next[item.id];
        }
      } else {
        for (const item of eligibleOnCurrentPage) {
          next[item.id] = item;
        }
      }
      return next;
    });
  };

  const handleOpenRequestModal = () => {
    if (selectedIds.length === 0) {
      setActiveTab("packages");
      setPayoutPreset("eligible");
      showToast(
        "info",
        "Select at least one eligible package below to request a payout."
      );
      return;
    }
    setSubmitError(null);
    setIsPayoutModalOpen(true);
  };

  const handleSubmitPayout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIds.length === 0) return;

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await packagesApi.createPayoutRequest({
        package_order_ids: selectedIds,
        remarks: remarks.trim() || undefined,
      });

      showToast(
        "success",
        `Payout request submitted for ${selectedIds.length} package${selectedIds.length > 1 ? "s" : ""}!`
      );
      setSelectedOrdersMap({});
      setRemarks("");
      setIsPayoutModalOpen(false);

      if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("dealer-payout-updated"));
      }

      handleRefreshAll();
    } catch (err: unknown) {
      if (handleAuthError(err)) return;
      const msg =
        (typeof err === "object" &&
        err !== null &&
        "message" in err &&
        typeof (err as { message?: unknown }).message === "string"
          ? (err as { message: string }).message
          : null) || "Failed to submit payout request. Please try again.";
      setSubmitError(msg);
      showToast("error", msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleExpandPayout = (payoutId: number) => {
    setExpandedPayoutIds((prev) => ({ ...prev, [payoutId]: !prev[payoutId] }));
  };

  const handlePresetChange = (preset: PayoutQuickPreset) => {
    setOrdersLoading(true);
    setOrdersPage(1);
    setPayoutPreset(preset);
    if (preset === "eligible") {
      setStatusFilter("");
      setPaymentStatusFilter("");
    }
  };

  return (
    <div className="space-y-5 sm:space-y-7 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 tracking-tight">
            Wallet & Payouts
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5 sm:mt-1">
            Select eligible active packages to submit a payout request and track approval status.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            onClick={handleRefreshAll}
            disabled={ordersLoading || historyLoading || summaryLoading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold shadow-2xs disabled:opacity-50 transition-colors cursor-pointer"
            title="Refresh wallet & payout data"
          >
            <RefreshCw
              className={`h-3.5 w-3.5 text-slate-500 ${
                ordersLoading || summaryLoading ? "animate-spin text-primary" : ""
              }`}
            />
            <span>Refresh</span>
          </button>

          <Button
            onClick={handleOpenRequestModal}
            className="font-bold gap-1.5 text-xs sm:text-sm h-9 px-3.5 rounded-xl"
          >
            <Building className="h-4 w-4" />
            <span>
              {selectedIds.length > 0
                ? `Request Payout (${selectedIds.length} • ${formatAmount(selectedTotalAmount)})`
                : "Request Payout"}
            </span>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
        {/* Available Balance */}
        <Card className="col-span-2 sm:col-span-1 border border-primary/20 bg-gradient-to-br from-white to-primary/5 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl space-y-1.5 sm:space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs uppercase font-bold text-primary tracking-wider">
              Available Balance
            </span>
            <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-primary/15 text-primary shrink-0">
              <Wallet className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-black text-slate-900">
              {summaryLoading ? "—" : formatAmount(kpiSummary.availableBalance)}
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {kpiSummary.availableCount} eligible package
              {kpiSummary.availableCount === 1 ? "" : "s"}
            </p>
          </div>
        </Card>

        {/* Pending Payouts */}
        <Card className="col-span-1 border border-amber-200/70 bg-gradient-to-br from-white to-amber-50/50 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl space-y-1.5 sm:space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs uppercase font-bold text-amber-600 tracking-wider truncate">
              Pending Payouts
            </span>
            <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-amber-100 text-amber-600 shrink-0">
              <Clock className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <div>
            <span className="text-lg sm:text-2xl lg:text-3xl font-black text-slate-900 truncate block">
              {summaryLoading ? "—" : formatAmount(kpiSummary.pendingPayouts)}
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
              {kpiSummary.pendingCount} locked in review
            </p>
          </div>
        </Card>

        {/* Total Withdrawn */}
        <Card className="col-span-1 border border-slate-200/80 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl space-y-1.5 sm:space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs uppercase font-bold text-slate-500 tracking-wider truncate">
              Total Withdrawn
            </span>
            <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-slate-100 text-slate-700 shrink-0">
              <CheckCircle2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <div>
            <span className="text-lg sm:text-2xl lg:text-3xl font-black text-slate-900 truncate block">
              {summaryLoading ? "—" : formatAmount(kpiSummary.totalWithdrawn)}
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
              {kpiSummary.paidCount} paid package
              {kpiSummary.paidCount === 1 ? "" : "s"}
            </p>
          </div>
        </Card>

        {/* Lifetime Earned */}
        <Card className="col-span-2 sm:col-span-1 border border-slate-200/80 p-3.5 sm:p-5 rounded-xl sm:rounded-2xl space-y-1.5 sm:space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs uppercase font-bold text-slate-500 tracking-wider truncate">
              Lifetime Earned
            </span>
            <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-emerald-50 text-emerald-600 shrink-0">
              <TrendingUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <div>
            <span className="text-xl sm:text-2xl lg:text-3xl font-black text-emerald-600 truncate block">
              {summaryLoading ? "—" : formatAmount(kpiSummary.lifetimeEarned)}
            </span>
            <p className="text-[11px] text-slate-500 mt-0.5 truncate">
              Across {kpiSummary.totalPackages} package
              {kpiSummary.totalPackages === 1 ? "" : "s"}
            </p>
          </div>
        </Card>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl w-fit max-w-full overflow-x-auto border border-slate-200/80">
        <button
          onClick={() => setActiveTab("packages")}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === "packages"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <PackageCheck className="h-4 w-4 text-primary" />
          <span>Packages & Payout Selection</span>
          {kpiSummary.availableCount > 0 && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-primary/10 text-primary">
              {kpiSummary.availableCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab("history")}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer shrink-0 ${
            activeTab === "history"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <History className="h-4 w-4 text-slate-500" />
          <span>Payout History</span>
          {historyPagination.total > 0 && (
            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-200/80 text-slate-700">
              {historyPagination.total}
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: PACKAGES & PAYOUT SELECTION */}
      {activeTab === "packages" && (
        <div className="space-y-4">
          {/* Filters Bar */}
          <div className="rounded-2xl border border-slate-200 bg-white p-3.5 sm:p-4 space-y-3 shadow-2xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              {/* Search */}
              <div className="relative w-full lg:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search order ref, customer, vehicle..."
                  value={searchInput}
                  onChange={(e) => {
                    setSearchInput(e.target.value);
                    setOrdersPage(1);
                  }}
                  className="w-full pl-8.5 pr-8 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white transition-all"
                />
                {searchInput && (
                  <button
                    onClick={() => {
                      setSearchInput("");
                      setOrdersPage(1);
                    }}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full cursor-pointer"
                    title="Clear search"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Quick Payout Filter Pills */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl overflow-x-auto max-w-full">
                {(
                  [
                    { key: "all", label: "All Packages" },
                    { key: "eligible", label: "Eligible Only" },
                    { key: "Unpaid", label: "Unpaid" },
                    { key: "PayoutPending", label: "Payout Pending" },
                    { key: "Paid", label: "Paid" },
                  ] as const
                ).map((pill) => (
                  <button
                    key={pill.key}
                    onClick={() => handlePresetChange(pill.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 ${
                      payoutPreset === pill.key
                        ? "bg-white text-slate-900 shadow-2xs"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    {pill.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Secondary Status & Payment Filters (disabled when Eligible Only preset is active) */}
            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-100">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={payoutPreset === "eligible" ? "Active" : statusFilter}
                  disabled={payoutPreset === "eligible"}
                  onChange={(e) => {
                    setOrdersLoading(true);
                    setOrdersPage(1);
                    setStatusFilter(e.target.value);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-primary disabled:opacity-60"
                  aria-label="Filter by package status"
                >
                  <option value="">All Package Statuses</option>
                  <option value="Active">Active</option>
                  <option value="PendingInspection">PendingInspection</option>
                  <option value="Expired">Expired</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

                <select
                  value={payoutPreset === "eligible" ? "Completed" : paymentStatusFilter}
                  disabled={payoutPreset === "eligible"}
                  onChange={(e) => {
                    setOrdersLoading(true);
                    setOrdersPage(1);
                    setPaymentStatusFilter(e.target.value);
                  }}
                  className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 focus:outline-none focus:border-primary disabled:opacity-60"
                  aria-label="Filter by payment status"
                >
                  <option value="">All Payment Statuses</option>
                  <option value="Completed">Completed</option>
                  <option value="PendingInternalSettlement">
                    PendingInternalSettlement
                  </option>
                  <option value="Waived">Waived</option>
                </select>

                {(statusFilter || paymentStatusFilter || payoutPreset !== "all" || searchInput) && (
                  <button
                    onClick={() => {
                      setOrdersLoading(true);
                      setOrdersPage(1);
                      setSearchInput("");
                      setPayoutPreset("all");
                      setStatusFilter("");
                      setPaymentStatusFilter("");
                    }}
                    className="text-xs font-bold text-primary hover:underline px-2 py-1 cursor-pointer"
                  >
                    Reset Filters
                  </button>
                )}
              </div>

              <span className="text-[11px] text-slate-500">
                Only packages with <strong className="text-slate-700">Active</strong> status,{" "}
                <strong className="text-slate-700">Completed</strong> payment, and{" "}
                <strong className="text-slate-700">Unpaid</strong> payout are selectable.
              </span>
            </div>
          </div>

          {/* Selection Action Bar */}
          {selectedIds.length > 0 && (
            <div className="rounded-2xl border border-primary/30 bg-primary/5 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-black text-xs shrink-0">
                  {selectedIds.length}
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-bold text-slate-900">
                    {selectedIds.length} package{selectedIds.length > 1 ? "s" : ""} selected for payout
                  </p>
                  <p className="text-[11px] text-slate-600">
                    Estimated Payout Total:{" "}
                    <strong className="text-emerald-700 font-black">
                      {formatAmount(selectedTotalAmount)}
                    </strong>{" "}
                    (verified by backend on submission)
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedOrdersMap({})}
                  className="text-xs"
                >
                  Clear Selection
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleOpenRequestModal}
                  className="text-xs font-bold"
                >
                  <Building className="h-3.5 w-3.5" />
                  <span>Proceed to Request</span>
                </Button>
              </div>
            </div>
          )}

          {/* Mobile View: Package Cards */}
          <div className="block md:hidden space-y-2.5">
            {ordersLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-200 bg-white p-3 space-y-2 animate-pulse"
                >
                  <div className="h-4 bg-slate-200 rounded w-32" />
                  <div className="h-3.5 bg-slate-100 rounded w-48" />
                  <div className="h-6 bg-slate-100 rounded" />
                </div>
              ))
            ) : orders.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center space-y-2">
                <FileText className="h-8 w-8 text-slate-400 mx-auto" />
                <p className="font-bold text-slate-900 text-sm">No packages found</p>
                <p className="text-xs text-slate-500">
                  Try adjusting your filters or search query.
                </p>
              </div>
            ) : (
              orders.map((item) => {
                const isSelected = Boolean(selectedOrdersMap[item.id]);
                const payoutMeta = getPayoutStatusMeta(item.payout_status);
                const PayoutIcon = payoutMeta.icon;
                const disabledReason = !item.isPayoutAvailable
                  ? getIneligibleReason(item)
                  : undefined;

                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border bg-white p-3 space-y-2.5 transition-all ${
                      isSelected
                        ? "border-primary ring-1 ring-primary/30 bg-primary/[0.02]"
                        : "border-slate-200"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          disabled={!item.isPayoutAvailable}
                          onChange={() => toggleOrderSelection(item)}
                          title={disabledReason || "Select package for payout"}
                          aria-label={`Select ${item.order_number} for payout`}
                          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <Link
                              href={`/dealer/package-history/${item.id}`}
                              className="font-mono font-bold text-xs text-primary hover:underline"
                            >
                              #{item.order_number}
                            </Link>
                            <Badge variant={getPackageStatusVariant(item.status)} className="text-[10px]">
                              {item.status}
                            </Badge>
                          </div>
                          <p className="text-xs font-bold text-slate-900 truncate mt-0.5">
                            {item.plan_name}
                          </p>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <span className="text-sm font-black text-emerald-700 block">
                          {formatAmount(item.payout_amount)}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {item.payout_percentage}% of {formatAmount(item.amount)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-600">
                      <span className="inline-flex items-center gap-1 truncate">
                        <User className="h-3 w-3 text-slate-400 shrink-0" />
                        <span className="truncate">{item.customer?.customer_name || "N/A"}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono font-semibold text-slate-700 shrink-0">
                        <Car className="h-3 w-3 text-slate-400" />
                        <span>{item.vehicle?.vehicle_reg_number || "N/A"}</span>
                      </span>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 flex-wrap">
                      <Badge variant={payoutMeta.variant} className="text-[10px]">
                        <PayoutIcon className="h-3 w-3" />
                        <span>{payoutMeta.label}</span>
                      </Badge>
                      <span className="text-[10px] text-slate-500">
                        Payment: <strong>{item.payment_status}</strong>
                      </span>
                    </div>

                    {disabledReason && (
                      <p className="text-[10px] text-slate-400 flex items-center gap-1">
                        <AlertCircle className="h-3 w-3 shrink-0" />
                        <span>{disabledReason}</span>
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop View: Package Table */}
          <div className="hidden md:block rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4 w-10">
                      <input
                        type="checkbox"
                        checked={allPageEligibleSelected}
                        disabled={eligibleOnCurrentPage.length === 0}
                        onChange={toggleSelectAllOnPage}
                        title={
                          eligibleOnCurrentPage.length > 0
                            ? "Select all eligible packages on this page"
                            : "No eligible packages on this page"
                        }
                        aria-label="Select all eligible packages on this page"
                        className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      />
                    </th>
                    <th className="py-3 px-4">Order Ref</th>
                    <th className="py-3 px-4">Plan & Vehicle</th>
                    <th className="py-3 px-4">Package Status</th>
                    <th className="py-3 px-4">Payment</th>
                    <th className="py-3 px-4">Payout Amount</th>
                    <th className="py-3 px-4">Payout Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ordersLoading ? (
                    Array.from({ length: 5 }).map((_, i) => (
                      <tr key={i} className="animate-pulse">
                        <td className="py-3.5 px-4">
                          <div className="h-4 w-4 bg-slate-200 rounded" />
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="h-4 w-24 bg-slate-200 rounded" />
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="h-4 w-36 bg-slate-200 rounded" />
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="h-5 w-20 bg-slate-200 rounded-full" />
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="h-5 w-24 bg-slate-200 rounded-full" />
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="h-4 w-16 bg-slate-200 rounded" />
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="h-5 w-24 bg-slate-200 rounded-full" />
                        </td>
                      </tr>
                    ))
                  ) : orders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-500">
                        <div className="max-w-xs mx-auto space-y-2">
                          <FileText className="h-8 w-8 text-slate-400 mx-auto" />
                          <p className="font-semibold text-slate-700">
                            No package orders found
                          </p>
                          <p className="text-xs text-slate-400">
                            No packages matched your current filters.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    orders.map((item) => {
                      const isSelected = Boolean(selectedOrdersMap[item.id]);
                      const payoutMeta = getPayoutStatusMeta(item.payout_status);
                      const PayoutIcon = payoutMeta.icon;
                      const disabledReason = !item.isPayoutAvailable
                        ? getIneligibleReason(item)
                        : undefined;

                      return (
                        <tr
                          key={item.id}
                          onClick={() => {
                            if (item.isPayoutAvailable) toggleOrderSelection(item);
                          }}
                          className={`transition-colors ${
                            item.isPayoutAvailable
                              ? "cursor-pointer hover:bg-slate-50/80"
                              : "bg-slate-50/30 text-slate-500"
                          } ${isSelected ? "bg-primary/[0.04]" : ""}`}
                        >
                          <td
                            className="py-3.5 px-4"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <input
                              type="checkbox"
                              checked={isSelected}
                              disabled={!item.isPayoutAvailable}
                              onChange={() => toggleOrderSelection(item)}
                              title={disabledReason || "Select package for payout"}
                              aria-label={`Select ${item.order_number} for payout`}
                              className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                            />
                          </td>
                          <td className="py-3.5 px-4">
                            <Link
                              href={`/dealer/package-history/${item.id}`}
                              onClick={(e) => e.stopPropagation()}
                              className="font-mono font-bold text-slate-900 hover:text-primary bg-slate-100 px-2 py-0.5 rounded border border-slate-200 inline-block"
                            >
                              {item.order_number}
                            </Link>
                            <span className="block text-[10px] text-slate-400 mt-1">
                              {item.created_at
                                ? new Date(item.created_at).toLocaleDateString()
                                : ""}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-bold text-slate-900 block">
                              {item.plan_name}
                            </span>
                            <span className="text-[11px] text-slate-500">
                              {item.customer?.customer_name || "N/A"} •{" "}
                              <span className="font-mono font-semibold text-slate-700">
                                {item.vehicle?.vehicle_reg_number || "N/A"}
                              </span>
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <Badge variant={getPackageStatusVariant(item.status)}>
                              {item.status}
                            </Badge>
                          </td>
                          <td className="py-3.5 px-4">
                            <Badge
                              variant={
                                item.payment_status === "Completed"
                                  ? "success"
                                  : "warning"
                              }
                            >
                              {item.payment_status}
                            </Badge>
                          </td>
                          <td className="py-3.5 px-4">
                            <span className="font-black text-emerald-700 text-sm block">
                              {formatAmount(item.payout_amount)}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {item.payout_percentage}% of {formatAmount(item.amount)}
                            </span>
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="space-y-1">
                              <Badge variant={payoutMeta.variant}>
                                <PayoutIcon className="h-3 w-3" />
                                <span>{payoutMeta.label}</span>
                              </Badge>
                              {disabledReason && (
                                <span
                                  className="block text-[10px] text-slate-400 max-w-[200px] truncate"
                                  title={disabledReason}
                                >
                                  {disabledReason}
                                </span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Orders Pagination */}
          {ordersPagination.total_pages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 px-1 border-t border-slate-200/60">
              <p className="text-xs text-slate-500 order-2 sm:order-1">
                Page <span className="font-bold text-slate-800">{ordersPagination.page}</span> of{" "}
                <span className="font-bold text-slate-800">{ordersPagination.total_pages}</span> •{" "}
                <span className="font-bold text-slate-800">{ordersPagination.total}</span> total packages
              </p>

              <div className="flex items-center gap-1.5 order-1 sm:order-2">
                <button
                  onClick={() => setOrdersPage((p) => Math.max(1, p - 1))}
                  disabled={ordersPage <= 1 || ordersLoading}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  onClick={() =>
                    setOrdersPage((p) => Math.min(ordersPagination.total_pages, p + 1))
                  }
                  disabled={ordersPage >= ordersPagination.total_pages || ordersLoading}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PAYOUT HISTORY */}
      {activeTab === "history" && (
        <div className="space-y-4">
          {/* Status Filter Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200/70">
              {(
                [
                  { key: "all", label: "All Requests" },
                  { key: "Pending", label: "Pending" },
                  { key: "Paid", label: "Paid" },
                  { key: "Rejected", label: "Rejected" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => {
                    setHistoryLoading(true);
                    setHistoryPage(1);
                    setHistoryStatus(tab.key);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    historyStatus === tab.key
                      ? "bg-white text-slate-900 shadow-2xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <span className="text-xs text-slate-500">
              Rejected requests automatically unlock packages back to <strong>Unpaid</strong>.
            </span>
          </div>

          {/* History List */}
          <div className="rounded-2xl border border-slate-200 bg-white shadow-2xs divide-y divide-slate-100 overflow-hidden">
            {historyLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="p-4 sm:p-5 space-y-2 animate-pulse">
                  <div className="flex justify-between">
                    <div className="h-4 w-40 bg-slate-200 rounded" />
                    <div className="h-5 w-24 bg-slate-200 rounded-full" />
                  </div>
                  <div className="h-3.5 w-64 bg-slate-100 rounded" />
                </div>
              ))
            ) : payoutHistory.length === 0 ? (
              <div className="p-10 text-center space-y-2">
                <History className="h-8 w-8 text-slate-400 mx-auto" />
                <p className="text-sm font-bold text-slate-800">No payout requests found</p>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  {historyStatus === "all"
                    ? "You haven't submitted any payout requests yet. Select eligible packages to request your first payout."
                    : `No ${historyStatus} payout requests found.`}
                </p>
              </div>
            ) : (
              payoutHistory.map((payout) => {
                const statusMeta = getHistoryStatusMeta(payout.status);
                const StatusIcon = statusMeta.icon;
                const isExpanded = Boolean(expandedPayoutIds[payout.id]);
                const linkedPackages = payout.package_orders || [];

                return (
                  <div key={payout.id} className="p-4 sm:p-5 space-y-3 hover:bg-slate-50/40 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono font-bold text-xs bg-slate-100 border border-slate-200 text-slate-800 px-2 py-0.5 rounded">
                            Payout #{payout.id}
                          </span>
                          <Badge variant={statusMeta.variant}>
                            <StatusIcon className="h-3 w-3" />
                            <span>{statusMeta.label}</span>
                          </Badge>
                          <span className="text-xs font-semibold text-slate-600">
                            {payout.package_count} package
                            {payout.package_count === 1 ? "" : "s"}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-500">
                          <span>Requested: {formatDate(payout.created_at)}</span>
                          {payout.paid_at && (
                            <span className="text-emerald-700 font-semibold">
                              Paid: {formatDate(payout.paid_at)}
                            </span>
                          )}
                          {payout.rejected_at && (
                            <span className="text-rose-600 font-semibold">
                              Rejected: {formatDate(payout.rejected_at)}
                            </span>
                          )}
                        </div>

                        {payout.remarks && (
                          <p className="text-xs text-slate-600 bg-slate-50 border border-slate-200/70 rounded-lg px-2.5 py-1.5 mt-1">
                            <span className="font-semibold text-slate-700">Remarks:</span>{" "}
                            {payout.remarks}
                          </p>
                        )}
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                        <span className="text-lg sm:text-xl font-black text-slate-900">
                          {formatAmount(payout.total_amount)}
                        </span>

                        {linkedPackages.length > 0 && (
                          <button
                            onClick={() => toggleExpandPayout(payout.id)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline cursor-pointer"
                          >
                            <span>
                              {isExpanded
                                ? "Hide Packages"
                                : `View Packages (${linkedPackages.length})`}
                            </span>
                            {isExpanded ? (
                              <ChevronUp className="h-3.5 w-3.5" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Expanded Package List */}
                    {isExpanded && linkedPackages.length > 0 && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-2">
                        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider block">
                          Included Packages
                        </span>
                        <div className="divide-y divide-slate-200/70">
                          {linkedPackages.map((pkg) => {
                            const pkgPayoutMeta = getPayoutStatusMeta(pkg.payout_status);
                            return (
                              <div
                                key={pkg.id}
                                className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-2 text-xs"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <Link
                                    href={`/dealer/package-history/${pkg.id}`}
                                    className="font-mono font-bold text-primary hover:underline shrink-0"
                                  >
                                    #{pkg.order_number}
                                  </Link>
                                  <span className="font-medium text-slate-800 truncate">
                                    {pkg.plan_name}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <Badge variant={pkgPayoutMeta.variant} className="text-[10px]">
                                    {pkgPayoutMeta.label}
                                  </Badge>
                                  <span className="font-bold text-slate-900">
                                    {formatAmount(pkg.payout_amount)}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* History Pagination */}
          {historyPagination.total_pages > 1 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 px-1 border-t border-slate-200/60">
              <p className="text-xs text-slate-500 order-2 sm:order-1">
                Page <span className="font-bold text-slate-800">{historyPagination.page}</span> of{" "}
                <span className="font-bold text-slate-800">{historyPagination.total_pages}</span> •{" "}
                <span className="font-bold text-slate-800">{historyPagination.total}</span> total requests
              </p>

              <div className="flex items-center gap-1.5 order-1 sm:order-2">
                <button
                  onClick={() => setHistoryPage((p) => Math.max(1, p - 1))}
                  disabled={historyPage <= 1 || historyLoading}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>Prev</span>
                </button>
                <button
                  onClick={() =>
                    setHistoryPage((p) =>
                      Math.min(historyPagination.total_pages, p + 1)
                    )
                  }
                  disabled={
                    historyPage >= historyPagination.total_pages || historyLoading
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Request Payout Confirmation Modal */}
      <Modal
        isOpen={isPayoutModalOpen}
        onClose={() => {
          if (!isSubmitting) setIsPayoutModalOpen(false);
        }}
        title="Confirm Payout Request"
        description={`${selectedIds.length} package${selectedIds.length > 1 ? "s" : ""} selected • Estimated total: ${formatAmount(selectedTotalAmount)}`}
        maxWidth="lg"
      >
        <form onSubmit={handleSubmitPayout} className="space-y-4 pt-2">
          {/* Selected Packages Preview */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 max-h-56 overflow-y-auto divide-y divide-slate-200/70">
            {selectedOrders.map((item) => (
              <div
                key={item.id}
                className="px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono font-bold text-slate-900">
                      #{item.order_number}
                    </span>
                    <span className="text-slate-700 font-medium truncate">
                      {item.plan_name}
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-500">
                    {item.vehicle?.vehicle_reg_number || "N/A"} •{" "}
                    {item.customer?.customer_name || "N/A"}
                  </span>
                </div>
                <span className="font-black text-emerald-700 shrink-0">
                  {formatAmount(item.payout_amount)}
                </span>
              </div>
            ))}
          </div>

          <div className="rounded-xl bg-primary/5 border border-primary/20 px-3.5 py-2.5 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-700">
              Total Payout Amount
            </span>
            <span className="text-lg font-black text-primary">
              {formatAmount(selectedTotalAmount)}
            </span>
          </div>

          <div>
            <label
              htmlFor="payout-remarks"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              Remarks (Optional)
            </label>
            <textarea
              id="payout-remarks"
              rows={3}
              maxLength={1000}
              placeholder="e.g. Monthly payout request for May packages"
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Submitting locks selected packages to <strong>PayoutPending</strong> while
            your payout request undergoes approval. If rejected, packages unlock back to{" "}
            <strong>Unpaid</strong>.
          </p>

          {submitError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 flex items-start gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="pt-2 flex justify-end gap-2.5">
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => setIsPayoutModalOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isSubmitting}
              disabled={isSubmitting || selectedIds.length === 0}
              className="font-bold"
            >
              {isSubmitting ? "Submitting..." : "Submit Payout Request"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
