/**
 * PROVIDERS - Clerk + TanStack Query
 *
 * WHY: React apps need providers for global state.
 *
 * WHAT: ClerkProvider + QueryClientProvider.
 *
 * HONO + CLERK: Even simpler than NextAuth!
 *   - No tRPC provider (using Hono)
 *   - No session prop (Clerk manages internally)
 */

"use client";

import { ClerkProvider } from "@clerk/nextjs";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 30 * 1000,
          },
        },
      })
  );

  return (
    <ClerkProvider>
      <QueryClientProvider client={queryClient}>
        {children}
      </QueryClientProvider>
    </ClerkProvider>
  );
}
