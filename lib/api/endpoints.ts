export const API_ENDPOINTS = {
  auth: {
    dealerLogin: "/dealer-auth/login",
    dealerRegister: "/dealer-auth/register",
    dealerMe: "/dealer-auth/me",
    dealerRefresh: "/dealer-auth/refresh",
    me: "/dealer-auth/me",
    logout: "/auth/logout",
  },
  location: {
    searchAddress: "/location/search-address",
    resolveAddress: "/location/resolve-address",
    reverseGeocode: "/location/reverse-geocode",
    estimate: "/location/estimate",
  },
  towing: {
    estimate: "/location/estimate",
    services: "/service",
    book: "/towing/book",
    track: (bookingId: string) => `/towing/track/${bookingId}`,
  },
  vehicles: {
    list: "/vehicles",
    register: "/vehicles/register",
    detail: (id: string) => `/vehicles/${id}`,
    uploadRc: (id: string) => `/vehicles/${id}/rc-document`,
    uploadInspection: (id: string) => `/vehicles/${id}/inspection`,
    verifyRc: "/verification/vehicle-rc",
  },
  verification: {
    vehicleRc: "/verification/vehicle-rc",
  },
  packages: {
    dealerPackagePlan: "/dealer-package-plan",
    dealerPackageOrder: "/dealer-package-order",
    dealerPackageOrderSummary: "/dealer-package-order/summary",
    dealerPackageOrderDetail: (id: string | number) => `/dealer-package-order/${id}`,
    dealerPackageOrderRetryPayment: (id: string | number) =>
      `/dealer-package-order/${id}/retry-payment`,
    dealerPackageOrderPaymentLink: (id: string | number) =>
      `/dealer-package-order/${id}/payment-link`,
    dealerPackageOrderDownload: (id: string | number) => `/dealer-package-order/${id}/download`,
    dealerPackageOrderPayout: "/dealer-package-order/payout",
    dealerPackageOrderPayouts: "/dealer-package-order/payouts",
    dealerPackageOrderAdminPayouts: "/dealer-package-order/admin/payouts",
  },
  dealer: {
    profile: "/dealer/profile",
    updateProfile: "/dealer/profile",
  },
  payments: {
    verify: "/payments/razorpay/verify",
    history: "/payments/history",
    publicLink: (token: string) => `/payments/public/link/${encodeURIComponent(token)}`,
    publicInitiate: (token: string) =>
      `/payments/public/link/${encodeURIComponent(token)}/initiate`,
    publicVerify: (token: string) =>
      `/payments/public/link/${encodeURIComponent(token)}/verify`,
  },
  contact: {
    submit: "/contact",
    list: "/contact",
    detail: (id: string | number) => `/contact/${id}`,
  },
} as const;
