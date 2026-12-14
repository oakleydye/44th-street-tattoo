import type { Metadata } from 'next'
import ArtistCard from '@/components/ArtistCard'
import { artists } from '@/data/artists'
import { STYLE_SUMMARY, hasPiercer, numberWord, tattooArtistCount } from '@/lib/site'

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

export const metadata: Metadata = {
  title: 'Tattoo Artists in Logan, UT | Meet Our Roster',
  description:
    `Meet ${tattooArtistCount} tattoo artists and a professional piercer at 44th Street Tattoo in Logan, UT. Every style: ${STYLE_SUMMARY}. Book today.`,
  keywords: [
    'tattoo artists Logan Utah',
    'Logan UT tattoo artist roster',
    'traditional tattoo artist Logan',
    'fine line tattoo artist Logan',
    'blackwork tattoo artist Cache Valley',
    'realism tattoo Logan UT',
    'custom tattoo artist Utah State University',
    'professional piercer Logan Utah',
    'best tattoo artist Logan',
    'Cache Valley tattoo artists',
  ],
  alternates: {
    canonical: '/artists',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/artists',
    siteName: '44th Street Tattoo',
    title: 'Tattoo Artists in Logan, UT | Meet Our Roster — 44th Street Tattoo',
    description:
      `Meet ${tattooArtistCount} tattoo artists and a professional piercer at 44th Street Tattoo in Logan, UT. Every style: ${STYLE_SUMMARY}.`,
    images: [
      {
        url: '/shop_exterior.jpeg',
        width: 838,
        height: 594,
        alt: 'The 44th Street Tattoo storefront at 84 W 100 N, Logan, Utah',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tattoo Artists in Logan, UT | 44th Street Tattoo',
    description:
      `Meet ${tattooArtistCount} tattoo artists and a professional piercer at 44th Street Tattoo in Logan, UT. Every style covered. Walk-ins welcome.`,
    images: ['/shop_exterior.jpeg'],
  },
}

export default function ArtistsPage() {
  return (
    <>
      {/* Page Header */}
      <section
        className="pt-40 pb-16 text-center px-6 bg-[#0A0A0A]"
        aria-label="Artists page header"
      >
        <h1
          className="text-[32px] md:text-[48px] font-[700] uppercase text-[#F5F5F5]"
          style={{
            fontFamily: 'var(--font-inter), Arial, sans-serif',
            letterSpacing: '-0.015em',
          }}
        >
          TATTOO ARTISTS IN LOGAN, UT
        </h1>
        <p
          className="text-[18px] text-[#A3A3A3] mt-4 max-w-xl mx-auto leading-relaxed"
          style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
        >
          {capitalize(numberWord(tattooArtistCount))} artists.{hasPiercer ? ' One professional piercer.' : ''} Boundless styles. Each one brings a distinct vision to the chair.
        </p>
      </section>

      {/* Artist Grid */}
      <section
        className="bg-[#0A0A0A] py-16 px-6"
        aria-label="Full artist roster"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {artists.map((artist, index) => (
              <ArtistCard
                key={artist.slug}
                artist={artist}
                priority={index < 4}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
