'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import ChevronDown from '@/components/icons/ChevronDown'

interface VisibilityState {
  logo: boolean
  headline: boolean
  subheadline: boolean
  cta: boolean
  scroll: boolean
}

export default function HeroSection() {
  const [visible, setVisible] = useState<VisibilityState>({
    logo: false,
    headline: false,
    subheadline: false,
    cta: false,
    scroll: false,
  })

  useEffect(() => {
    const timers = [
      setTimeout(() => setVisible((v) => ({ ...v, logo: true })), 200),
      setTimeout(() => setVisible((v) => ({ ...v, headline: true })), 500),
      setTimeout(() => setVisible((v) => ({ ...v, subheadline: true })), 700),
      setTimeout(() => setVisible((v) => ({ ...v, cta: true })), 900),
      setTimeout(() => setVisible((v) => ({ ...v, scroll: true })), 1200),
    ]
    return () => timers.forEach(clearTimeout)
  }, [])

  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center bg-[#0A0A0A] overflow-hidden"
      aria-label="Hero"
    >
      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 40%, rgba(40,40,40,0.6) 0%, #0A0A0A 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        {/* Logo */}
        <div
          style={{
            opacity: visible.logo ? 1 : 0,
            transition: 'opacity 600ms ease',
          }}
          className="mb-8"
        >
          <Image
            src="/logo_white.png"
            priority
            alt="44th Street Tattoo — Logan, Utah tattoo and piercing studio logo"
            width={280}
            height={112}
          />
        </div>

        {/* Headline */}
        <h1
          className="text-[40px] md:text-[56px] lg:text-[72px] font-[700] uppercase tracking-tight text-[#F5F5F5] leading-none"
          style={{
            opacity: visible.headline ? 1 : 0,
            transform: visible.headline ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 600ms ease, transform 600ms ease',
            letterSpacing: '-0.02em',
          }}
        >
          LOGAN&rsquo;S PREMIER TATTOO STUDIO
        </h1>

        {/* Subheadline */}
        <p
          className="text-[22px] md:text-[28px] text-[#A3A3A3] mt-4 leading-relaxed"
          style={{
            fontFamily: 'var(--font-playfair), Georgia, serif',
            fontStyle: 'italic',
            opacity: visible.subheadline ? 1 : 0,
            transform: visible.subheadline ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 600ms ease, transform 600ms ease',
          }}
        >
          Custom tattoos &amp; professional piercings in Logan, Utah — from artists who live the craft.
        </p>

        {/* CTA Button */}
        <div
          style={{
            opacity: visible.cta ? 1 : 0,
            transform: visible.cta ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 600ms ease, transform 600ms ease',
          }}
          className="mt-12"
        >
          <Link
            href="/artists"
            className="inline-block border border-[#F5F5F5] text-[#F5F5F5] hover:bg-[#F5F5F5] hover:text-[#0A0A0A] text-[13px] uppercase tracking-[0.1em] px-9 py-3.5 rounded-lg transition-all duration-200 font-[500]"
          >
            MEET OUR ARTISTS
          </Link>
        </div>
      </div>

      {/* Scroll Chevron */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{
          opacity: visible.scroll ? 0.4 : 0,
          transition: 'opacity 600ms ease',
        }}
      >
        <ChevronDown className="animate-bounce text-[#F5F5F5]" />
      </div>
    </section>
  )
}
