import type { Metadata } from 'next'
import Image from 'next/image'
import ServiceSection from '@/components/ServiceSection'

export const metadata: Metadata = {
  title: 'Tattoo & Piercing Services in Logan, UT | All Styles',
  description:
    'Custom tattoos, cover-ups, touch-ups & professional piercings in Logan, UT. Traditional, realism, blackwork, fine line, irezumi & more. Walk-ins welcome.',
  keywords: [
    'custom tattoo services Logan Utah',
    'tattoo cover-up Logan UT',
    'professional body piercing Logan',
    'traditional tattoo Logan Utah',
    'realism tattoo Utah',
    'blackwork tattoo Logan',
    'Japanese irezumi tattoo Utah',
    'fine line tattoo Logan UT',
    'geometric tattoo Cache Valley',
    'walk-in tattoo and piercing Logan',
  ],
  alternates: {
    canonical: 'https://44thstreettattoo.com/services',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://44thstreettattoo.com/services',
    siteName: '44th Street Tattoo',
    title: 'Tattoo & Piercing Services in Logan, UT | 44th Street Tattoo',
    description:
      'Custom tattoos, cover-ups, touch-ups & professional piercings in Logan, UT. Traditional, realism, blackwork, fine line, irezumi & more. Walk-ins welcome.',
    images: [
      {
        url: 'https://44thstreettattoo.com/full_team.jpeg',
        width: 1400,
        height: 700,
        alt: '44th Street Tattoo studio team in Logan, Utah',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tattoo & Piercing Services Logan, UT | 44th Street Tattoo',
    description:
      'Custom tattoos, cover-ups, touch-ups & professional piercings in Logan, UT. All styles. Walk-ins welcome. Call (385) 432-9864.',
    images: ['https://44thstreettattoo.com/full_team.jpeg'],
  },
}

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section
        className="pt-40 pb-16 text-center px-6 bg-[#0A0A0A]"
        aria-label="Services page header"
      >
        <h1
          className="text-[32px] md:text-[48px] font-[700] uppercase text-[#F5F5F5]"
          style={{
            fontFamily: 'var(--font-inter), Arial, sans-serif',
            letterSpacing: '-0.015em',
          }}
        >
          TATTOO &amp; PIERCING SERVICES IN LOGAN, UT
        </h1>
        <p
          className="text-[18px] text-[#A3A3A3] mt-4 max-w-xl mx-auto leading-relaxed"
          style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
        >
          Custom tattoos. Professional piercings. Walk-ins welcome.
        </p>
      </section>

      {/* Service Cards */}
      <ServiceSection />

      {/* Team Photo Section */}
      <section
        className="bg-[#0A0A0A] py-0 relative"
        aria-label="The 44th Street crew"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative max-h-[480px] overflow-hidden rounded-lg">
            <Image
              src="/full_team.jpeg"
              alt="The full 44th Street Tattoo team — tattoo artists and piercer in Logan, Utah"
              width={1400}
              height={700}
              className="w-full object-cover grayscale-[20%]"
              style={{ maxHeight: '480px', objectPosition: 'center top' }}
              priority={false}
            />
            {/* Overlay label */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent flex items-end justify-center pb-10">
              <p
                className="text-[13px] uppercase tracking-widest text-[#A3A3A3]"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                THE 44TH STREET CREW
              </p>
            </div>
          </div>
        </div>
        <div className="pb-24" />
      </section>
    </>
  )
}
