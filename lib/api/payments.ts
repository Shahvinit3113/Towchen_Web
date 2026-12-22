import { api } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import type { RazorpaySuccessPayload } from "@/lib/razorpay";
import type { DealerPackageOrderItem } from "@/types";

export const paymentsApi = {
  verifyRazorpayPayment: async (
    payload: RazorpaySuccessPayload
  ): Promise<DealerPackageOrderItem> => {
    const res = await api.post<any>(API_ENDPOINTS.payments.verify, payload);
    return res?.data?.data ?? res?.data;
  },

  getPaymentHistory: async () => {
    const res = await api.get<any>(API_ENDPOINTS.payments.history);
    const data = res?.data?.data ?? res?.data;
    return Array.isArray(data) ? data : [];
  },
};
