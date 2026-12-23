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

  getPublicPaymentLink: async (token: string) => {
    const res = await api.get<any>(API_ENDPOINTS.payments.publicLink(token));
    return res?.data?.data ?? res?.data;
  },

  initiatePublicPayment: async (token: string) => {
    const res = await api.post<any>(API_ENDPOINTS.payments.publicInitiate(token));
    return res?.data?.data ?? res?.data;
  },

  verifyPublicPayment: async (
    token: string,
    payload: RazorpaySuccessPayload
  ): Promise<DealerPackageOrderItem> => {
    const res = await api.post<any>(API_ENDPOINTS.payments.publicVerify(token), payload);
    return res?.data?.data ?? res?.data;
  },
};
