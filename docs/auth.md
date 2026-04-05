# Authentication Standards

## Provider: Clerk

**This app uses [Clerk](https://clerk.com) for authentication — do NOT use NextAuth, Auth.js, or any other auth library.**

- Do not import from `next-auth`, `@auth/core`, or `@/auth`
- All auth imports come from `@clerk/nextjs/server` (server-side) or `@clerk/nextjs` (client-side)

## Getting the Current User

### In Server Components (standard pattern)

Use `auth()` from `@clerk/nextjs/server` to retrieve the current user's ID:

```tsx
import { auth } from "@clerk/nextjs/server";

export default async function SomePage() {
  const { userId } = await auth();
  // userId is string | null — assert with ! only if the route is protected
}
```

### In Client Components

Use the `useAuth` or `useUser` hooks from `@clerk/nextjs`:

```tsx
"use client";
import { useAuth } from "@clerk/nextjs";

export function SomeClientComponent() {
  const { userId } = useAuth();
}
```

## Route Protection

Protect routes via Clerk's middleware (`middleware.ts` at the project root), not inside individual pages.

- Do NOT manually redirect unauthenticated users inside page components
- Configure `clerkMiddleware` with a `matcher` to protect routes centrally

```ts
// middleware.ts
import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
```

## Data Isolation

Never trust a `userId` from URL params, query strings, or request bodies. Always derive `userId` from the Clerk session:

```tsx
// CORRECT
const { userId } = await auth();
const workouts = await getWorkoutsForUser(userId!);

// WRONG — userId comes from untrusted input
const workouts = await getWorkoutsForUser(params.userId);
```

See `docs/data-fetching.md` for the full data isolation requirements.
