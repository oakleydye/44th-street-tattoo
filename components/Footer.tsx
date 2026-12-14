import Image from 'next/image'
import Instagram from '@/components/icons/Instagram'
import Facebook from '@/components/icons/Facebook'

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] border-t border-[#2A2A2A]" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 py-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Col 1: Logo + Tagline */}
          <div className="flex flex-col items-center md:items-start">
            <Image
              src="/logo_white.png"
              alt="44th Street Tattoo — Logan, Utah tattoo and piercing studio"
              height={40}
              width={160}
            />
            <p
              className="text-[14px] text-[#6B6B6B] mt-3"
              style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
            >
              Ink. Art. Identity.
            </p>
          </div>

          {/* Col 2: Address, Phone, Hours */}
          <div className="flex flex-col items-center md:items-start">
            <p
              className="text-[14px] text-[#6B6B6B] leading-relaxed"
              style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
            >
              84 W 100 N<br />
              Logan, UT 84321<br />
              <br />
              <a href="tel:13854329864" className="hover:text-[#F5F5F5] transition-colors duration-200">
                (385) 432-9864
              </a>
              <br />
              <br />
              Mon &ndash; Sat &middot; 11am &ndash; 6:30pm
            </p>
          </div>

          {/* Col 3: Social */}
          <div className="flex flex-col items-center md:items-start">
            <p
              className="text-[12px] font-[600] uppercase tracking-[0.1em] text-[#6B6B6B] mb-4"
              style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
            >
              FOLLOW US
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/44thstreettattoo"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors duration-200"
                aria-label="44th Street Tattoo on Instagram"
              >
                <Instagram />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61554511067119"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#A3A3A3] hover:text-[#F5F5F5] transition-colors duration-200"
                aria-label="44th Street Tattoo on Facebook"
              >
                <Facebook />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-[#1F1F1F] mt-10 pt-6 text-center">
          <p
            className="text-[12px] text-[#6B6B6B]"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            &copy; {new Date().getFullYear()} 44th Street Tattoo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
