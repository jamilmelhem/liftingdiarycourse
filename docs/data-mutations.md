# Data Mutation Standards

## CRITICAL: Server Actions Only

**All data mutations MUST be done exclusively via Next.js Server Actions.**

- Do NOT mutate data in route handlers (`route.ts` files)
- Do NOT mutate data in client components (`"use client"`) directly
- Do NOT use `fetch` with POST/PUT/DELETE, `SWR` mutations, or any client-side mutation pattern
- Do NOT create API endpoints for the purpose of mutating data

## Server Actions: `actions.ts` Files

All server actions must live in colocated `actions.ts` files, placed alongside the page or route they serve.

```
src/app/dashboard/actions.ts       ← mutations for the dashboard route
src/app/workouts/[id]/actions.ts   ← mutations for the workout detail route
```

Every `actions.ts` file must begin with the `"use server"` directive:

```ts
"use server";
```

## Typed Parameters — No FormData

Server action parameters **must be explicitly typed**. Do NOT accept `FormData` as a parameter type.

### Wrong

```ts
// WRONG: untyped FormData
export async function createWorkout(formData: FormData) { ... }
```

### Correct

```ts
// CORRECT: explicit typed parameters
export async function createWorkout(name: string, date: Date) { ... }
```

## Validation: Zod Required on Every Server Action

**Every server action MUST validate its arguments using Zod before performing any database operation.**

- Define a Zod schema for each action's inputs
- Call `.parse()` or `.safeParse()` at the top of the action, before any other logic
- Never trust inputs even if they come from your own UI

### Example

```ts
"use server";

import { z } from "zod";
import { createWorkout } from "@/data/workouts";
import { auth } from "@/auth";

const CreateWorkoutSchema = z.object({
  name: z.string().min(1).max(100),
  date: z.coerce.date(),
});

export async function createWorkoutAction(name: string, date: Date) {
  const { name: validatedName, date: validatedDate } = CreateWorkoutSchema.parse({ name, date });

  const session = await auth();
  await createWorkout(validatedName, validatedDate, session.user.id);
}
```

## Database Mutations: `/data` Directory

All database write operations must be implemented as helper functions inside the `/data` directory. Server actions must never inline Drizzle ORM calls directly.

- Every mutation lives in `/data` — never inline a db call in an `actions.ts` file
- Helper functions MUST use **Drizzle ORM** — do NOT write raw SQL under any circumstances
- Name helper files by domain (e.g., `data/workouts.ts`, `data/exercises.ts`)

### Example

```ts
// data/workouts.ts
import { db } from "@/db";
import { workouts } from "@/db/schema";

export async function createWorkout(name: string, date: Date, userId: string) {
  return db.insert(workouts).values({ name, date, userId });
}

export async function deleteWorkout(workoutId: string, userId: string) {
  return db
    .delete(workouts)
    .where(and(eq(workouts.id, workoutId), eq(workouts.userId, userId)));
}
```

## Data Isolation: Always Scope Mutations to the Authenticated User

Every mutation that touches user-owned data **MUST** be scoped to the authenticated user's ID.

- Always resolve the current user's ID from the session inside the server action
- Never accept a `userId` from action parameters — always derive it from the session
- Always pass `userId` to the `/data` helper and apply it in the `where` clause (for updates/deletes)

### Wrong

```ts
// WRONG: userId comes from the client — can be spoofed
export async function deleteWorkoutAction(workoutId: string, userId: string) {
  await deleteWorkout(workoutId, userId);
}
```

### Correct

```ts
// CORRECT: userId always comes from the session
export async function deleteWorkoutAction(workoutId: string) {
  WorkoutIdSchema.parse({ workoutId });

  const session = await auth();
  await deleteWorkout(workoutId, session.user.id);
}
```

## Redirects: Client-Side Only

**Never call `redirect()` inside a server action.** When a server action is called from a client component event handler, `redirect()` throws a special error that gets swallowed and the navigation never happens.

Instead, return a value from the server action and use `useRouter` in the client component to navigate.

### Wrong

```ts
// WRONG: redirect inside server action is swallowed when called from a client event handler
export async function createWorkoutAction(name: string, date: Date) {
  // ...
  redirect("/dashboard");
}
```

### Correct

```ts
// CORRECT: return a value; let the client component redirect
export async function createWorkoutAction(name: string, date: Date) {
  // ...
  return workout.id;
}
```

```tsx
// CORRECT: redirect client-side after awaiting the action
"use client";
import { useRouter } from "next/navigation";

const router = useRouter();

async function handleSubmit() {
  await createWorkoutAction(name, date);
  router.push("/dashboard");
}
```

## Summary of Rules

| Rule | Requirement |
|---|---|
| Mutation location | Server actions in colocated `actions.ts` files only |
| `"use server"` directive | Required at the top of every `actions.ts` |
| Parameter types | Must be explicitly typed — never `FormData` |
| Input validation | Zod schema required on every server action |
| DB calls | Must go through `/data` helpers using Drizzle ORM |
| User scoping | `userId` must come from the session, never from action params |
| Redirects | Never use `redirect()` in server actions — redirect client-side with `useRouter` |
