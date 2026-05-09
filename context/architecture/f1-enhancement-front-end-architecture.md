# Front-end architecture: f1-enhancement theme + animations

## 1) High-level app flow

### Routing
- `client/src/App.tsx` defines routes.
- The app uses nested routes so most user-facing pages render inside:
  - `client/src/components/Layout.tsx`

### Shared layout
`client/src/components/Layout.tsx` renders:
1. `Header`
2. `main` with `Outlet`
3. `Footer`

This architecture is ideal for theme work because the most visible site chrome is centralized.

## 2) Theme architecture (red + black)

### Tailwind token strategy
- The project defines color palettes in `client/tailwind.config.js`:
  - `colors.primary` (accent)
  - `colors.surface` (background / greys)
- The “red + black” identity was achieved primarily by:
  - overriding `colors.primary` to a red palette

### Component responsibilities
- `Header.tsx`
  - Uses dark background + primary red accent line
  - Ensures link/search/dropdown readability
- `Footer.tsx`
  - Uses dark footer gradient background
  - Updates link list (added `Wishlist`) and ensures social links are real URLs

### Why not a separate theme engine?
- A theme switcher (light/dark, red/black) would require a CSS variable or conditional class approach.
- For this request, “theme = red/black” was treated as a default visual skin, so changing tokens + component chrome was the fastest.

## 3) Animation architecture

### Tailwind config animations
- `client/tailwind.config.js` defines keyframes and named animation utilities:
  - `fade-in-up`, `float`, `shimmer`, `glow-pulse`, etc.

### Global animation utilities
- `client/src/index.css` provides extra utility classes and reduced-motion behavior.

### Usage pattern in pages/components
- Pages (like `Home.tsx`) use `animate-fade-in-up` and stagger delays on:
  - section headings
  - cards
  - CTA blocks

## 4) Documentation architecture
- Feedback and implementation notes are separated into:
  - `context/feedbacks/` (user requirements and step progress)
  - `context/analysis/` (what happened and why)
  - `context/architecture/` (how the code is structured conceptually)
  - `context/discussion/` (decisions, trade-offs, open questions)
  - `context/lesson/` (what we learned)
  - `context/plans/` (next improvements)
  - `context/resources/` (helpful references)

