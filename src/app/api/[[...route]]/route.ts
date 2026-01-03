/**
 * HONO API ROUTES - REST-style API with Clerk Auth
 *
 * WHY: Create type-safe REST API using Hono with Clerk authentication.
 *
 * WHAT: Central API handler with Clerk auth context.
 *
 * HONO + CLERK COMBINATION:
 *   - Hono: Lightweight REST-style routes
 *   - Clerk: Managed auth via auth() function
 *
 * FUTURE: Add more routes, OpenAPI docs, rate limiting.
 */

import { Hono } from "hono";
import { handle } from "hono/vercel";
import { auth, currentUser } from "@clerk/nextjs/server";
import { db } from "@/lib/db";

// Create Hono app with base path
const app = new Hono().basePath("/api");

// =============================================================================
// MIDDLEWARE - Add Clerk auth to context
// =============================================================================

/**
 * Auth Middleware
 *
 * WHY: Make Clerk auth available to all routes.
 *
 * WHAT: Calls auth() and adds to context.
 *
 * CLERK vs NEXTAUTH:
 *   NextAuth: await auth() returns session
 *   Clerk: await auth() returns { userId, sessionId, ... }
 */
app.use("*", async (c, next) => {
  const authState = await auth();
  c.set("auth", authState);
  await next();
});

// =============================================================================
// PUBLIC ROUTES
// =============================================================================

/**
 * Health Check
 */
app.get("/health", (c) => {
  return c.json({
    status: "ok",
    timestamp: new Date().toISOString(),
    message: "Hono + Clerk API is working!",
  });
});

// =============================================================================
// USER ROUTES
// =============================================================================

/**
 * Get Current User
 *
 * WHY: Return authenticated user's data.
 *
 * WHAT: Uses Clerk's currentUser() to fetch user data.
 *
 * CLERK PATTERN:
 *   1. Check auth.userId for authentication
 *   2. Call currentUser() for full user data
 *   3. User data comes from Clerk API, not local DB
 */
app.get("/user/me", async (c) => {
  const authState = c.get("auth");

  // Check authentication
  if (!authState.userId) {
    return c.json({ error: "Unauthorized" }, 401);
  }

  // Get full user from Clerk
  const user = await currentUser();

  if (!user) {
    return c.json({ error: "User not found" }, 404);
  }

  return c.json({
    id: user.id,
    firstName: user.firstName,
    lastName: user.lastName,
    fullName: user.fullName,
    email: user.emailAddresses[0]?.emailAddress ?? null,
    imageUrl: user.imageUrl,
  });
});

// =============================================================================
// EXPORT HANDLERS
// =============================================================================

export const GET = handle(app);
export const POST = handle(app);
export const PUT = handle(app);
export const DELETE = handle(app);
export const PATCH = handle(app);

export type AppType = typeof app;
