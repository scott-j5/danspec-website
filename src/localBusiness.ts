import { depot, depotLatLng, email, LOGO, phoneHref, towns } from './data.js'

const siteUrl = 'https://danspec.com.au'

function postalAddress(value: string) {
  const match = value.match(/^(.+),\s+(.+)\s+([A-Z]{2,3})\s+(\d{4})$/)
  if (!match) {
    return {
      '@type': 'PostalAddress',
      streetAddress: value,
      addressCountry: 'AU',
    }
  }
  return {
    '@type': 'PostalAddress',
    streetAddress: match[1],
    addressLocality: match[2],
    addressRegion: match[3],
    postalCode: match[4],
    addressCountry: 'AU',
  }
}

export function localBusiness() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Danspec Civil',
    description:
      'Civil construction in Echuca and across the Murray: roads, drainage, subdivisions and utility infrastructure.',
    url: siteUrl,
    image: `${siteUrl}/${LOGO}`,
    telephone: phoneHref.replace('tel:', ''),
    email,
    address: postalAddress(depot),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: depotLatLng[0],
      longitude: depotLatLng[1],
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:00',
      closes: '17:00',
    },
    areaServed: towns.map((name: string) => ({
      '@type': 'City',
      name,
    })),
  }
}

export function localBusinessJsonLd() {
  return JSON.stringify(localBusiness()).replace(/</g, '\\u003c')
}
