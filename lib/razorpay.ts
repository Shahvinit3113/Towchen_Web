export interface RazorpayCheckoutConfig {
  keyId: string;
  orderId: string;
  amount: number; // in paise
  currency: string;
  name?: string;
  description?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
  };
}

export interface RazorpaySuccessPayload {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

export class RazorpayCheckoutError extends Error {
  readonly code: "SCRIPT_LOAD_FAILED" | "DISMISSED" | "PAYMENT_FAILED";
  readonly description?: string;

  constructor(
    code: "SCRIPT_LOAD_FAILED" | "DISMISSED" | "PAYMENT_FAILED",
    message: string,
    description?: string
  ) {
    super(message);
    this.name = "RazorpayCheckoutError";
    this.code = code;
    this.description = description;
  }
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, handler: (response: any) => void) => void;
    };
  }
}

let scriptLoadPromise: Promise<boolean> | null = null;

export function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (scriptLoadPromise) return scriptLoadPromise;

  scriptLoadPromise = new Promise<boolean>((resolve) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(Boolean(window.Razorpay)));
      existing.addEventListener("error", () => {
        scriptLoadPromise = null;
        resolve(false);
      });
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(Boolean(window.Razorpay));
    script.onerror = () => {
      scriptLoadPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return scriptLoadPromise;
}

export async function openRazorpayCheckout(
  config: RazorpayCheckoutConfig
): Promise<RazorpaySuccessPayload> {
  const loaded = await loadRazorpayScript();
  if (!loaded || !window.Razorpay) {
    throw new RazorpayCheckoutError(
      "SCRIPT_LOAD_FAILED",
      "Unable to load Razorpay Checkout. Please check your internet connection and try again."
    );
  }

  return new Promise<RazorpaySuccessPayload>((resolve, reject) => {
    let settled = false;
    const RazorpayCtor = window.Razorpay!;

    const rzp = new RazorpayCtor({
      key: config.keyId,
      amount: config.amount,
      currency: config.currency || "INR",
      name: config.name || "Towchen",
      description: config.description || "Dealer Package Activation",
      order_id: config.orderId,
      prefill: config.prefill || {},
      config: {
        display: {
          hide: [
            { method: "emi" },
            { method: "paylater" },
            { method: "cardless_emi" },
          ],
        },
      },
      theme: {
        color: "#003EF9",
      },
      handler: (response: RazorpaySuccessPayload) => {
        if (settled) return;
        settled = true;
        resolve(response);
      },
      modal: {
        ondismiss: () => {
          if (settled) return;
          settled = true;
          reject(
            new RazorpayCheckoutError(
              "DISMISSED",
              "Payment window closed before completion. You can retry payment anytime."
            )
          );
        },
      },
    });

    rzp.on("payment.failed", (resp: any) => {
      if (settled) return;
      settled = true;
      const errDesc =
        resp?.error?.description ||
        resp?.error?.reason ||
        "Payment failed at the payment gateway.";
      reject(new RazorpayCheckoutError("PAYMENT_FAILED", errDesc, errDesc));
    });

    rzp.open();
  });
}
