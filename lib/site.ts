import { artists } from '@/data/artists'

/**
 * The site's public address. Used for canonical URLs, social share previews,
 * the sitemap and Google's business info. Change it here if the domain changes.
 */
export const SITE_URL = 'https://www.tattoos44thstreet.com'

/** Counts come from data/artists.ts, so adding or removing an artist updates the copy everywhere. */
export const tattooArtistCount = artists.filter((a) => a.role !== 'Piercer').length
export const hasPiercer = artists.some((a) => a.role === 'Piercer')

const WORDS = [
  'zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen',
  'nineteen', 'twenty',
]

/** "eleven" for 11; falls back to digits past twenty. */
export function numberWord(n: number): string {
  return WORDS[n] ?? String(n)
}

/** Styles the current roster actually covers, for page descriptions. */
export const STYLE_SUMMARY = 'traditional, black & grey realism, neo-traditional, fine line, illustrative & more'
