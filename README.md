# CLIX

A modern, responsive SaaS-style landing page built with Next.js and React. Single-page layout with smooth scrolling, a loading state, and a polished UI you can customize and extend.

## What’s inside

- **Next.js 14** (App Router) with **React 18** and **TypeScript**
- **SASS modules** for scoped, maintainable styles
- **Google Fonts** (Inter & Poppins) via `next/font`
- Reusable **sections**: Hero, Features, Pricing, FAQ, Testimonials, Download, Footer
- **Scroll-aware header**, **mobile menu** with scroll lock, and **initial loader**
- Optional **Gulp** pipeline for a static Pug/Sass build (`npm run static`)

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port shown in the terminal). The page hot-reloads as you edit.

### Scripts

| Command        | Description                    |
|----------------|--------------------------------|
| `npm run dev`  | Start Next.js dev server       |
| `npm run build`| Production build               |
| `npm run start`| Run production build locally   |
| `npm run static` | Gulp build (Pug/Sass → `build/`) |

## Project structure

- **`app/`** — Next.js App Router: `layout.tsx`, `page.tsx`, global styles
- **`components/`** — React components (Header, Hero, Features, Pricing, FAQ, Testimonials, Download, Footer, Loader, etc.)
- **`constants/`** — Copy and config (navigation, pricing, testimonials, FAQ, features)
- **`styles/`** — Shared SASS (variables, reset, helpers)
- **`public/images/`** — Static assets (logo, images)

Edit **`app/page.tsx`** to change the section order or content. Tweak **`constants/`** for nav links, pricing plans, and FAQ. Styles live next to each component in **`components/*/*.module.sass`** and in **`styles/`**.

## Deploy

Build and run the production bundle:

```bash
npm run build
npm run start
```

Or deploy to [Vercel](https://vercel.com) by importing the repo; the default build command and output directory work as-is.

## Tech stack

Next.js · React · TypeScript · SASS · next/font · react-scroll · react-countup · react-slidedown
