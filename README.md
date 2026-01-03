# Next.js + Hono + Clerk + Drizzle + Neon + TanStack Query Starter

A modern full-stack starter combining **Hono** (lightweight REST API) with **Clerk** (managed auth).

## Learning Through Git History

Each commit represents a step:

```bash
git log --oneline --reverse  # See all steps
git show <commit-hash>        # View step details
```

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [Next.js 15](https://nextjs.org/) | React framework |
| [Hono](https://hono.dev/) | Lightweight REST API |
| [Clerk](https://clerk.com/) | Managed authentication |
| [Drizzle ORM](https://orm.drizzle.team/) | Type-safe database |
| [Neon](https://neon.tech/) | Serverless Postgres |
| [TanStack Query](https://tanstack.com/query) | Data fetching |

## Why Hono + Clerk?

**Best of both worlds:**

| Hono Benefits | Clerk Benefits |
|---------------|----------------|
| Lightweight (~14kb) | Pre-built UI components |
| REST-style routes | OAuth in dashboard |
| Edge-optimized | No local user tables |
| Simple mental model | Managed sessions |

## Getting Started

1. Clone and install:
   ```bash
   git clone <repo-url>
   npm install
   ```

2. Configure Clerk at [dashboard.clerk.com](https://dashboard.clerk.com)

3. Set up environment:
   ```bash
   cp .env.example .env.local
   ```

4. Push schema and run:
   ```bash
   npm run db:push
   npm run dev
   ```

## Project Structure

```
src/
├── app/
│   ├── api/[[...route]]/  # Hono catch-all
│   ├── sign-in/[[...sign-in]]/
│   ├── sign-up/[[...sign-up]]/
│   └── page.tsx
├── components/
│   ├── header.tsx         # Clerk components
│   └── providers.tsx
├── lib/
│   ├── api/client.ts
│   └── db/
└── middleware.ts          # Clerk protection
```

## Tutorial Steps

| Step | Description |
|------|-------------|
| 1 | Environment variables (Clerk keys) |
| 2 | Next.js + Tailwind + shadcn/ui |
| 3 | Install dependencies |
| 4 | Drizzle schema (app tables only) |
| 5 | Clerk middleware |
| 6 | Hono API with Clerk auth |
| 7 | Providers (ClerkProvider) |
| 8 | Sign-in/sign-up pages |
| 9 | Home page |
| 10 | Documentation |

## License

MIT
