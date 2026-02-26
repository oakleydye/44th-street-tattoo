import type { Metadata } from 'next'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Contact & Hours | Tattoo Shop Logan, UT — 44th Street Tattoo',
  description:
    'Visit 44th Street Tattoo at 84 W 100 N, Logan, UT 84321. Call (385) 432-9864. Open Mon–Sat 11am–6:30pm. Walk-ins welcome for tattoos and piercings.',
  keywords: [
    'tattoo shop hours Logan Utah',
    'tattoo studio address Logan UT',
    'contact 44th Street Tattoo',
    'Logan UT tattoo shop location',
    'walk-in tattoo Logan Utah hours',
    'piercing shop Logan UT contact',
    'Cache Valley tattoo shop address',
    '84 W 100 N Logan UT tattoo',
    'tattoo near USU Logan Utah',
    'tattoo shop open Saturday Logan',
  ],
  alternates: {
    canonical: 'https://44thstreettattoo.com/contact',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://44thstreettattoo.com/contact',
    siteName: '44th Street Tattoo',
    title: 'Contact & Hours | Tattoo Shop Logan, UT — 44th Street Tattoo',
    description:
      'Visit 44th Street Tattoo at 84 W 100 N, Logan, UT 84321. Open Mon–Sat 11am–6:30pm. Walk-ins welcome for tattoos and piercings.',
    images: [
      {
        url: 'https://44thstreettattoo.com/full_team.jpeg',
        width: 1400,
        height: 700,
        alt: '44th Street Tattoo studio — 84 W 100 N, Logan, Utah',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact & Hours | 44th Street Tattoo — Logan, UT',
    description:
      '84 W 100 N, Logan, UT 84321. Call (385) 432-9864. Open Mon–Sat 11am–6:30pm. Walk-ins welcome.',
    images: ['https://44thstreettattoo.com/full_team.jpeg'],
  },
}

export default function ContactPage() {
  return (
    <>
      {/* Page Header */}
      <section
        className="pt-40 pb-16 text-center px-6 bg-[#0A0A0A]"
        aria-label="Contact page header"
      >
        <h1
          className="text-[32px] md:text-[48px] font-[700] uppercase text-[#F5F5F5]"
          style={{
            fontFamily: 'var(--font-inter), Arial, sans-serif',
            letterSpacing: '-0.015em',
          }}
        >
          VISIT US IN LOGAN, UT
        </h1>
        <p
          className="text-[18px] text-[#A3A3A3] mt-4 max-w-xl mx-auto leading-relaxed"
          style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
        >
          Walk in, call, or find us on the map. We&rsquo;re open Monday&ndash;Saturday, 11am&ndash;6:30pm.
        </p>
      </section>

      {/* Contact Info + Map */}
      <ContactSection />
    </>
  )
}
