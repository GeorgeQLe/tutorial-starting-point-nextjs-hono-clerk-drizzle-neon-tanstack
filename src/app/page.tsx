/**
 * HOME PAGE - Landing with Hono + Clerk
 */

import { currentUser } from "@clerk/nextjs/server";
import { Header } from "@/components/header";
import { HomeContent } from "./home-content";

export default async function HomePage() {
  const user = await currentUser();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <section className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight">
            {user
              ? `Welcome back, ${user.firstName ?? "User"}!`
              : "Welcome to Hono + Clerk Starter"}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            {user
              ? "Your data is fetched via the Hono API."
              : "REST API with managed authentication."}
          </p>
        </section>

        <HomeContent />
      </main>
    </div>
  );
}
