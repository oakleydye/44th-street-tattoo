import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { artists } from '@/data/artists'
import Instagram from '@/components/icons/Instagram'
import ArrowRight from '@/components/icons/ArrowRight'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return artists.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const artist = artists.find((a) => a.slug === slug)
  if (!artist) return {}

  return {
    title: `${artist.name} — ${artist.specialty} | 44th Street Tattoo Logan, UT`,
    description: `${artist.bio} Book with ${artist.name} at 44th Street Tattoo in Logan, Utah. Walk-ins welcome.`,
    alternates: { canonical: `https://44thstreettattoo.com/artists/${artist.slug}` },
    openGraph: {
      title: `${artist.name} | 44th Street Tattoo`,
      description: artist.bio,
      images: [{ url: `https://44thstreettattoo.com${artist.photo}`, alt: artist.name }],
    },
  }
}

export default async function ArtistPage({ params }: Props) {
  const { slug } = await params
  const artist = artists.find((a) => a.slug === slug)
  if (!artist) notFound()

  const currentIndex = artists.findIndex((a) => a.slug === slug)
  const prev = artists[currentIndex - 1] ?? null
  const next = artists[currentIndex + 1] ?? null

  const displayBio = artist.longBio ?? artist.bio

  return (
    <>
      {/* ── Hero: full-bleed artist portrait ── */}
      <section className="relative w-full h-[70vh] min-h-[480px] max-h-[720px] overflow-hidden bg-[#0A0A0A]">
        <Image
          src={artist.photo}
          alt={`${artist.name} — ${artist.specialty} at 44th Street Tattoo`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top grayscale-[20%]"
        />
        {/* Bottom gradient so name text is readable */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(10,10,10,0.2) 0%, transparent 30%, rgba(10,10,10,0.85) 75%, #0A0A0A 100%)',
          }}
        />
        {/* Back link */}
        <div className="absolute top-24 left-6 lg:left-12 z-10">
          <Link
            href="/artists"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors duration-200"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            <span className="rotate-180 inline-block">
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
            All Artists
          </Link>
        </div>
        {/* Name + meta overlaid on photo bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-10 px-6 lg:px-12 pb-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span
                  className="inline-block bg-[#222222]/80 border border-[#2A2A2A] text-[#A3A3A3] text-[11px] uppercase tracking-[0.06em] px-3 py-1 rounded-full mb-3"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  {artist.role === 'Owner' ? 'Owner · Tattoo Artist' : artist.specialty}
                </span>
                <h1
                  className="text-[48px] md:text-[64px] font-[800] uppercase text-[#F5F5F5] leading-none"
                  style={{
                    fontFamily: 'var(--font-inter), Arial, sans-serif',
                    letterSpacing: '-0.03em',
                  }}
                >
                  {artist.name}
                </h1>
              </div>
              <a
                href={artist.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#444444] text-[#A3A3A3] hover:border-[#F5F5F5] hover:text-[#F5F5F5] text-[12px] uppercase tracking-[0.1em] px-5 py-2.5 rounded-lg transition-all duration-200 font-[600] shrink-0"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                <Instagram className="w-4 h-4" />
                Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Bio ── */}
      <section className="bg-[#0A0A0A] py-16 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <p
              className="text-[18px] md:text-[20px] text-[#A3A3A3] leading-relaxed"
              style={{ fontFamily: 'var(--font-playfair), Georgia, serif', fontStyle: 'italic' }}
            >
              {displayBio}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={artist.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#F5F5F5] text-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0A0A] text-[12px] uppercase tracking-[0.1em] px-7 py-3 rounded-lg transition-all duration-200 font-[600]"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                <Instagram className="w-4 h-4" />
                {artist.role === 'Piercer' ? 'Book a Piercing' : 'View Work on Instagram'}
              </a>
              <a
                href="tel:13854329864"
                className="inline-block border border-[#2A2A2A] text-[#A3A3A3] hover:border-[#555] hover:text-[#F5F5F5] text-[12px] uppercase tracking-[0.1em] px-7 py-3 rounded-lg transition-all duration-200 font-[600]"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                Call the Shop
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Work Gallery ── */}
      <section className="bg-[#0A0A0A] py-16 px-6 lg:px-12 border-t border-[#2A2A2A]">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-[12px] uppercase tracking-[0.15em] text-[#6B6B6B] mb-8"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            Work
          </h2>

          {artist.gallery.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {artist.gallery.map((src, i) => (
                <div key={i} className="relative aspect-square overflow-hidden rounded-lg bg-[#1A1A1A] border border-[#2A2A2A]">
                  <Image
                    src={src}
                    alt={`${artist.name} tattoo work sample ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover hover:scale-[1.04] transition-transform duration-400"
                  />
                </div>
              ))}
            </div>
          ) : (
            /*
             * PLACEHOLDER STATE — shown until gallery images are added.
             * To populate: add photo paths to the `gallery` array in /data/artists.ts
             * See the comments in that file for instructions.
             */
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center"
                >
                  <span
                    className="text-[11px] uppercase tracking-[0.1em] text-[#3A3A3A]"
                    style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                  >
                    Coming Soon
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Link out to Instagram for full portfolio */}
          <div className="mt-8">
            <a
              href={artist.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[#6B6B6B] hover:text-[#F5F5F5] text-[13px] transition-colors duration-200"
              style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
            >
              <Instagram className="w-4 h-4" />
              See full portfolio on Instagram
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ── Prev / Next navigation ── */}
      <nav
        className="bg-[#0A0A0A] border-t border-[#2A2A2A] px-6 lg:px-12 py-8"
        aria-label="Artist navigation"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {prev ? (
            <Link
              href={`/artists/${prev.slug}`}
              className="group flex items-center gap-3 text-[#6B6B6B] hover:text-[#F5F5F5] transition-colors duration-200"
            >
              <span className="rotate-180 inline-block">
                <ArrowRight className="w-4 h-4" />
              </span>
              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.1em] text-[#6B6B6B] mb-0.5"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  Previous
                </div>
                <div
                  className="text-[16px] font-[600]"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  {prev.name}
                </div>
              </div>
            </Link>
          ) : (
            <div />
          )}

          <Link
            href="/artists"
            className="text-[11px] uppercase tracking-[0.12em] text-[#6B6B6B] hover:text-[#F5F5F5] transition-colors duration-200"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            All Artists
          </Link>

          {next ? (
            <Link
              href={`/artists/${next.slug}`}
              className="group flex items-center gap-3 text-right text-[#6B6B6B] hover:text-[#F5F5F5] transition-colors duration-200"
            >
              <div>
                <div
                  className="text-[10px] uppercase tracking-[0.1em] text-[#6B6B6B] mb-0.5"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  Next
                </div>
                <div
                  className="text-[16px] font-[600]"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  {next.name}
                </div>
              </div>
              <ArrowRight className="w-4 h-4" />
            </Link>
          ) : (
            <div />
          )}
        </div>
      </nav>
    </>
  )
}
