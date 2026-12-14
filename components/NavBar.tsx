'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Artists', href: '/artists' },
  { label: 'Services', href: '/services' },
  { label: 'Contact', href: '/contact' },
]

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  // Logo is hidden on the homepage until the user scrolls past the hero.
  // On all other pages it's always visible.
  const logoVisible = !isHome || scrolled

  useEffect(() => {
    // On the homepage the bar stays clear over the hero; elsewhere it turns solid
    // as soon as the page moves, so content never scrolls under a see-through bar.
    const threshold = isHome ? window.innerHeight * 0.8 : 8

    const handleScroll = () => {
      setScrolled(window.scrollY > threshold)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHome])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 h-[72px] transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(26, 26, 26, 0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid #2A2A2A' : '1px solid transparent',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
          {/* Logo — hidden on homepage until scrolled past hero */}
          <Link
            href="/"
            onClick={closeMenu}
            className="flex-shrink-0 transition-opacity duration-400"
            style={{
              opacity: logoVisible ? 1 : 0,
              pointerEvents: logoVisible ? 'auto' : 'none',
            }}
          >
            <Image
              src="/logo_white.png"
              alt="44th Street Tattoo — Logan, UT tattoo and piercing studio"
              height={400}
              width={400}
              priority
              className="h-14 w-auto"
            />
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13px] font-[500] uppercase tracking-widest text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Hamburger Button (mobile) */}
          <button
            className="md:hidden flex flex-col items-center justify-center w-10 h-10 gap-[5px] relative z-[60]"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            <span
              className="block w-6 h-[1.5px] bg-[#F5F5F5] transition-all duration-300 origin-center"
              style={{
                transform: menuOpen ? 'translateY(6.5px) rotate(45deg)' : 'none',
              }}
            />
            <span
              className="block w-6 h-[1.5px] bg-[#F5F5F5] transition-all duration-300"
              style={{
                opacity: menuOpen ? 0 : 1,
                transform: menuOpen ? 'scaleX(0)' : 'none',
              }}
            />
            <span
              className="block w-6 h-[1.5px] bg-[#F5F5F5] transition-all duration-300 origin-center"
              style={{
                transform: menuOpen ? 'translateY(-6.5px) rotate(-45deg)' : 'none',
              }}
            />
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <div
        className="fixed inset-0 z-40 md:hidden flex flex-col items-center justify-center bg-[#0A0A0A] transition-all duration-300"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
        }}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav className="flex flex-col items-center gap-10">
          {navLinks.map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-[28px] font-[500] uppercase tracking-widest text-[#A3A3A3] hover:text-[#F5F5F5] transition-all duration-200"
              style={{
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
                transitionDelay: menuOpen ? `${150 + index * 80}ms` : '0ms',
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Address in overlay footer */}
        <p
          className="absolute bottom-12 text-[#6B6B6B] text-[13px] tracking-wider text-center"
          style={{
            opacity: menuOpen ? 1 : 0,
            transitionProperty: 'opacity',
            transitionDuration: '300ms',
            transitionTimingFunction: 'ease',
            transitionDelay: menuOpen ? '400ms' : '0ms',
          }}
        >
          84 W 100 N · Logan, UT 84321
        </p>
      </div>
    </>
  )
}
