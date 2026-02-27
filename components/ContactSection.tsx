import Instagram from '@/components/icons/Instagram'
import Facebook from '@/components/icons/Facebook'

export default function ContactSection() {
  return (
    <section className="bg-[#0A0A0A] py-16 px-6" aria-label="Contact and location">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16">
          {/* Info Column — 5/12 on desktop */}
          <div className="md:col-span-5 flex flex-col gap-10">
            {/* Address */}
            <div>
              <p
                className="text-[12px] font-[600] uppercase tracking-[0.1em] text-[#6B6B6B] mb-2"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                ADDRESS
              </p>
              <a
                href="https://maps.google.com/?q=84+W+100+N+Logan+UT+84321"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[18px] text-[#F5F5F5] hover:underline underline-offset-2 transition-colors duration-200 block"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                84 W 100 N, Logan, UT 84321
              </a>
            </div>

            {/* Phone */}
            <div>
              <p
                className="text-[12px] font-[600] uppercase tracking-[0.1em] text-[#6B6B6B] mb-2"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                PHONE
              </p>
              <a
                href="tel:13854329864"
                className="text-[18px] text-[#F5F5F5] hover:underline underline-offset-2 transition-colors duration-200 block"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                (385) 432-9864
              </a>
            </div>

            {/* Hours */}
            <div>
              <p
                className="text-[12px] font-[600] uppercase tracking-[0.1em] text-[#6B6B6B] mb-2"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                HOURS
              </p>
              <p
                className="text-[18px] text-[#F5F5F5] leading-relaxed"
                style={{ fontFamily: 'var(--font-inter), Arial, sans-serif' }}
              >
                Monday &ndash; Saturday
                <br />
                11:00am &ndash; 6:30pm
              </p>
            </div>

            {/* Social */}
            <div>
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

          {/* Map Column — 7/12 on desktop */}
          <div className="md:col-span-7">
            <iframe
              src="https://maps.google.com/maps?q=84+W+100+N+Logan+UT+84321&output=embed"
              className="w-full rounded-lg border border-[#2A2A2A]"
              style={{ aspectRatio: '4/3' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="44th Street Tattoo Location"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
