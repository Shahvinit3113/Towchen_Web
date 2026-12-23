import Swal, { SweetAlertOptions, SweetAlertIcon } from "sweetalert2";

// Sleek auto-dismissing Toast notification
export const Toast = Swal.mixin({
  toast: true,
  position: "top-end",
  showConfirmButton: false,
  timer: 3500,
  timerProgressBar: true,
  showCloseButton: true,
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer;
    toast.onmouseleave = Swal.resumeTimer;
  },
  customClass: {
    popup: "swal2-toast",
    title: "!text-xs !font-bold !text-slate-800",
  },
});

export const showToast = (
  icon: SweetAlertIcon,
  title: string,
  options?: SweetAlertOptions
) => {
  return Toast.fire({
    icon,
    title,
    ...options,
  });
};

// Modal alert for Pending Inspection
export const showPendingInspectionModal = (orderNumber?: string) => {
  return Swal.fire({
    icon: "info",
    title: "Order Created",
    html: `
      <div class="space-y-3 pt-1 text-center">
        <div class="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 rounded-xl px-3.5 py-1.5 mx-auto">
          <span class="text-[10px] sm:text-xs uppercase font-bold text-slate-500 tracking-wider">Order No</span>
          <span class="font-mono font-extrabold text-xs sm:text-sm text-slate-900">${orderNumber || "N/A"}</span>
        </div>
        <div class="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-4 text-center">
          <p class="text-xs sm:text-sm font-bold text-amber-950 leading-snug">
            Pending Vehicle Inspection
          </p>
          <p class="text-[11px] sm:text-xs text-amber-700 mt-1 leading-relaxed">
            Inspection photos were skipped. Photos can be uploaded anytime by the customer or dealer to activate coverage.
          </p>
        </div>
      </div>
    `,
    confirmButtonText: "Done",
    confirmButtonColor: "#003EF9",
    showCancelButton: false,
    showDenyButton: false,
  });
};

// Modal alert for Activated Package
export const showOrderActiveModal = (
  orderNumber?: string,
  pdfUrl?: string | null
) => {
  return Swal.fire({
    icon: "success",
    title: "Package Activated!",
    html: `
      <div class="space-y-3 pt-1 text-center">
        <div class="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-1.5 mx-auto">
          <span class="text-[10px] sm:text-xs uppercase font-bold text-emerald-700 tracking-wider">Order No</span>
          <span class="font-mono font-extrabold text-xs sm:text-sm text-emerald-900">${orderNumber || "N/A"}</span>
        </div>
        <div class="bg-emerald-50/90 border border-emerald-200/90 rounded-2xl p-4 text-center">
          <p class="text-xs sm:text-sm font-bold text-emerald-950 leading-snug">
            All 5 inspection photos verified!
          </p>
          <p class="text-[11px] sm:text-xs text-emerald-700 mt-1 leading-relaxed">
            Coverage is active immediately. ${
              pdfUrl
                ? "Your official warranty certificate PDF is ready for download."
                : ""
            }
          </p>
        </div>
      </div>
    `,
    confirmButtonText: pdfUrl ? "Download PDF" : "Done",
    showCancelButton: Boolean(pdfUrl),
    cancelButtonText: "Done",
    confirmButtonColor: "#003EF9",
    cancelButtonColor: "#f1f5f9",
    reverseButtons: true,
  });
};

// Modal alert for Error
export const showOrderErrorModal = (message: string) => {
  return Swal.fire({
    icon: "error",
    title: "Action Failed",
    text: message,
    confirmButtonText: "Close",
    confirmButtonColor: "#003EF9",
  });
};

// Modal to copy or WhatsApp-share a direct payment link
export const showSharePaymentLinkModal = async (params: {
  url: string;
  orderNumber?: string;
  amount?: number;
  customerName?: string;
  customerPhone?: string;
  expiresAt?: string | Date;
}) => {
  const formattedAmt =
    params.amount !== undefined ? `₹${Number(params.amount).toLocaleString("en-IN")}` : "";
  const expiresFormatted = params.expiresAt
    ? new Date(params.expiresAt).toLocaleString("en-IN", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "48 hours";
  const cleanPhone = (params.customerPhone || "").replace(/[^0-9]/g, "");
  const waText = encodeURIComponent(
    `Hello${params.customerName ? ` ${params.customerName}` : ""},\n\nPlease complete the direct payment${formattedAmt ? ` of ${formattedAmt}` : ""} for Towchen Package Order ${params.orderNumber || ""} using this secure link:\n${params.url}\n\n• Link valid until: ${expiresFormatted}\n• Direct payment only (UPI, Card, NetBanking).`
  );
  const waUrl = cleanPhone
    ? `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${waText}`
    : `https://api.whatsapp.com/send?text=${waText}`;

  return Swal.fire({
    title: "Shareable Payment Link",
    html: `
      <div class="space-y-3 pt-1 text-center">
        <div class="flex flex-wrap items-center justify-center gap-2">
          <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
            ● Direct Full Payment Only
          </span>
          <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
            Expires: ${expiresFormatted}
          </span>
        </div>

        <p class="text-xs text-slate-600 text-center leading-relaxed">
          Share this link with ${params.customerName ? `<strong>${params.customerName}</strong>` : "your customer or team"}${formattedAmt ? ` to pay <strong>${formattedAmt}</strong>` : ""}.
        </p>

        <div class="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between gap-2 text-left">
          <div class="min-w-0 flex-1">
            <span class="text-[9px] uppercase font-bold text-slate-400 tracking-wider block">Secure Checkout URL</span>
            <span class="font-mono text-xs text-blue-900 font-bold truncate block select-all" title="${params.url}">${params.url}</span>
          </div>
          <button id="swal-pay-copy-btn" type="button" class="shrink-0 px-3 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded-xl text-xs font-bold text-slate-800 shadow-2xs cursor-pointer transition-colors">
            Copy Link
          </button>
        </div>

        <div class="pt-1">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="w-full text-center py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm flex items-center justify-center gap-1.5 transition-colors no-underline">
            <span>Share via WhatsApp</span>
          </a>
        </div>
      </div>
    `,
    showConfirmButton: false,
    showCancelButton: false,
    showCloseButton: true,
    didOpen: () => {
      const btn = document.getElementById("swal-pay-copy-btn");
      if (btn) {
        btn.addEventListener("click", async () => {
          try {
            await navigator.clipboard?.writeText(params.url);
            btn.innerText = "Copied!";
            setTimeout(() => {
              if (btn) btn.innerText = "Copy Link";
            }, 2000);
          } catch {
            // Ignore clipboard errors
          }
        });
      }
    },
  });
};

export default Swal;
