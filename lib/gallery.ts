import fs from 'node:fs'
import path from 'node:path'

const IMAGE_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])

/**
 * Returns the work photos for an artist, read from /public/artists/[slug]/.
 *
 * Drop image files into that folder and they show up on the artist's page.
 * They're ordered by filename, so prefix them to control the order
 * (01.jpg, 02.jpg, ...). Run `npm run gallery` first to convert iPhone
 * HEIC photos and shrink oversized images.
 */
export function getGallery(slug: string): string[] {
  const dir = path.join(process.cwd(), 'public', 'artists', slug)
  if (!fs.existsSync(dir)) return []

  return fs
    .readdirSync(dir)
    .filter((file) => !file.startsWith('.') && IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }))
    .map((file) => `/artists/${slug}/${encodeURIComponent(file)}`)
}
