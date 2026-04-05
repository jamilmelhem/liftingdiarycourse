# UI Coding Standards

## Component Library

**Only shadcn/ui components may be used for UI in this project.**

- Do not create custom components. If a UI element is needed, find the appropriate shadcn/ui component.
- Install missing shadcn/ui components via `npx shadcn@latest add <component>`.
- Do not wrap shadcn/ui components in custom wrapper components.
- Compose complex UI by combining existing shadcn/ui primitives directly in page/route files.

## Date Formatting

Use `date-fns` for all date formatting. Dates must follow this format:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2026
4th Jun 2024
```

Use the `do MMM yyyy` format string with `date-fns/format`:

```ts
import { format } from "date-fns";

format(date, "do MMM yyyy"); // → "1st Sep 2025"
```
