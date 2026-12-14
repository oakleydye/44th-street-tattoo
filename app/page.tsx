import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import ArtistCarousel from '@/components/ArtistCarousel'
import TravisBarkerFeature from '@/components/TravisBarkerFeature'
import { STYLE_SUMMARY, hasPiercer, tattooArtistCount } from '@/lib/site'

export const metadata: Metadata = {
  title: "44th Street Tattoo | Premier Tattoo Shop in Logan, UT",
  description:
    `Logan, Utah's top-rated tattoo and piercing studio. ${tattooArtistCount} tattoo artists, all styles: ${STYLE_SUMMARY}. Walk-ins welcome. Call (385) 432-9864.`,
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
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: '44th Street Tattoo',
    title: "44th Street Tattoo | Premier Tattoo Shop in Logan, UT",
    description:
      `Logan, Utah's top-rated tattoo and piercing studio. ${tattooArtistCount} tattoo artists, all styles: ${STYLE_SUMMARY}. Walk-ins welcome.`,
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
    title: "44th Street Tattoo | Premier Tattoo Shop in Logan, UT",
    description:
      `Logan, Utah's top-rated tattoo and piercing studio. ${tattooArtistCount} tattoo artists, all styles. Walk-ins welcome. Call (385) 432-9864.`,
    images: ['/shop_exterior.jpeg'],
  },
}

export default function HomePage() {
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
            44th Street Tattoo is a studio built on precision, vision, and respect for the art form. Housed in Logan and staffed by {tattooArtistCount} tattoo artists{hasPiercer ? ' and a professional piercer' : ''}, we cover everything from bold traditional and black and grey realism to delicate fine-line work. Walk in, book a session, or start a conversation&mdash;we&rsquo;re here to make your mark.
          </p>
        </div>
      </section>

      {/* 3. Artist Carousel */}
      <ArtistCarousel />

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
