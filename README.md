# Shyam Vithlani — Portfolio Website

A premium, Apple-inspired personal portfolio built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion (micro-animations)
- Lucide React (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
src/
  app/
    layout.tsx      → Root layout, metadata, font loading
    page.tsx        → Assembles all sections
    globals.css      → Design tokens (colors, fonts) + base resets
    robots.ts         → SEO robots.txt
    icon.svg          → Favicon
  components/
    Navigation.tsx   → Sticky nav, smooth scroll, mobile menu
    Hero.tsx         → Name, title, tagline, portrait placeholder
    About.tsx        → About paragraph + experience timeline
    Work.tsx         → Featured work project cards
    Skills.tsx       → Skills & software chips
    Contact.tsx      → Email, resume download, LinkedIn
    Footer.tsx       → Minimal footer
  data/
    profile.ts       → SINGLE SOURCE OF TRUTH for all CV content
public/
  Shyam_Vithlani_Resume.pdf  → Downloadable resume (wired to Contact button)
```

## Editing Content

All text content (experience, skills, projects, contact info) lives in
**`src/data/profile.ts`**. Edit that one file to update the site — no need
to touch component code for content changes.

## Adding Your Portrait

The hero section has a placeholder frame reserved for a portrait, as requested.
To add your photo:

1. Drop your image into `public/` (e.g. `public/portrait.jpg`).
2. In `src/components/Hero.tsx`, replace the placeholder `<div>` content
   inside the portrait frame with a Next.js `<Image>` component:

```tsx
import Image from "next/image";

<Image
  src="/portrait.jpg"
  alt="Shyam Vithlani"
  fill
  className="object-cover"
  priority
/>
```

Keep the parent `rounded-[28px]` frame — just swap what's inside it.

## Adding Real Project Links

The CV lists three work-link labels — **Showreel**, **Promos**, **YouTube** —
without resolvable URLs in the text extracted from the PDF. The cards are
built and styled, but the "Watch Project" buttons are inert placeholders
until real URLs are supplied.

To activate them, open `src/data/profile.ts` and set the `href` field on
each project:

```ts
export const projects: Project[] = [
  { title: "Showreel", description: "...", href: "https://your-real-link.com" },
  ...
];
```

## Adding LinkedIn

`profile.linkedin` is currently `null` (not present in the CV). Set it to
your LinkedIn URL in `src/data/profile.ts` and the Contact button will
appear automatically.

## Design System

| Token             | Value       |
|--------------------|-------------|
| Background          | `#FFFFFF`  |
| Primary text        | `#111111`  |
| Secondary text      | `#6E6E73`  |
| Border              | `#EAEAEA`  |
| Accent              | Black only |
| Display font        | SF Pro Display → Inter → system-ui |
| Body font           | Inter → system-ui |

## Build for Production

```bash
npm run build
npm run start
```

## Deploying

This is a standard Next.js app — deploy to Vercel, Netlify, or any Node
host. On Vercel: push to a Git repo and import the project, zero config
needed.
