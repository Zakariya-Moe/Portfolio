# Portfolio

A production-ready portfolio site built with Next.js 15 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Highlights

- **Typed data layer** — all content lives in `/data`, never hardcoded into components
- **Strict TypeScript** — no escape hatches
- **Dark mode** — system-aware, toggleable, zero flash on load
- **Command palette** — `⌘K` / `Ctrl+K` from anywhere
- **Contact form** — Resend-backed with Zod validation
- **Accessible by default** — skip links, focus rings, reduced-motion support, semantic structure
- **Deployable to Vercel** — zero config

## Stack

- Next.js 15 · React 19 · TypeScript (strict)
- Tailwind CSS with custom design tokens via CSS variables
- Framer Motion for page / scroll animations
- Resend for transactional email
- Zod for runtime validation
- Lucide for icons

## Getting started

```bash
# 1. Install
npm install

# 2. Configure environment
cp .env.example .env.local
# Fill in RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL

# 3. Run
npm run dev
```

Open [localhost:3000](http://localhost:3000).

## Architecture

```
app/                  Routes (App Router)
  layout.tsx          Root layout: fonts, metadata, global chrome
  page.tsx            Home (composes sections)
  projects/           Projects index + dynamic [slug] case studies
  api/contact/        Resend-backed POST endpoint
  sitemap.ts          Generated sitemap
  robots.ts           Generated robots.txt
  not-found.tsx       404 page

components/
  ui/                 Primitives (Button, Container, Heading, ...)
  layout/             Navbar, Footer, CommandPalette
  sections/           Page sections (Hero, About, Skills, ...)
  animations/         Reveal, StaggerChildren, ScrollProgress

lib/
  constants.ts        Site metadata, nav, socials
  utils.ts            cn(), formatters
  validation.ts       Zod schemas

data/                 Typed content (projects, skills)
types/                Shared TypeScript types
hooks/                useTheme, useScroll
styles/               globals.css
```

## Customization

- **Personal content** — edit `lib/constants.ts`, `data/projects.ts`, `data/skills.ts`
- **Colors** — adjust CSS variables in `styles/globals.css` (`--paper`, `--ink`, `--accent`, ...)
- **Typography** — swap fonts in `app/layout.tsx` (currently Fraunces + Geist + JetBrains Mono)

## Deployment

Push to GitHub, import into Vercel. Add env vars in project settings. Done.

For the contact form to work in production:

1. Create a [Resend](https://resend.com) account and verify a sending domain
2. Generate an API key
3. Add `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL` to Vercel env vars

## Scripts

```bash
npm run dev          # dev server
npm run build        # production build
npm run start        # serve production build
npm run lint         # lint
npm run type-check   # strict type check (no emit)
```
