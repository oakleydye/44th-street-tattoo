import type { Metadata } from 'next'
import Image from 'next/image'
import ServiceSection from '@/components/ServiceSection'

export const metadata: Metadata = {
  title: 'Tattoo & Piercing Services in Logan, UT | All Styles',
  description:
    'Custom tattoos, cover-ups, touch-ups & professional piercings in Logan, UT. Traditional, black & grey realism, neo-traditional, fine line & more. Walk-ins welcome.',
  keywords: [
    'custom tattoo services Logan Utah',
    'tattoo cover-up Logan UT',
    'professional body piercing Logan',
    'traditional tattoo Logan Utah',
    'realism tattoo Utah',
    'blackwork tattoo Logan',
    'neo-traditional tattoo Utah',
    'fine line tattoo Logan UT',
    'geometric tattoo Cache Valley',
    'walk-in tattoo and piercing Logan',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/services',
    siteName: '44th Street Tattoo',
    title: 'Tattoo & Piercing Services in Logan, UT | 44th Street Tattoo',
    description:
      'Custom tattoos, cover-ups, touch-ups & professional piercings in Logan, UT. Traditional, black & grey realism, neo-traditional, fine line & more. Walk-ins welcome.',
    images: [
      {
        url: '/shop_exterior.jpeg',
        width: 838,
        height: 594,
        alt: 'The 44th Street Tattoo storefront in Logan, Utah',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tattoo & Piercing Services Logan, UT | 44th Street Tattoo',
    description:
      'Custom tattoos, cover-ups, touch-ups & professional piercings in Logan, UT. All styles. Walk-ins welcome. Call (385) 432-9864.',
    images: ['/shop_exterior.jpeg'],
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
          <div className="relative max-w-4xl mx-auto overflow-hidden rounded-lg">
            <Image
              src="/shop_exterior.jpeg"
              alt="The 44th Street Tattoo shop — tattoo artists and piercer in Logan, Utah"
              width={838}
              height={594}
              sizes="(max-width: 896px) 100vw, 896px"
              className="w-full h-auto grayscale-[20%]"
              priority={false}
            />
            {/* Overlay label */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent flex items-end justify-center pb-10">
              <p
                className="text-[13px] uppercase tracking-widest text-[#A3A3A3]"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                WELCOME TO 44TH STREET TATTOO — LOGAN, UTAH&rsquo;S PREMIER TATTOO & PIERCING STUDIO
              </p>
            </div>
          </div>
        </div>
        <div className="pb-24" />
      </section>
    </>
  )
}
