'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { numberWord, tattooArtistCount } from '@/lib/site'

export default function HeroSection() {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 350),
      setTimeout(() => setPhase(3), 600),
      setTimeout(() => setPhase(4), 800),
      setTimeout(() => setPhase(5), 1000),
      setTimeout(() => setPhase(6), 1300),
      setTimeout(() => setPhase(7), 1700),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  const fade = (show: boolean, delay = 0): React.CSSProperties => ({
    opacity: show ? 1 : 0,
    transform: show ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 700ms ease ${delay}ms, transform 700ms ease ${delay}ms`,
  })

  const slide = (show: boolean): React.CSSProperties => ({
    opacity: show ? 1 : 0,
    transform: show ? 'translateX(0)' : 'translateX(-40px)',
    transition: 'opacity 700ms cubic-bezier(0.4, 0, 0.2, 1), transform 700ms cubic-bezier(0.4, 0, 0.2, 1)',
  })

  const wordStyle: React.CSSProperties = {
    display: 'block',
    fontFamily: 'var(--font-inter), Arial, sans-serif',
    fontSize: 'clamp(64px, 10vw, 128px)',
    fontWeight: 800,
    lineHeight: 0.88,
    letterSpacing: '-0.04em',
    color: '#F5F5F5',
    textTransform: 'uppercase',
  }

  const stats = [
    { val: String(tattooArtistCount), label: 'Artists' },
    { val: 'All', label: 'Styles' },
    { val: 'Mon–Sat', label: '11am – 6:30pm' },
    { val: 'Logan', label: 'Utah' },
  ]

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#0A0A0A]" aria-label="Hero">
      {/* Background: oversized logo, grayscale */}
      <Image
        src="/logo_white.png"
        fill
        priority
        alt=""
        aria-hidden="true"
        sizes="100vw"
        className="object-cover object-center grayscale"
      />

      {/* Left-to-right gradient: opaque left, partial right */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, #0A0A0A 0%, #0A0A0A 40%, rgba(10,10,10,0.88) 60%, rgba(10,10,10,0.55) 100%)',
        }}
      />
      {/* Top & bottom vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(10,10,10,0.7) 0%, transparent 18%, transparent 65%, rgba(10,10,10,0.95) 100%)',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-32 lg:py-40" style={{ transform: 'translateY(-15vh)' }}>
          <div className="max-w-2xl">

            {/* Logo */}
            <div style={fade(phase >= 1)} className="mb-10">
              <Image
                src="/logo_white.png"
                priority
                alt="44th Street Tattoo — Logan, Utah tattoo and piercing studio logo"
                width={200}
                height={80}
                className="w-[160px] md:w-[200px]"
              />
            </div>

            {/* Overline */}
            <div style={fade(phase >= 2)} className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-[#6B6B6B]" />
              <span
                className="text-[11px] uppercase tracking-[0.2em] text-[#6B6B6B]"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                Logan, Utah · Tattoo & Piercing
              </span>
            </div>

            {/* Staggered headline words */}
            <div className="mb-10">
              <div style={slide(phase >= 3)}>
                <span style={wordStyle}>Art.</span>
              </div>
              <div style={slide(phase >= 4)}>
                <span style={wordStyle}>Ink.</span>
              </div>
              <div style={slide(phase >= 5)}>
                <span style={wordStyle}>Identity.</span>
              </div>
            </div>

            {/* Tagline + CTAs */}
            <div style={fade(phase >= 6)}>
              <p
                className="text-[18px] md:text-[20px] text-[#A3A3A3] leading-relaxed mb-8 max-w-sm"
                style={{
                  fontFamily: 'var(--font-playfair), Georgia, serif',
                  fontStyle: 'italic',
                }}
              >
                {numberWord(tattooArtistCount).charAt(0).toUpperCase() + numberWord(tattooArtistCount).slice(1)} artists. Every style. One studio built on craft.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/artists"
                  className="inline-block border border-[#F5F5F5] text-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0A0A] text-[12px] uppercase tracking-[0.12em] px-8 py-3.5 rounded-lg transition-all duration-200 font-[600]"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  Meet Our Artists
                </Link>
                <a
                  href="tel:13854329864"
                  className="inline-block border border-[#2A2A2A] text-[#A3A3A3] hover:border-[#555] hover:text-[#F5F5F5] text-[12px] uppercase tracking-[0.12em] px-8 py-3.5 rounded-lg transition-all duration-200 font-[600]"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  (385) 432-9864
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="relative z-10 border-t border-[#2A2A2A] bg-[#0A0A0A]/80 backdrop-blur-sm"
        style={{ opacity: phase >= 7 ? 1 : 0, transition: 'opacity 700ms ease' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap">
            {stats.map((s, i) => (
              <div
                key={i}
                className="flex-1 min-w-[100px] py-4 px-4 first:pl-0 border-r border-[#2A2A2A] last:border-r-0"
              >
                <div
                  className="text-[15px] font-[700] text-[#F5F5F5] leading-tight"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  {s.val}
                </div>
                <div
                  className="text-[10px] uppercase tracking-[0.1em] text-[#6B6B6B] mt-0.5"
                  style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
