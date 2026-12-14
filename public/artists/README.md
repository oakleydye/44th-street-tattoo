# Artist work galleries

Each folder here is one artist's "Work" gallery, named by their slug in `data/artists.ts`.
Every image in a folder shows up on that artist's page automatically; there's nothing to edit in code.

## Adding or changing photos

1. Drop photos into the artist's folder, e.g. `public/artists/kitty/`.
2. Run `npm run gallery`. This converts iPhone HEIC photos to JPG and shrinks anything over
   2000px. Untouched originals are kept in `.gallery-originals/` (not committed).
3. Commit and deploy.

- **Order:** photos are sorted by filename, so name them `01.jpg`, `02.jpg`, ... to control order.
- **How many:** 12–16 per artist looks best (the grid is 4 across on desktop).
- **Shape:** tiles are 4:5 portrait (Instagram's portrait size). Other shapes are center-cropped.
- **Formats:** jpg, jpeg, png, webp, avif.
- **Removing a photo:** delete the file.

If a folder is empty, the page shows "Coming Soon" tiles and the link to the artist's Instagram.
