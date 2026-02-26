import type { Metadata } from 'next'
import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import ArtistCard from '@/components/ArtistCard'
import TravisBarkerFeature from '@/components/TravisBarkerFeature'
import ArrowRight from '@/components/icons/ArrowRight'
import { artists } from '@/data/artists'

export const metadata: Metadata = {
  title: "44th Street Tattoo | Premier Tattoo Shop in Logan, UT",
  description:
    'Logan, Utah\'s top-rated tattoo and piercing studio. 12 artists, all styles: traditional, realism, irezumi, fine line & more. Walk-ins welcome. Call (385) 432-9864.',
  keywords: [
    'tattoo shop Logan Utah',
    'best tattoo studio Logan UT',
    'custom tattoos Cache Valley',
    'walk-in tattoo Logan',
    'piercing studio Logan Utah',
    'Logan UT tattoo artist',
    'tattoo near Utah State University',
    'realism tattoo Utah',
    'traditional tattoo Logan',
    'fine line tattoo Cache Valley',
  ],
  alternates: {
    canonical: 'https://44thstreettattoo.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://44thstreettattoo.com',
    siteName: '44th Street Tattoo',
    title: "44th Street Tattoo | Premier Tattoo Shop in Logan, UT",
    description:
      'Logan, Utah\'s top-rated tattoo and piercing studio. 12 artists, all styles: traditional, realism, irezumi, fine line & more. Walk-ins welcome.',
    images: [
      {
        url: 'https://44thstreettattoo.com/full_team.jpeg',
        width: 1400,
        height: 700,
        alt: 'The 44th Street Tattoo crew — Logan, Utah tattoo and piercing studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "44th Street Tattoo | Premier Tattoo Shop in Logan, UT",
    description:
      'Logan, Utah\'s top-rated tattoo and piercing studio. 12 artists, all styles. Walk-ins welcome. Call (385) 432-9864.',
    images: ['https://44thstreettattoo.com/full_team.jpeg'],
  },
}

export default function HomePage() {
  const featuredArtists = artists.slice(0, 4)

  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Intro Blurb */}
      <section className="bg-[#0A0A0A] py-24" aria-label="About the studio">
        <div className="max-w-2xl mx-auto text-center px-6">
          <p
            className="text-[12px] font-[600] uppercase tracking-[0.15em] text-[#6B6B6B] mb-6"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            LOGAN&rsquo;S PREMIER TATTOO &amp; PIERCING STUDIO
          </p>
          <p
            className="text-[18px] text-[#A3A3A3] leading-relaxed"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            44th Street Tattoo is a studio built on precision, vision, and respect for the art form. Housed in Logan and staffed by 12 tattoo artists and a professional piercer, we specialize in everything from intricate irezumi to fine-line ethereal work. Walk in, book a session, or start a conversation&mdash;we&rsquo;re here to make your mark.
          </p>
        </div>
      </section>

      {/* 3. Featured Artists */}
      <section className="bg-[#111111] py-24 px-6" aria-label="Featured artists">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <h2
            className="text-[36px] font-[600] uppercase tracking-wider text-[#F5F5F5] text-center mb-12"
            style={{
              fontFamily: 'var(--font-inter), Arial, sans-serif',
              letterSpacing: '-0.01em',
            }}
          >
            MEET THE STUDIO
          </h2>

          {/* 4-col artist grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {featuredArtists.map((artist, index) => (
              <ArtistCard
                key={artist.slug}
                artist={artist}
                priority={index < 4}
              />
            ))}
          </div>

          {/* View All Link */}
          <div className="mt-12 text-center">
            <Link
              href="/artists"
              className="inline-flex items-center gap-2 text-[14px] font-[500] text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors duration-200 group"
              style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
            >
              VIEW ALL ARTISTS
              <ArrowRight className="group-hover:translate-x-0.5 transition-transform duration-200" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Travis Barker Feature */}
      <TravisBarkerFeature />

      {/* 5. CTA Banner */}
      <section className="bg-[#111111] py-16 text-center px-6" aria-label="Call to action">
        <h2
          className="text-[36px] font-[700] text-[#F5F5F5]"
          style={{
            fontFamily: 'var(--font-inter), Arial, sans-serif',
            letterSpacing: '-0.01em',
          }}
        >
          Ready to get inked?
        </h2>
        <p
          className="text-[18px] text-[#A3A3A3] mt-3"
          style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
        >
          Walk in or call us today.
        </p>
        <a
          href="tel:13854329864"
          className="inline-block mt-8 border border-[#F5F5F5] text-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0A0A] text-[13px] uppercase tracking-[0.1em] px-9 py-3.5 rounded-lg transition-all duration-200 font-[500]"
          style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
        >
          CALL (385) 432-9864
        </a>
      </section>
    </>
  )
}
