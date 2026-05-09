# Lessons learned (from f1-enhancement implementation)

## 1) Tailwind `@apply` vs generated utilities
We hit a build error when using `hover:shadow-premium` inside `@apply`:

- Tailwind generates classes it can see in configured `content` paths.
- Since `shadow-premium` was only defined indirectly for CSS `@apply`, it wasn’t generated as a real utility class.

Fix used:
- Prefer using Tailwind’s built-in shadow utilities in `@apply` (or define custom utilities in Tailwind’s `extend` section in `tailwind.config.js`).

## 2) Centralized layout simplifies “theme” work
Because `Layout.tsx` is the wrapper for:
- header
- footer
- and shared page chrome

theme changes are much faster and more consistent when they live in `Header.tsx` and `Footer.tsx`.

## 3) Keep feedback docs together
Instead of leaving “generated feedback” files across `client/src/…`, moving them into:
- `context/feedbacks/`

keeps the repo clean and makes progress review easier.

