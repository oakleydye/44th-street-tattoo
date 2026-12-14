import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import JsonLd from '@/components/JsonLd'
import { SITE_URL, STYLE_SUMMARY, tattooArtistCount } from '@/lib/site'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  style: ['normal', 'italic'],
})

export const metadata: Metadata = {
  title: {
    default: "44th Street Tattoo | Logan, UT's Premier Tattoo & Piercing Studio",
    template: '%s | 44th Street Tattoo — Logan, UT',
  },
  description:
    `Custom tattoos and professional piercings in Logan, UT. ${tattooArtistCount} tattoo artists covering ${STYLE_SUMMARY}. Walk-ins welcome.`,
  keywords: [
    'tattoo shop Logan Utah',
    'tattoo studio Logan UT',
    'custom tattoos Logan',
    'professional piercing Logan Utah',
    'Cache Valley tattoo',
    'Utah State University tattoo shop',
    'black and grey realism Logan',
    'fine line tattoo Logan',
    'blackwork tattoo Utah',
    '44th Street Tattoo',
  ],
  metadataBase: new URL(SITE_URL),
  authors: [{ name: '44th Street Tattoo', url: SITE_URL }],
  creator: '44th Street Tattoo',
  publisher: '44th Street Tattoo',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: '44th Street Tattoo',
    title: "44th Street Tattoo | Logan, UT's Premier Tattoo & Piercing Studio",
    description:
      `Custom tattoos and professional piercings in Logan, UT. ${tattooArtistCount} tattoo artists covering ${STYLE_SUMMARY}. Walk-ins welcome.`,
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
    title: "44th Street Tattoo | Logan, UT's Premier Tattoo & Piercing Studio",
    description:
      `Custom tattoos and professional piercings in Logan, UT. ${tattooArtistCount} tattoo artists, all styles. Walk-ins welcome. Mon–Sat 11am–6:30pm.`,
    images: ['/shop_exterior.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#0A0A0A] text-[#F5F5F5]" style={{ fontFamily: 'var(--font-inter), Arial, Helvetica, sans-serif' }}>
        <JsonLd />
        <NavBar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
