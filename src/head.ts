import type { Mode } from './App'
import { business as b } from './business'

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Structured data: verified facts only. No rating, because self-published ratings break Google's rules. */
function localBusiness() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: b.name,
    telephone: b.phone.e164,
    address: {
      '@type': 'PostalAddress',
      ...(b.showAddress && { streetAddress: b.address.street }),
      addressLocality: b.address.city,
      addressRegion: b.address.region,
      postalCode: b.address.postalCode,
      addressCountry: 'US',
    },
    hasMap: b.googleProfile,
    ...(b.siteUrl && { url: `${b.siteUrl}/`, image: `${b.siteUrl}/images/og.jpg` }),
    ...(b.hours.length > 0 && {
      openingHoursSpecification: b.hours.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.schemaDays,
        opens: h.opens,
        closes: h.closes,
      })),
    }),
  }
}

export function renderHead(page: 'home' | 'privacy', mode: Mode): string {
  const home = page === 'home'
  const title = home ? `Handyman in Knoxville, TN | ${b.name}` : `Privacy | ${b.name}`
  const description = home
    ? `Need a handyman in Knoxville, TN? Call ${b.name} at ${b.phone.display} to talk through your home project and ask for an estimate.`
    : `How ${b.name} handles information on this website.`
  const base = b.siteUrl ?? ''
  const url = `${base}/${home ? '' : 'privacy.html'}`
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:locale" content="en_US">`,
    `<meta property="og:site_name" content="${esc(b.name)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    `<meta property="og:image" content="${base}/images/og.jpg">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="A front porch with a wooden door">`,
    `<meta name="twitter:card" content="summary_large_image">`,
  ]
  if (b.siteUrl) tags.push(`<link rel="canonical" href="${url}">`, `<meta property="og:url" content="${url}">`)
  if (mode === 'preview') tags.push(`<meta name="robots" content="noindex, nofollow">`)
  if (home) {
    const json = JSON.stringify(localBusiness()).replace(/</g, '\\u003c')
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }
  return tags.join('\n    ')
}
