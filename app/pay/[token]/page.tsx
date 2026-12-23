"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { paymentsApi } from "@/lib/api/payments";
import { openRazorpayCheckout, RazorpayCheckoutError } from "@/lib/razorpay";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { showToast } from "@/lib/swal";
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Car,
  User,
  Building2,
  CreditCard,
  Download,
  Loader2,
  Lock,
  RefreshCw,
  Clock,
  Smartphone,
  Landmark,
  Wallet,
} from "lucide-react";

export default function PublicPaymentPage() {
  const params = useParams();
  const token = String(params?.token || "");

  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);
  const [details, setDetails] = useState<any | null>(null);
  const [completedOrder, setCompletedOrder] = useState<any | null>(null);

  const loadDetails = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setErrorMsg(null);
    try {
      const data = await paymentsApi.getPublicPaymentLink(token);
      setDetails(data);
    } catch (err: any) {
      setErrorMsg(err?.message || "This payment link is invalid or has expired.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  const handlePayNow = async () => {
    if (!token) return;
    setPaying(true);
    setPaymentError(null);
    try {
      const initRes = await paymentsApi.initiatePublicPayment(token);
      if (!initRes?.razorpay?.orderId) {
        throw new Error("Payment gateway order could not be initialized.");
      }

      const rzpSuccess = await openRazorpayCheckout(initRes.razorpay);
      const verifiedOrder = await paymentsApi.verifyPublicPayment(token, rzpSuccess);
      setCompletedOrder(verifiedOrder);
      showToast("success", "Payment completed successfully!");
      await loadDetails();
    } catch (err: unknown) {
      if (err instanceof RazorpayCheckoutError && err.code === "DISMISSED") {
        showToast("info", err.message);
      } else {
        const msg = (err as Error)?.message || "Payment failed. Please try again.";
        setPaymentError(msg);
        showToast("error", msg);
      }
    } finally {
      setPaying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200/80 rounded-3xl p-8 shadow-sm flex flex-col items-center gap-3 text-slate-600 max-w-sm w-full">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm font-bold text-slate-800">Loading Secure Checkout...</p>
          <p className="text-xs text-slate-400">Verifying your payment link</p>
        </div>
      </div>
    );
  }

  if (errorMsg || !details?.order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-rose-50/20 to-slate-100 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded-3xl p-7 text-center shadow-sm space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto">
            <AlertCircle className="h-7 w-7" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-xl font-black text-slate-900">Payment Link Unavailable</h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {errorMsg || "This payment link could not be found or has expired."}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={loadDetails}
            className="text-xs font-bold cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  const order = completedOrder || details.order;
  const isPaid = Boolean(
    completedOrder || details.alreadyPaid || order.payment_status === "Completed"
  );
  const isUnavailable = Boolean(details.isUnavailable);
  const expiresLabel = details.expires_at
    ? new Date(details.expires_at).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      })
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-100 py-8 px-4 flex flex-col items-center justify-center gap-4">
      <div className="max-w-lg w-full bg-white border border-slate-200/90 rounded-3xl shadow-lg overflow-hidden">
        {/* Top Trust Header */}
        <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800 text-white p-6 space-y-3 relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-40 h-40 bg-primary/20 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center justify-between gap-2 relative z-10">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-300 uppercase tracking-wider">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Towchen Direct Checkout
            </span>
            <span className="font-mono text-xs font-bold bg-white/10 px-2.5 py-1 rounded-lg border border-white/15">
              #{order.order_number}
            </span>
          </div>

          <div className="relative z-10">
            <h1 className="text-xl sm:text-2xl font-black tracking-tight">{order.plan_name}</h1>
            <p className="text-xs text-slate-300 mt-0.5">
              {order.car_segment} Segment • {order.plan_period_months} Months Roadside Assistance
            </p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Amount Highlight Card */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200/90 p-4 flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                Total Payable (Full Direct Payment)
              </span>
              <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {formatCurrency(order.amount || 0)}
              </span>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                  isPaid
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : isUnavailable
                      ? "bg-rose-50 text-rose-700 border border-rose-200"
                      : "bg-amber-50 text-amber-700 border border-amber-200"
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isPaid ? "bg-emerald-500" : isUnavailable ? "bg-rose-500" : "bg-amber-500"
                  }`}
                />
                {isPaid ? "Paid" : isUnavailable ? order.status : "Awaiting Payment"}
              </span>
              {!isPaid && !isUnavailable && expiresLabel && (
                <span className="text-[10px] text-slate-400 inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> Valid till {expiresLabel}
                </span>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div className="rounded-2xl border border-slate-100 bg-white divide-y divide-slate-100 text-xs sm:text-sm">
            <div className="flex items-center justify-between py-2.5 px-3">
              <span className="text-slate-500 flex items-center gap-2">
                <User className="h-4 w-4 text-slate-400" /> Customer
              </span>
              <span className="font-bold text-slate-900">{order.customer?.customer_name || "N/A"}</span>
            </div>
            <div className="flex items-center justify-between py-2.5 px-3">
              <span className="text-slate-500 flex items-center gap-2">
                <Car className="h-4 w-4 text-slate-400" /> Vehicle
              </span>
              <span className="font-mono font-bold text-slate-900">
                {order.vehicle?.vehicle_reg_number || "N/A"}
                {order.vehicle?.vehicle_make ? ` • ${order.vehicle.vehicle_make}` : ""}
              </span>
            </div>
            {order.dealer?.name && (
              <div className="flex items-center justify-between py-2.5 px-3">
                <span className="text-slate-500 flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-slate-400" /> Dealer
                </span>
                <span className="font-semibold text-slate-800">{order.dealer.name}</span>
              </div>
            )}
          </div>

          {/* Inline Payment Error Banner */}
          {paymentError && !isPaid && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 flex items-start gap-2.5 text-xs text-rose-800">
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <p className="font-bold">Payment Could Not Be Completed</p>
                <p className="text-rose-700">{paymentError}</p>
              </div>
            </div>
          )}

          {/* Action / Completed Area */}
          {isPaid ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 space-y-3 text-center">
              <div className="w-11 h-11 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <p className="text-emerald-950 font-black text-base">
                  Payment Completed Successfully
                </p>
                <p className="text-xs text-emerald-700 leading-relaxed">
                  {order.status === "PendingInspection"
                    ? "Payment is verified. Coverage activates once vehicle inspection photos are submitted."
                    : "Your roadside assistance package is now active."}
                </p>
              </div>
              {order.package_pdf_url && (
                <a
                  href={order.package_pdf_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm no-underline"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Certificate PDF</span>
                </a>
              )}
            </div>
          ) : isUnavailable ? (
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 text-center text-xs text-rose-700 font-semibold">
              This order is {order.status} and can no longer be paid.
            </div>
          ) : (
            <div className="space-y-3">
              {/* Supported Direct Payment Methods */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 text-[10px] font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 border border-slate-200/80">
                  <Smartphone className="h-3 w-3 text-primary" /> UPI
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 border border-slate-200/80">
                  <CreditCard className="h-3 w-3 text-primary" /> Cards
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 border border-slate-200/80">
                  <Landmark className="h-3 w-3 text-primary" /> NetBanking
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-100 border border-slate-200/80">
                  <Wallet className="h-3 w-3 text-primary" /> Wallets
                </span>
              </div>

              <Button
                type="button"
                onClick={handlePayNow}
                isLoading={paying}
                className="w-full h-12 bg-primary hover:bg-secondary text-white font-bold text-sm shadow-md cursor-pointer rounded-xl"
              >
                <CreditCard className="h-4 w-4 mr-2" />
                {paymentError ? "Retry Payment" : `Pay ${formatCurrency(order.amount || 0)} Now`}
              </Button>

              <div className="flex items-center justify-between gap-2 pt-1">
                <p className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Lock className="h-3 w-3 text-slate-400 shrink-0" />
                  Secured by Razorpay • Direct full payment only
                </p>
                <button
                  type="button"
                  onClick={loadDetails}
                  className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <RefreshCw className="h-3 w-3" /> Refresh
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
