# Routing Standards

## Route Structure

**All app routes must be nested under `/dashboard`.**

- The root route (`/`) is for unauthenticated users only (e.g., landing/sign-in page)
- Every authenticated feature lives under `src/app/dashboard/`
- Do not create top-level routes for authenticated content

```
src/app/
  page.tsx                          ← public landing / sign-in page
  dashboard/
    page.tsx                        ← /dashboard (main dashboard)
    workout/
      [workoutId]/
        page.tsx                    ← /dashboard/workout/:workoutId
```

## Route Protection

**All `/dashboard` routes must be protected via Next.js middleware — not inside page components.**

- Do NOT add auth checks, redirects, or conditional rendering inside page files to guard access
- Protection is configured once in `middleware.ts` at the project root using Clerk's `clerkMiddleware`

```ts
// middleware.ts
import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";

const isProtectedRoute = createRouteMatcher(["/dashboard(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  if (isProtectedRoute(req)) await auth.protect();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
```

Unauthenticated users who attempt to access any `/dashboard` route will be redirected to sign-in automatically by Clerk.

## Summary of Rules

| Rule | Requirement |
|---|---|
| Route namespace | All authenticated routes under `/dashboard` |
| Route protection | Middleware only — never inside page components |
| Auth provider | Clerk (`clerkMiddleware`) — not NextAuth or manual guards |
