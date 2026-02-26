# 44th Street Tattoo — Agent Memory

## Project Stack
- Next.js 16.1.6 (App Router, Turbopack)
- React 19 / React DOM 19
- Tailwind CSS v4 with @tailwindcss/postcss
- TypeScript 5
- No external UI library (no shadcn/ui — dark custom design system)

## Path Alias
`@/` maps to project root (confirmed in tsconfig.json `paths`).

## Font Setup
- Inter: `--font-inter` CSS variable via `next/font/google`
- Playfair Display: `--font-playfair` CSS variable, `style: ['normal', 'italic']`
- Applied as CSS variables on `<html>` element in `app/layout.tsx`
- Used inline via `style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}` in components (Tailwind v4 doesn't resolve `font-[var(--font-inter)]` utility reliably without explicit `@theme` font registration)

## Design System
- Dark-only site — no `prefers-color-scheme` media query
- Color tokens defined in `@theme inline {}` in `globals.css`
- Core palette: bg #0A0A0A, surface #1A1A1A, secondary #111111, text #F5F5F5 / #A3A3A3 / #6B6B6B, border #2A2A2A/#444444
- Use inline hex values in Tailwind classes (e.g. `bg-[#0A0A0A]`) for reliability in Tailwind v4

## Rendering Strategy
- NavBar: `'use client'` (scroll listener + menu open state)
- HeroSection: `'use client'` (entrance animation timeouts)
- All other components: Server Components (no directive)
- All pages: statically prerendered (no dynamic data)

## Key File Paths
- `data/artists.ts` — all 13 artist records (Artist interface + artists array)
- `components/NavBar.tsx` — sticky, transparent→frosted scroll transition, mobile overlay menu
- `components/HeroSection.tsx` — full-viewport hero with staggered CSS entrance animations
- `components/ArtistCard.tsx` — `aspect-[3/4]` photo with `fill`, grayscale hover effect
- `components/TravisBarkerFeature.tsx` — quote section with verify-before-launch comment
- `components/ServiceSection.tsx` — tattoo + piercing two-col grid
- `components/ContactSection.tsx` — info col (5/12) + Google Maps iframe (7/12)
- `components/Footer.tsx` — 3-col grid, logo + tagline, address, social icons
- `components/icons/` — Instagram, Facebook, ChevronDown, ArrowRight (inline SVG, no library)

## Public Assets (all in /public)
Artist photos: chavez_edited-2.jpg, angel_edited.jpg, jeff_edited.jpg, rudy_edited.jpg, sean_edited.jpg, kitty_edited.jpg, vista_edited.jpg, samm_edited.jpg, bruin.jpeg, dalton_edited.jpg, wolf.jpeg, carley.jpeg, jalise_edited.jpg
Team photo: full_team.jpeg
Logos: logo_white.png, logo_black.png

## Tailwind v4 Notes
- Arbitrary values use standard bracket notation: `bg-[#0A0A0A]`, `text-[13px]`, `tracking-[0.1em]`
- CSS variables in `@theme inline {}` are available as design tokens but inline hex is more reliable for one-offs
- `font-[var(--font-inter)]` as Tailwind utility does NOT work reliably — use inline style attribute instead
- `aspect-[3/4]` for portrait card images works correctly
