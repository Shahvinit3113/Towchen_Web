"use client";

import { useQuery } from "@tanstack/react-query";
import { authApi } from "@/lib/api/auth";
import { packagesApi } from "@/lib/api/packages";

export const DEALER_QUERY_KEYS = {
  me: ["dealer", "me"] as const,
  summary: ["dealer", "summary"] as const,
  plans: (segment: string) => ["dealer", "plans", segment] as const,
};

export function useDealerMeQuery(enabled = true) {
  return useQuery({
    queryKey: DEALER_QUERY_KEYS.me,
    queryFn: () => authApi.getDealerMe(),
    enabled,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

export function useDealerSummaryQuery(enabled = true) {
  return useQuery({
    queryKey: DEALER_QUERY_KEYS.summary,
    queryFn: () => packagesApi.getDealerSummary(),
    enabled,
    staleTime: 60 * 1000,
  });
}

export function useDealerPlansQuery(segment: string, enabled = true) {
  return useQuery({
    queryKey: DEALER_QUERY_KEYS.plans(segment),
    queryFn: () => packagesApi.getDealerPackagePlans(segment),
    enabled,
    staleTime: 5 * 60 * 1000,
  });
}
