{/* Note: "Tattoos are a way of expressing yourself without saying a word." is attributed to Travis Barker as a paraphrase of his documented ethos. Verify exact wording before launch. */}

export default function TravisBarkerFeature() {
  return (
    <section className="bg-[#111111] py-24" aria-label="Culture feature">
      <div className="max-w-3xl mx-auto text-center px-6">
        {/* Overline */}
        <p className="text-[12px] font-[600] uppercase tracking-[0.15em] text-[#6B6B6B] mb-8"
           style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}>
          INK ICONS
        </p>

        {/* Decorative quote mark */}
        <div
          className="text-[#F5F5F5] leading-none mb-[-32px] select-none"
          style={{
            fontFamily: 'var(--font-playfair), Georgia, serif',
            fontSize: '96px',
            opacity: 0.12,
          }}
          aria-hidden="true"
        >
          &ldquo;
        </div>

        {/* Quote */}
        <blockquote>
          <p
            className="text-[22px] md:text-[28px] text-[#F5F5F5] leading-relaxed"
            style={{
              fontFamily: 'var(--font-playfair), Georgia, serif',
              fontStyle: 'italic',
            }}
          >
            Tattoos are a way of expressing yourself without saying a word.
          </p>

          {/* Attribution */}
          <footer
            className="mt-6 text-[14px] font-[500] text-[#A3A3A3] text-center"
            style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
          >
            &mdash; Travis Barker
          </footer>
        </blockquote>

        {/* Body Paragraph */}
        <p
          className="mt-10 max-w-[600px] mx-auto text-[16px] text-[#A3A3A3] leading-relaxed"
          style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
        >
          Tattoo culture went from underground to iconic&mdash;and musicians like Travis Barker helped lead that charge. A drummer who wore his ink as confidently as his Blink-182 anthems, Barker proved that tattoos weren&rsquo;t a rebellion against society; they were a statement of identity, creativity, and permanence. That philosophy runs through 44th Street. We don&rsquo;t follow trends. We create work that lasts, that means something, that marks the moment you decided who you are.
        </p>

        {/* Decorative divider */}
        <div className="w-20 h-px bg-[#2A2A2A] mx-auto mt-12" aria-hidden="true" />
      </div>
    </section>
  )
}
