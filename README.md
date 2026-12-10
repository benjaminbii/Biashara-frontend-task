# Biashara Softwares: Frontend Task

Hero and pricing sections built with React, TypeScript and Tailwind CSS, matching
the 390 / 768 / 1280 px designs.

**Live site:** https://biashara-frontend-task-three.vercel.app/

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check (tsc) + production build
npm run lint     # ESLint, including jsx-a11y accessibility rules
```

## Structure

```
src/
  components/
    layout/    Header, MobileMenu, Container
    hero/      Hero, HeroVisual
    pricing/   Pricing, PricingCard, BillingToggle
    ui/        Button, Badge, Icons
  data/        plans.ts, navLinks.ts, hero.ts   (content, kept out of JSX)
  types/       pricing.ts, nav.ts
  utils/       formatPrice.ts, cn.ts
```

## Decisions

- **One card component, data-driven.** The three packages are objects in
  `data/plans.ts` rendered by a single `PricingCard`. `Plan` is a discriminated
  union (`fixed` | `custom`), so only fixed plans can have prices and TypeScript
  enforces it.
- **Billing toggle state lives in `Pricing`**, the nearest common parent of the toggle
  and the cards. The toggle is a controlled component, so it cannot drift out of sync.
- **Accessible mobile menu.** Real `<button>` with `aria-expanded` / `aria-controls`;
  closes on Escape (focus returns to the button), on link click, and when the window
  grows to desktop width.
- **Semantic HTML.** One `<h1>`, landmarks (`header`, `nav`, `main`, labelled
  `section`s), lists for features, skip link, visible `:focus-visible` ring.
- **Design tokens** (colours, radii, font) are declared once in `src/index.css`
  and used as utilities (`bg-brand`, `text-muted`, ...). No raw hex in components.
- **Performance.** Self-hosted Inter, no icon/UI libraries (inline SVG), mascot image
  converted from PNG (515 KB) to WebP (42 KB), explicit image width/height to avoid layout shift.
- **Prices** use one cached `Intl.NumberFormat` (`en-KE`, KES) instead of string
  concatenation.

## Deploy

Push to GitHub, import the repo in Vercel or Netlify. Both detect Vite automatically
(build command `npm run build`, output directory `dist`).

## With more time

Component tests (toggle and menu behaviour), a screen-reader pass, and real
links and a contact flow for the call-to-action buttons.