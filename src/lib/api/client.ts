/**
 * API CLIENT - Type-safe fetch wrapper for Hono + Clerk
 *
 * WHY: Provide typed interface for API calls.
 *
 * WHAT: Fetch wrapper with response types.
 */

// Response types
export interface HealthResponse {
  status: string;
  timestamp: string;
  message: string;
}

export interface UserResponse {
  id: string;
  firstName: string | null;
  lastName: string | null;
  fullName: string | null;
  email: string | null;
  imageUrl: string;
}

export interface ErrorResponse {
  error: string;
}

// API client
export const api = {
  health: async (): Promise<HealthResponse> => {
    const res = await fetch("/api/health");
    return res.json();
  },

  user: {
    me: async (): Promise<UserResponse | null> => {
      const res = await fetch("/api/user/me");
      if (!res.ok) return null;
      return res.json();
    },
  },
};
