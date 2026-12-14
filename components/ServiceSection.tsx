export default function ServiceSection() {
  return (
    <section className="bg-[#0A0A0A] py-16 px-6" aria-label="Our services">
      <div className="max-w-5xl mx-auto">
        <h2
          className="sr-only"
        >
          Custom Tattoo and Piercing Services in Logan, Utah
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Tattoo Card */}
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-10">
            {/* Needle Icon */}
            <div className="flex justify-center">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#6B6B6B]"
                aria-hidden="true"
              >
                {/* Tattoo machine / needle representation */}
                <line x1="12" y1="36" x2="36" y2="12" />
                <line x1="36" y1="12" x2="40" y2="8" />
                <line x1="12" y1="36" x2="10" y2="42" />
                <circle cx="36" cy="12" r="4" />
                <line x1="20" y1="28" x2="28" y2="20" />
              </svg>
            </div>

            {/* Title */}
            <h3
              className="text-[24px] font-[700] uppercase tracking-wider text-[#F5F5F5] text-center mt-6"
              style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
            >
              TATTOOS
            </h3>

            {/* Service List */}
            <ul className="mt-8 space-y-6" role="list">
              <li>
                <div className="flex gap-3">
                  <span className="text-[#6B6B6B] flex-shrink-0 mt-0.5">&mdash;</span>
                  <div>
                    <p className="text-[#A3A3A3] font-[500]" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Custom Designs
                    </p>
                    <p className="text-[14px] text-[#6B6B6B] mt-1 leading-relaxed" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Bring your vision or collaborate with your artist to develop something entirely new.
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex gap-3">
                  <span className="text-[#6B6B6B] flex-shrink-0 mt-0.5">&mdash;</span>
                  <div>
                    <p className="text-[#A3A3A3] font-[500]" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Cover-Ups &amp; Rework
                    </p>
                    <p className="text-[14px] text-[#6B6B6B] mt-1 leading-relaxed" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Existing piece doesn&rsquo;t reflect who you are anymore? We can fix that.
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex gap-3">
                  <span className="text-[#6B6B6B] flex-shrink-0 mt-0.5">&mdash;</span>
                  <div>
                    <p className="text-[#A3A3A3] font-[500]" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Touch-Ups &amp; Maintenance
                    </p>
                    <p className="text-[14px] text-[#6B6B6B] mt-1 leading-relaxed" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Keep your tattoos vibrant and sharp. We&rsquo;re here for the long haul.
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex gap-3">
                  <span className="text-[#6B6B6B] flex-shrink-0 mt-0.5">&mdash;</span>
                  <div>
                    <p className="text-[#A3A3A3] font-[500]" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      All Styles
                    </p>
                    <p className="text-[14px] text-[#6B6B6B] mt-1 leading-relaxed" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Traditional &middot; Black &amp; Grey Realism &middot; Neo-Traditional &middot; Illustrative &middot; Fine Line &middot; Floral &middot; Ornamental &middot; Lettering
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>

          {/* Piercing Card */}
          <div className="bg-[#1A1A1A] border border-[#2A2A2A] rounded-lg p-10">
            {/* Ring/Circle Icon */}
            <div className="flex justify-center">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[#6B6B6B]"
                aria-hidden="true"
              >
                <circle cx="24" cy="24" r="14" />
                <circle cx="24" cy="24" r="6" />
                <line x1="24" y1="10" x2="24" y2="18" />
              </svg>
            </div>

            {/* Title */}
            <h3
              className="text-[24px] font-[700] uppercase tracking-wider text-[#F5F5F5] text-center mt-6"
              style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
            >
              PIERCINGS
            </h3>

            {/* Service List */}
            <ul className="mt-8 space-y-6" role="list">
              <li>
                <div className="flex gap-3">
                  <span className="text-[#6B6B6B] flex-shrink-0 mt-0.5">&mdash;</span>
                  <div>
                    <p className="text-[#A3A3A3] font-[500]" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Professional Body Piercing
                    </p>
                    <p className="text-[14px] text-[#6B6B6B] mt-1 leading-relaxed" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Precise, sterile, and thoughtful. Jalise brings expertise and care to every piercing.
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex gap-3">
                  <span className="text-[#6B6B6B] flex-shrink-0 mt-0.5">&mdash;</span>
                  <div>
                    <p className="text-[#A3A3A3] font-[500]" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Aftercare Support
                    </p>
                    <p className="text-[14px] text-[#6B6B6B] mt-1 leading-relaxed" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Full guidance on healing and long-term care included.
                    </p>
                  </div>
                </div>
              </li>
              <li>
                <div className="flex gap-3">
                  <span className="text-[#6B6B6B] flex-shrink-0 mt-0.5">&mdash;</span>
                  <div>
                    <p className="text-[#A3A3A3] font-[500]" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Your piercer
                    </p>
                    <p className="text-[14px] text-[#6B6B6B] mt-1 leading-relaxed" style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
                      Jalise &middot;{' '}
                      <a
                        href="https://www.instagram.com/piercings.by.jalise"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#A3A3A3] transition-colors duration-200 underline underline-offset-2"
                      >
                        @piercings.by.jalise
                      </a>
                    </p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p
            className="text-[16px] text-[#A3A3A3]"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            Walk in anytime. DM your artist. Or give us a call.
          </p>
          <a
            href="tel:13854329864"
            className="inline-block mt-4 text-[24px] font-[600] text-[#F5F5F5] hover:text-white transition-colors duration-200"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            (385) 432-9864
          </a>
        </div>
      </div>
    </section>
  )
}
