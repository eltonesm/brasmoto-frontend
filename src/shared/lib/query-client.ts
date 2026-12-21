import { QueryClient } from "@tanstack/react-query";

import { HttpError } from "@/shared/lib/http";

const MAX_RETRIES = 2;
const RETRYABLE_STATUS = new Set([408, 429]);

function shouldRetry(failureCount: number, error: unknown): boolean {
  if (failureCount >= MAX_RETRIES || !(error instanceof HttpError)) {
    return false;
  }

  const { kind, status } = error.apiError;

  if (kind === "network" || kind === "timeout") {
    return true;
  }

  return status !== null && (status >= 500 || RETRYABLE_STATUS.has(status));
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      gcTime: 5 * 60_000,
      retry: shouldRetry,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: false,
    },
  },
});
