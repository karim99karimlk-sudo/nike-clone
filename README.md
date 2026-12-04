# Nike & Jordan Storefront Clone

A dark-mode front-end e-commerce student portfolio project inspired by Nike.com and Jordan Brand, built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Router**, and **Vite**.

## Features

- **Full-Bleed Editorial Hero (`HeroBanner`)** — Responsive full-screen desktop / 80vh mobile hero featuring local `.avif` campaign imagery and a one-time dismissible scroll indicator.
- **Reusable Horizontal Carousels (`CarouselSection`)** — Powers both **SHOP BY SPORT** and **TOP PICKS FROM JORDAN** with scroll-snap, `ResizeObserver`-aware circular arrow buttons, and aligned wide-viewport left padding.
- **Dynamic Product Detail Page (`/product/:id`)** — Displays clicked sneaker details with an interactive US size grid, add/remove quantity controls, live in-bag controls, favorites toggle, and related recommendations.
- **Live Search & Dedicated Search Page (`/search`)** — Instant header autocomplete dropdown with product thumbnails plus a full `/search?q=` results page.
- **Multi-Page Collections & Wishlist** — Dedicated routes for `/jordan`, `/nikeskims`, `/sportswear`, `/gifts`, `/favorites`, and a custom `*` 404 page.
- **Complete Bag, Checkout & Orders Flow (`/checkout`, `/orders`)** — Persistent `localStorage` state for cart, orders, and favorites, field-level checkout validation, free shipping threshold (\$150+), student promo code **`NIKE20`** (20% off), and order tracking with progress bars and "Buy Again".
- **Accessibility & Deployment Ready** — `Escape`-key closing and body scroll lock for the mobile drawer, semantic landmarks, and `vercel.json` SPA rewrites.

## Routes

| Path | Description |
| --- | --- |
| `/` | Home storefront (Hero, Shop by Sport, Top Picks from Jordan, Member Banner) |
| `/jordan` | Jordan Brand showcase & filterable footwear collection |
| `/nikeskims` | NikeSKIMS curated capsule collection |
| `/sportswear` | Nike Sportswear collection |
| `/gifts` | Curated gift guide |
| `/product/:id` | Dynamic product detail page with size & quantity controls |
| `/search` | Search catalog page (`?q=`) |
| `/favorites` | Persistent saved favorites wishlist |
| `/checkout` | Shopping bag, delivery form with validation, promo code `NIKE20`, and order summary |
| `/orders` | Order confirmation banner, status filtering, shipment progress bar, and Buy Again |

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8** + **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Lucide React** icons
- **Vitest** + **React Testing Library**

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run unit tests
npm test

# Type-check and build for production
npm run build
```
