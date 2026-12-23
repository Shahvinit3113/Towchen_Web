import { api } from "./client";
import { API_ENDPOINTS } from "./endpoints";
import type {
  CreateDealerPayoutRequestPayload,
  DealerPackageOrderItem,
  DealerPackageOrderListResponse,
  DealerPayoutHistoryResponse,
} from "@/types";

export interface DealerPackageSummary {
  totalPackages: number;
  activePackages: number;
  pendingInspectionCount: number;
  availableBalance: number;
  availableCount: number;
  pendingPayouts: number;
  pendingCount: number;
  totalWithdrawn: number;
  paidCount: number;
  lifetimeEarned: number;
  thisMonthCommissions: number;
}

export interface GeoData {
  latitude: number | null;
  longitude: number | null;
  captured_at: string;
}

export interface SubmitPackageOrderParams {
  customerData: {
    name: string;
    number: string;
    altNumber?: string;
    email: string;
    building?: string;
    block?: string;
    road?: string;
    city: string;
    state: string;
    pincode: string;
    gstNumber?: string;
  };
  vehicleData: {
    regNumber: string;
    make: string;
    model: string;
    fuelType: string;
    transmissionType: string;
    registrationYear: number;
    chassisNumber: string;
    odometerReading: number;
    carSegment: string;
  };
  packageData: {
    planId: number;
    startDate: string;
  };
  files?: {
    front?: File | null;
    rear?: File | null;
    left?: File | null;
    right?: File | null;
    odometer?: File | null;
    chassis?: File | null;
    rcFront?: File | null;
    rcBack?: File | null;
  };
  uploaded_by_dealer?: boolean;
  geoData?: GeoData;
}

export interface IncludedRoadsideServicePayload {
  title: string;
  desc: string;
  icon?: string;
}

export interface DealerPackagePlanPayload {
  name: string;
  plan_period_months: number;
  incidents: number;
  distance_km: number;
  hotel_accommodation?: number;
  cab_service?: number;
  price_basic: number;
  price_standard: number;
  price_premium: number;
  is_active?: boolean;
  included_services?: IncludedRoadsideServicePayload[];
}

