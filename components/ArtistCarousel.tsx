'use client'

import Image from 'next/image'
import Link from 'next/link'
import { artists } from '@/data/artists'

const doubled = [...artists, ...artists]

export default function ArtistCarousel() {
  return (
    <section className="bg-[#111111] py-24" aria-label="Meet the studio">
      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marquee 60s linear infinite;
          will-change: transform;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        .marquee-viewport {
          overflow: hidden;
        }
        /* No auto-scroll for people who ask for less motion: let them swipe instead. */
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; padding: 0 24px; }
          .marquee-track > [aria-hidden='true'] { display: none; }
          .marquee-viewport { overflow-x: auto; }
        }
      `}</style>

      {/* Heading */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex items-end justify-between">
        <h2
          className="text-[32px] md:text-[36px] font-[600] uppercase text-[#F5F5F5]"
          style={{
            fontFamily: 'var(--font-inter), Arial, sans-serif',
            letterSpacing: '-0.01em',
          }}
        >
          Meet the Studio
        </h2>
        <Link
          href="/artists"
          className="hidden md:inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.1em] text-[#6B6B6B] hover:text-[#F5F5F5] transition-colors duration-200"
          style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
        >
          View All Artists →
        </Link>
      </div>

      {/* Overflow clip wrapper */}
      <div className="marquee-viewport">
        {/* Scrolling track — width must be max-content for translateX(-50%) to work */}
        <div
          className="marquee-track flex"
          style={{ width: 'max-content', gap: '20px' }}
        >
          {doubled.map((artist, i) => (
            <Link
              key={`${artist.slug}-${i}`}
              href={`/artists/${artist.slug}`}
              tabIndex={i >= artists.length ? -1 : 0}
              aria-hidden={i >= artists.length}
              style={{ flexShrink: 0, width: '220px', textDecoration: 'none' }}
              className="group"
            >
              {/* Photo */}
              <div
                style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden', borderRadius: '8px' }}
                className="bg-[#1A1A1A] border border-[#2A2A2A] group-hover:border-[#444444] transition-colors duration-300"
              >
                <Image
                  src={artist.photo}
                  alt={`${artist.name} — ${artist.specialty} at 44th Street Tattoo`}
                  fill
                  sizes="220px"
                  className="object-cover object-top grayscale-[30%] group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-500"
                />
              </div>

              {/* Info */}
              <div className="mt-3">
                <p
                  className="text-[15px] font-[600] text-[#F5F5F5] leading-tight"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  {artist.name}
                </p>
                <p
                  className="text-[11px] uppercase tracking-[0.06em] text-[#6B6B6B] mt-1"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  {artist.specialty}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile view all */}
      <div className="md:hidden text-center mt-10">
        <Link
          href="/artists"
          className="text-[12px] uppercase tracking-[0.1em] text-[#6B6B6B] hover:text-[#F5F5F5] transition-colors duration-200"
          style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
        >
          View All Artists →
        </Link>
      </div>
    </section>
  )
}
