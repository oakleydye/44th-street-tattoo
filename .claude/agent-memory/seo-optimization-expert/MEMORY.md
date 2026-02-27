# 44th Street Tattoo — SEO Agent Memory

## Business Profile
- **Name:** 44th Street Tattoo
- **Address:** 84 W 100 N, Logan, UT 84321
- **Phone:** (385) 432-9864
- **Hours:** Monday–Saturday, 11am–6:30pm
- **URL:** https://44thstreettattoo.com (placeholder — not yet live)
- **Instagram:** @44thstreettattoo | https://www.instagram.com/44thstreettattoo
- **Facebook:** https://www.facebook.com/profile.php?id=61554511067119

## Services
Custom tattoos (all styles: traditional, realism, blackwork, Japanese irezumi, fine line, geometric,
neo-traditional, lettering), cover-ups, touch-ups, and professional body piercings.

## Target Audience
Primary: Local Logan, UT / Cache Valley / Utah State University (USU) audience.
Secondary: Regional Utah clients willing to travel.

## Tech Stack
- Next.js 16 (App Router, Turbopack, static prerendering)
- TypeScript
- Tailwind CSS
- Key files: app/layout.tsx, app/page.tsx, app/artists/page.tsx, app/services/page.tsx,
  app/contact/page.tsx, components/, data/artists.ts

## Primary Keyword Clusters
- `tattoo shop Logan Utah` / `tattoo studio Logan UT`
- `custom tattoos Cache Valley` / `Cache Valley tattoo`
- `tattoo near Utah State University` / `USU tattoo`
- `Japanese irezumi Utah` / `Japanese irezumi tattoo Utah`
- `fine line tattoo Logan` / `blackwork tattoo Logan`
- `professional piercing Logan Utah`

## Artists (13 total: 12 tattooers + 1 piercer)
Chavez (Owner), Angel (Color & Fine Art), Jeff (Versatile), Rudy (Japanese Irezumi),
Sean (Color & Texture), Kitty (Fine Detail), Vista (Bold & Architectural), Samm (Dark & Gothic),
Bruin (Blackwork), Dalton (Detail & Versatile), Wolf (Raw Energy), Carley (Fine Line & Ethereal),
Jalise (Professional Piercer).

## Schema Markup
- @type: TattooParlor (extends LocalBusiness)
- JSON-LD injected via /components/JsonLd.tsx in root layout body (before NavBar)
- See details.md for full field list

## SEO Decisions Made (2026-02-26)
- Metadata template: `'%s | 44th Street Tattoo — Logan, UT'` in root layout
- Canonical root: `https://44thstreettattoo.com` (set in layout alternates)
- Each page has its own alternates.canonical
- OG image: /full_team.jpeg (1400x700)
- robots.txt at /public/robots.txt — allows all, blocks /_next/ and /api/
- ArtistCard alt text pattern: `{name} — {specialty} tattoo artist at 44th Street Tattoo in Logan, Utah`
- Logo alt text: "44th Street Tattoo — Logan, Utah tattoo and piercing studio"
- ServiceSection has sr-only H2 for heading hierarchy under Services page H1
- Homepage H1 (in HeroSection client component): "LOGAN'S PREMIER TATTOO STUDIO"

## Brand Voice
Dark, minimal, craft-focused. No fluff. Short declarative sentences. All-caps headings.
Confidence without arrogance. The aesthetic: underground art elevated to fine craft.

## Content Gaps / Future Opportunities
- Individual artist pages (/artists/[slug]) — high opportunity for long-tail "tattoo artist [name] Logan UT"
- FAQ page / FAQ schema for featured snippets ("how much does a tattoo cost in Logan UT")
- Gallery/portfolio page with alt-text-rich images
- Blog/editorial content around tattoo styles for informational keyword traffic
- Google Business Profile optimization (separate from website)
- sitemap.xml (not yet created — add when domain goes live)
