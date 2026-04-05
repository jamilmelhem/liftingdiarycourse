# Data Fetching Standards

## CRITICAL: Server Components Only

**All data fetching MUST be done exclusively via React Server Components.**

- Do NOT fetch data in route handlers (`route.ts` files)
- Do NOT fetch data in client components (`"use client"`)
- Do NOT use `useEffect`, `fetch`, `SWR`, `React Query`, or any client-side fetching pattern
- Do NOT create API endpoints for the purpose of fetching data for the UI

Data flows in one direction: database → `/data` helper → Server Component → rendered HTML.

## Database Queries: `/data` Directory

All database queries must be implemented as helper functions inside the `/data` directory.

- Every query lives in `/data` — never inline a query in a page or component
- Helper functions MUST use **Drizzle ORM** — do NOT write raw SQL under any circumstances
- Name helper files by domain (e.g., `data/workouts.ts`, `data/exercises.ts`)

### Example

```ts
// data/workouts.ts
import { db } from "@/db";
import { workouts } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function getWorkoutsForUser(userId: string) {
  return db.select().from(workouts).where(eq(workouts.userId, userId));
}
```

```tsx
// app/dashboard/page.tsx (Server Component)
import { getWorkoutsForUser } from "@/data/workouts";
import { auth } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();
  const workouts = await getWorkoutsForUser(session.user.id);
  // ...
}
```

## Data Isolation: Users May Only Access Their Own Data

This is a strict security requirement. Every query that returns user-owned data **MUST** filter by the authenticated user's ID.

- Always resolve the current user's ID from the session inside the Server Component and pass it to the `/data` helper
- Every `/data` helper that touches user-owned data **must** accept a `userId` parameter and apply a `where` clause filtering to that user
- Never fetch all rows and filter in application code — filter at the query level
- Never trust a `userId` from URL params, query strings, or request bodies — always derive it from the authenticated session

### Wrong

```ts
// WRONG: returns data for any userId passed in from the client
export async function getWorkout(workoutId: string) {
  return db.select().from(workouts).where(eq(workouts.id, workoutId));
}
```

### Correct

```ts
// CORRECT: always scope to the authenticated user
export async function getWorkout(workoutId: string, userId: string) {
  return db
    .select()
    .from(workouts)
    .where(and(eq(workouts.id, workoutId), eq(workouts.userId, userId)));
}
```

Always call this from a Server Component that resolves `userId` from the session — never from user-supplied input.
