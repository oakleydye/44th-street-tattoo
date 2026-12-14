import type { MetadataRoute } from 'next'
import { artists } from '@/data/artists'
import { SITE_URL } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/artists', '/services', '/contact']
  return [
    ...pages.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...artists.map((artist) => ({ url: `${SITE_URL}/artists/${artist.slug}` })),
  ]
}
