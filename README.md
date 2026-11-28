# Wellness Landing

A clean, minimal landing page for a health & wellness / telehealth e-commerce brand, built with **React, Vite, TypeScript, Tailwind CSS and shadcn/ui**.

It showcases treatments (weight loss, strength, anti-aging, hair growth, mood) with an auto-scrolling hero, product grid, carousel, FAQ and newsletter footer. Everything is driven by design tokens, so it is easy to rebrand.

![Desktop preview of the landing page](./screenshot-desktop.png)

---

## Features

- **Fully responsive**, mobile-first layout with no horizontal scrolling on phones
- **Design tokens** — every colour is an HSL CSS variable; pills everywhere via `--radius: 9999px`
- **Reusable gradient-border button** with an animated rainbow border on hover
- **Animated hero marquee**: two vertical image columns scrolling in opposite directions, with fade edges
- **Touch-friendly carousel** with scroll-snap, chevron buttons and pagination dots kept in sync
- **Accessible FAQ** accordion built on Radix UI (keyboard and screen-reader friendly)
- **Product routes** — every "Get Started" button links to `/product/{handle}`
- **Respects reduced motion** — the marquee stops for users who prefer less animation
- **No external assets** — product art is local SVG, system fonts only

## Page sections

| # | Section | What it contains |
|---|---------|------------------|
| 1 | **Navbar** | Sticky bar with logo, category links, "Get started" and a gradient "Login" button |
| 2 | **Hero** | Rating badge, headline, 3 feature points, price row, "Is This Right for You?" card, dual image marquee |
| 3 | **Products grid** | "Our Meds" — 3-column grid of product cards with price and gradient CTA |
| 4 | **Weight loss** | Personalised-plan pitch with icon bullets, two CTAs and a disclaimer |
| 5 | **Product carousel** | Large featured card + horizontal carousel of product cards |
| 6 | **Science & nature** | Six feature badges (cruelty free, plant based, lab tested…) |
| 7 | **FAQ** | Five expandable questions about the program, insurance, pricing and plans |
| 8 | **Health guide** | Four guide cards with category pills |
| 9 | **Footer** | Email signup, link columns, social icons, trust badges, legal disclaimer |

## Tech stack

- [React 18](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite 5](https://vitejs.dev) for dev server and builds
- [Tailwind CSS 3](https://tailwindcss.com) + `tailwindcss-animate`
- [shadcn/ui](https://ui.shadcn.com) patterns on [Radix UI](https://www.radix-ui.com) primitives
- [lucide-react](https://lucide.dev) icons
- [React Router 6](https://reactrouter.com) for the product pages

## Getting started

Requires **Node.js 18+**.

```bash
git clone https://github.com/aamershahzad2/wellness-landing.git
cd wellness-landing
npm install
npm run dev
```

Then open http://localhost:5173.

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Serve the production build locally |

## Project structure

```
wellness-landing/
├── public/images/
│   ├── products/          # Product artwork (SVG)
│   └── guides/            # Health-guide card images (SVG)
├── src/
│   ├── components/
│   │   ├── ui/            # button, input, accordion, gradient-button
│   │   ├── sections/      # Navbar, Hero, ProductsGrid, WeightLoss, ProductCarousel,
│   │   │                  # ScienceNature, FAQ, HealthGuide, Footer
│   │   └── Logo.tsx
│   ├── data/products.ts   # Product catalogue (title, price, image, handle…)
│   ├── lib/utils.ts       # cn() class-name helper
│   ├── pages/             # Home and Product pages
│   ├── App.tsx            # Layout and routes
│   └── index.css          # Design tokens (CSS variables)
├── tailwind.config.ts     # Token mapping and animations (marquee, gradient)
└── components.json        # shadcn/ui configuration
```

## Customising

### Brand colours and radius

Edit the variables in `src/index.css`. Values are HSL without the `hsl()` wrapper:

```css
:root {
  --background: 0 0% 98%;   /* near-white page */
  --foreground: 11 6% 11%;  /* near-black text */
  --primary: 11 6% 11%;     /* solid buttons */
  --radius: 9999px;         /* fully rounded */
}
```

### Products

Add, remove or edit items in `src/data/products.ts`. Each product needs a unique `handle` (used in its URL), a `title`, `price`, `category`, `image` and `description`. To use real photos, put them in `public/images/products/` and update the `image` paths.

### Gradient button

Use it anywhere, as a button or (with `asChild`) as a link:

```tsx
import { GradientButton } from "@/components/ui/gradient-button";

<GradientButton>Learn more</GradientButton>

<GradientButton asChild size="lg" wrapperClassName="w-full">
  <Link to="/product/compounded-semaglutide">Get Started</Link>
</GradientButton>
```

The gradient colours live in `src/components/ui/gradient-button.tsx`.

### Copy

Section text lives inside each file in `src/components/sections/`. FAQ questions and answers are an array at the top of `FAQ.tsx`.

## Deployment

The build output is a static site in `dist/`, so it can be hosted on Vercel, Netlify, Cloudflare Pages, GitHub Pages and similar. Because product pages use client-side routing, configure your host to serve `index.html` for unknown paths (an SPA rewrite).

## Notes

- All product names, prices, reviews and medical copy are **placeholder content** for demonstration only. They are not medical advice.
- The newsletter form shows a confirmation message but does not send data anywhere yet. Connect it to your email provider before going live.
