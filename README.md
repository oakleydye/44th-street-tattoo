# 44th Street Tattoo

Website for 44th Street Tattoo in Logan, Utah. Built with Next.js; every page is generated as static HTML.

## Running it

```bash
npm install
npm run dev      # local preview at http://localhost:3000
npm run build    # production build
```

## Common updates

| To change | Edit |
| --- | --- |
| Add, remove or edit an artist (name, photo, Instagram, specialty, bios) | `data/artists.ts` |
| An artist's work gallery | Drop photos in `public/artists/<slug>/`, then `npm run gallery` (see `public/artists/README.md`) |
| The site's domain (canonical URLs, sitemap, social previews) | `SITE_URL` in `lib/site.ts` |
| Hours, phone, address | `components/Footer.tsx`, `components/ContactSection.tsx`, `components/JsonLd.tsx`, page metadata in `app/` |

Artist counts in the page copy ("11 artists") come from `data/artists.ts`, so they update on their own.
