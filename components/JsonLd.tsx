import { SITE_URL, tattooArtistCount } from '@/lib/site'

export default function JsonLd() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'TattooParlor',
    name: '44th Street Tattoo',
    url: SITE_URL,
    telephone: '+13854329864',
    image: `${SITE_URL}/shop_exterior.jpeg`,
    description:
      `Custom tattoos and professional piercings in Logan, Utah. ${tattooArtistCount} tattoo artists specializing in traditional, black and grey realism, neo-traditional, illustrative, fine line, floral, ornamental, and lettering styles. Walk-ins welcome.`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '84 W 100 N',
      addressLocality: 'Logan',
      addressRegion: 'UT',
      postalCode: '84321',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 41.7351,
      longitude: -111.8341,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '11:00',
        closes: '18:30',
      },
    ],
    sameAs: [
      'https://www.instagram.com/44thstreettattoo',
      'https://www.facebook.com/profile.php?id=61554511067119',
    ],
    hasMap: 'https://maps.google.com/?q=84+W+100+N+Logan+UT+84321',
    priceRange: '$$',
    currenciesAccepted: 'USD',
    paymentAccepted: 'Cash, Credit Card',
    areaServed: [
      {
        '@type': 'City',
        name: 'Logan',
        containedInPlace: {
          '@type': 'State',
          name: 'Utah',
        },
      },
      {
        '@type': 'City',
        name: 'Cache Valley',
      },
    ],
    serviceType: [
      'Custom Tattoos',
      'Traditional Tattoos',
      'Realism Tattoos',
      'Blackwork Tattoos',
      'Illustrative Tattoos',
      'Fine Line Tattoos',
      'Geometric Tattoos',
      'Neo-Traditional Tattoos',
      'Lettering Tattoos',
      'Cover-Up Tattoos',
      'Professional Body Piercing',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}
