/**
 * HOME CONTENT - Client-side with Hono API + Clerk
 */

"use client";

import { useUser, SignedIn, SignedOut } from "@clerk/nextjs";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api/client";

export function HomeContent() {
  const { user, isLoaded } = useUser();

  // Fetch via Hono API
  const { data: apiUser, isLoading } = useQuery({
    queryKey: ["user", "me"],
    queryFn: () => api.user.me(),
    enabled: isLoaded && !!user,
  });

  const { data: health } = useQuery({
    queryKey: ["health"],
    queryFn: () => api.health(),
  });

  return (
    <section className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold">Client-Side Demo</h2>
        <p className="text-muted-foreground">
          Hono API with Clerk authentication.
        </p>
      </div>

      {health && (
        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-4 font-semibold">API Health Check</h3>
          <pre className="overflow-x-auto rounded bg-muted p-4 text-sm">
            {JSON.stringify(health, null, 2)}
          </pre>
        </div>
      )}

      <SignedOut>
        <div className="rounded-lg border bg-card p-6">
          <p className="text-muted-foreground">
            Sign in to see your user data from the Hono API.
          </p>
        </div>
      </SignedOut>

      <SignedIn>
        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-4 font-semibold">Your Data (via Hono API)</h3>
          {isLoading || !isLoaded ? (
            <div className="space-y-2">
              <div className="h-4 w-32 animate-pulse rounded bg-muted" />
              <div className="h-4 w-48 animate-pulse rounded bg-muted" />
            </div>
          ) : apiUser ? (
            <dl className="space-y-2">
              <div>
                <dt className="text-sm font-medium text-muted-foreground">ID</dt>
                <dd className="font-mono text-sm">{apiUser.id}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Name</dt>
                <dd>{apiUser.fullName ?? "Not set"}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-muted-foreground">Email</dt>
                <dd>{apiUser.email ?? "Not set"}</dd>
              </div>
            </dl>
          ) : (
            <p className="text-muted-foreground">No user data found.</p>
          )}
        </div>

        <div className="rounded-lg border bg-card p-6">
          <h3 className="mb-4 font-semibold">Tech Stack</h3>
          <ul className="grid gap-2 sm:grid-cols-2">
            {[
              { name: "Next.js 15", desc: "React framework" },
              { name: "Hono", desc: "Lightweight API" },
              { name: "Clerk", desc: "Managed auth" },
              { name: "Drizzle", desc: "Database ORM" },
              { name: "Neon", desc: "Serverless Postgres" },
              { name: "TanStack Query", desc: "Data fetching" },
            ].map((tech) => (
              <li key={tech.name} className="flex items-start gap-2">
                <span className="font-medium">{tech.name}</span>
                <span className="text-muted-foreground">- {tech.desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </SignedIn>
    </section>
  );
}