export const packagesApi = {
  getDealerPackagePlans: async (segment?: string): Promise<any> => {
    const params = segment ? { segment } : {};
    const res = await api.get<any>(API_ENDPOINTS.packages.dealerPackagePlan, { params });
    const data = res.data?.data !== undefined ? res.data.data : res.data;
    return Array.isArray(data) ? data : [];
  },

  createDealerPackagePlan: async (payload: DealerPackagePlanPayload): Promise<any> => {
    const res = await api.post<any>(API_ENDPOINTS.packages.dealerPackagePlan, payload);
    return res.data?.data !== undefined ? res.data.data : res.data;
  },

  updateDealerPackagePlan: async (
    id: number,
    payload: Partial<DealerPackagePlanPayload>,
  ): Promise<any> => {
    const res = await api.put<any>(`${API_ENDPOINTS.packages.dealerPackagePlan}/${id}`, payload);
    return res.data?.data !== undefined ? res.data.data : res.data;
  },

  updateDealerPackagePlanIncludedServices: async (
    id: number,
    included_services: IncludedRoadsideServicePayload[],
  ): Promise<any> => {
    const res = await api.put<any>(
      `${API_ENDPOINTS.packages.dealerPackagePlan}/${id}/included-services`,
      { included_services },
    );
    return res.data?.data !== undefined ? res.data.data : res.data;
  },

  submitDealerPackageOrder: async (data: SubmitPackageOrderParams) => {
    const formData = new FormData();

    // Customer
    formData.append('customer_name', data.customerData.name);
    formData.append('customer_number', data.customerData.number);
    if (data.customerData.altNumber) formData.append('alternative_number', data.customerData.altNumber);
    formData.append('email_address', data.customerData.email);
    if (data.customerData.building) formData.append('building', data.customerData.building);
    if (data.customerData.block) formData.append('block', data.customerData.block);
    if (data.customerData.road) formData.append('road', data.customerData.road);
    formData.append('city', data.customerData.city);
    formData.append('state', data.customerData.state);
    formData.append('pincode', data.customerData.pincode);
    if (data.customerData.gstNumber) formData.append('gst_number', data.customerData.gstNumber);

    // Vehicle
    formData.append('vehicle_reg_number', data.vehicleData.regNumber);
    formData.append('vehicle_make', data.vehicleData.make);
    formData.append('vehicle_model', data.vehicleData.model);
    formData.append('vehicle_fuel_type', data.vehicleData.fuelType);
    formData.append('transmission_type', data.vehicleData.transmissionType);
    formData.append('registration_year', String(data.vehicleData.registrationYear));
    formData.append('chassis_number', data.vehicleData.chassisNumber);
    formData.append('current_odometer_reading', String(data.vehicleData.odometerReading));
    formData.append('car_segment', data.vehicleData.carSegment);

    // Package
    formData.append('package_plan_id', String(data.packageData.planId));
    formData.append('package_plan_start_date', data.packageData.startDate);

    // Meta
    if (data.geoData) {
      const metaString = JSON.stringify(data.geoData);
      formData.append('vehicle_images_meta', metaString);
      formData.append('odometer_image_meta', metaString);
    }

        // Files (Optional: Dealer vs Customer upload)
    const hasAnyFile = Boolean(
      data.files?.front ||
      data.files?.rear ||
      data.files?.left ||
      data.files?.right ||
      data.files?.odometer ||
      data.files?.chassis ||
      data.files?.rcFront ||
      data.files?.rcBack
    );

    if (data.files?.front) formData.append('image_front', data.files.front);
    if (data.files?.rear) formData.append('image_rear', data.files.rear);
    if (data.files?.left) formData.append('image_left', data.files.left);
    if (data.files?.right) formData.append('image_right', data.files.right);
    if (data.files?.odometer) formData.append('odometer_image', data.files.odometer);
    if (data.files?.chassis) formData.append('chassis_image', data.files.chassis);
    if (data.files?.rcFront) formData.append('rc_front_image', data.files.rcFront);
    if (data.files?.rcBack) formData.append('rc_back_image', data.files.rcBack);

    const uploadedByDealer = data.uploaded_by_dealer !== undefined ? data.uploaded_by_dealer : hasAnyFile;
    formData.append('uploaded_by_dealer', String(uploadedByDealer));

    const res = await api.post<any>(API_ENDPOINTS.packages.dealerPackageOrder, formData);
    return res?.data?.data ?? res?.data;
  },

  retryDealerPackagePayment: async (orderId: number | string) => {
    const res = await api.post<any>(
      API_ENDPOINTS.packages.dealerPackageOrderRetryPayment(orderId)
    );
    return res?.data?.data ?? res?.data;
  },

  createDealerPackagePaymentLink: async (orderId: number | string) => {
    const res = await api.post<any>(
      API_ENDPOINTS.packages.dealerPackageOrderPaymentLink(orderId)
    );
    return res?.data?.data ?? res?.data;
  },

  getDealerPackageOrders: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    payment_status?: string;
    payout_status?: string;
  }): Promise<any> => {
    try {
      const res = await api.get<any>(API_ENDPOINTS.packages.dealerPackageOrder, { params });
      const data = res.data?.data !== undefined ? res.data.data : res.data;
      if (Array.isArray(data)) return data;
      if (data?.items && Array.isArray(data.items)) return data.items;
      return [];
    } catch {
      return [];
    }
  },

  getDealerPackageOrdersList: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
    payment_status?: string;
    payout_status?: string;
  }): Promise<DealerPackageOrderListResponse> => {
    const cleanParams: Record<string, string | number> = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.search?.trim()) cleanParams.search = params.search.trim();
    if (params?.status) cleanParams.status = params.status;
    if (params?.payment_status) cleanParams.payment_status = params.payment_status;
    if (params?.payout_status) cleanParams.payout_status = params.payout_status;

    const res = await api.get<{ data?: DealerPackageOrderListResponse | DealerPackageOrderItem[] } & Partial<DealerPackageOrderListResponse>>(
      API_ENDPOINTS.packages.dealerPackageOrder,
      { params: cleanParams }
    );
    const payload = res.data?.data !== undefined ? res.data.data : res.data;

    if (Array.isArray(payload)) {
      return {
        items: payload,
        pagination: {
          page: params?.page || 1,
          limit: params?.limit || payload.length || 10,
          total: payload.length,
          total_pages: 1,
        },
      };
    }

    const items: DealerPackageOrderItem[] = Array.isArray(payload?.items) ? payload.items : [];
    const pagination = payload?.pagination || {
      page: params?.page || 1,
      limit: params?.limit || 10,
      total: items.length,
      total_pages: 1,
    };

    return { items, pagination };
  },

  getDealerSummary: async (): Promise<DealerPackageSummary> => {
    const res = await api.get<{ data?: DealerPackageSummary } & Partial<DealerPackageSummary>>(
      API_ENDPOINTS.packages.dealerPackageOrderSummary
    );
    const payload = res.data?.data !== undefined ? res.data.data : res.data;
    return {
      totalPackages: Number(payload?.totalPackages) || 0,
      activePackages: Number(payload?.activePackages) || 0,
      pendingInspectionCount: Number(payload?.pendingInspectionCount) || 0,
      availableBalance: Number(payload?.availableBalance) || 0,
      availableCount: Number(payload?.availableCount) || 0,
      pendingPayouts: Number(payload?.pendingPayouts) || 0,
      pendingCount: Number(payload?.pendingCount) || 0,
      totalWithdrawn: Number(payload?.totalWithdrawn) || 0,
      paidCount: Number(payload?.paidCount) || 0,
      lifetimeEarned: Number(payload?.lifetimeEarned) || 0,
      thisMonthCommissions: Number(payload?.thisMonthCommissions) || 0,
    };
  },

  createPayoutRequest: async (payload: CreateDealerPayoutRequestPayload) => {
    const body: CreateDealerPayoutRequestPayload = {
      package_order_ids: payload.package_order_ids,
    };
    if (payload.remarks?.trim()) {
      body.remarks = payload.remarks.trim();
    }
    const res = await api.post<{ data?: unknown }>(
      API_ENDPOINTS.packages.dealerPackageOrderPayout,
      body
    );
    return res.data?.data !== undefined ? res.data.data : res.data;
  },

  getDealerPayouts: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<DealerPayoutHistoryResponse> => {
    const cleanParams: Record<string, string | number> = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.status) cleanParams.status = params.status;

    const res = await api.get<{ data?: DealerPayoutHistoryResponse | DealerPayoutHistoryResponse["items"] } & Partial<DealerPayoutHistoryResponse>>(
      API_ENDPOINTS.packages.dealerPackageOrderPayouts,
      { params: cleanParams }
    );
    const payload = res.data?.data !== undefined ? res.data.data : res.data;
    const items = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.items)
        ? payload.items
        : [];
    const pagination =
      !Array.isArray(payload) && payload?.pagination
        ? payload.pagination
        : {
            page: params?.page || 1,
            limit: params?.limit || 10,
            total: items.length,
            total_pages: 1,
          };
    return { items, pagination };
  },

  getAdminPayouts: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
  }): Promise<DealerPayoutHistoryResponse> => {
    const cleanParams: Record<string, string | number> = {};
    if (params?.page) cleanParams.page = params.page;
    if (params?.limit) cleanParams.limit = params.limit;
    if (params?.status) cleanParams.status = params.status;

    const res = await api.get<{ data?: DealerPayoutHistoryResponse | DealerPayoutHistoryResponse["items"] } & Partial<DealerPayoutHistoryResponse>>(
      API_ENDPOINTS.packages.dealerPackageOrderAdminPayouts,
      { params: cleanParams }
    );
    const payload = res.data?.data !== undefined ? res.data.data : res.data;
    const items = Array.isArray(payload)
      ? payload
      : Array.isArray(payload?.items)
        ? payload.items
        : [];
    const pagination =
      !Array.isArray(payload) && payload?.pagination
        ? payload.pagination
        : {
            page: params?.page || 1,
            limit: params?.limit || 10,
            total: items.length,
            total_pages: 1,
          };
    return { items, pagination };
  },

  getDealerPackageOrderDetail: async (id: string | number) => {
    const res = await api.get<any>(API_ENDPOINTS.packages.dealerPackageOrderDetail(id));
    return res.data?.data !== undefined ? res.data.data : res.data;
  },

  
  uploadInspectionImages: async (
    orderId: string | number,
    files: {
      front: File;
      rear: File;
      left: File;
      right: File;
      odometer: File;
      chassis: File;
      rcFront?: File | null;
      rcBack?: File | null;
    },
    geoData?: GeoData,
    uploadedByDealer: boolean = true
  ) => {
    const formData = new FormData();
    formData.append('image_front', files.front);
    formData.append('image_rear', files.rear);
    formData.append('image_left', files.left);
    formData.append('image_right', files.right);
    formData.append('odometer_image', files.odometer);
    formData.append('chassis_image', files.chassis);
    if (files.rcFront) formData.append('rc_front_image', files.rcFront);
    if (files.rcBack) formData.append('rc_back_image', files.rcBack);
    formData.append('uploaded_by_dealer', String(uploadedByDealer));
    if (geoData) {
      const meta = JSON.stringify(geoData);
      formData.append('vehicle_images_meta', meta);
      formData.append('odometer_image_meta', meta);
    }
    const res = await api.post<any>(`/dealer-package-order/${orderId}/upload-inspection`, formData);
    return res.data?.data;
  },

  getCertificateDownloadUrl: async (id: string | number) => {
    const res = await api.get<any>(API_ENDPOINTS.packages.dealerPackageOrderDownload(id));
    return res.data?.data?.download_url;
  },

  createInspectionLink: async (orderId: string | number) => {
    const res = await api.post<any>(`/dealer-package-order/${orderId}/inspection-link`);
    return res.data?.data;
  },

  getInspectionLink: async (orderId: string | number) => {
    const res = await api.get<any>(`/dealer-package-order/${orderId}/inspection-link`);
    return res.data?.data;
  },

  getAllInspectionLinks: async (orderId: string | number) => {
    const res = await api.get<any>(`/dealer-package-order/${orderId}/inspection-links`);
    return res.data?.data || [];
  },

  closeInspectionLink: async (orderId: string | number, linkId: number) => {
    const res = await api.patch<any>(`/dealer-package-order/${orderId}/inspection-link/${linkId}/close`, {});
    return res.data?.data;
  },

  getPublicInspection: async (orderIdentifier: string) => {
    const res = await api.get<any>(`/dealer-package-order/public/inspection/${encodeURIComponent(orderIdentifier.trim())}`);
    if (res?.data?.data) return res.data.data;
    if (res?.data && typeof res.data === 'object' && ('order_number' in res.data || 'id' in res.data)) {
      return res.data;
    }
    return res?.data?.data ?? res?.data;
  },

  submitCustomerInspection: async (
    orderIdentifier: string,
    files: {
      front: File;
      rear: File;
      left: File;
      right: File;
      odometer: File;
      chassis: File;
      rcFront?: File | null;
      rcBack?: File | null;
    },
    geoData?: GeoData
  ) => {
    const formData = new FormData();
    formData.append('image_front', files.front);
    formData.append('image_rear', files.rear);
    formData.append('image_left', files.left);
    formData.append('image_right', files.right);
    formData.append('odometer_image', files.odometer);
    formData.append('chassis_image', files.chassis);
    if (files.rcFront) formData.append('rc_front_image', files.rcFront);
    if (files.rcBack) formData.append('rc_back_image', files.rcBack);
    formData.append('uploaded_by_dealer', 'false');
    if (geoData) {
      const meta = JSON.stringify(geoData);
      formData.append('vehicle_images_meta', meta);
      formData.append('odometer_image_meta', meta);
    }
    const res = await api.post<any>(`/dealer-package-order/public/inspection/${orderIdentifier}`, formData);
    return res.data?.data;
  },
};