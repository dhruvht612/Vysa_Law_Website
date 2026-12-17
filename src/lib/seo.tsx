import { useEffect } from 'react'
import { firm, addressLine } from '../data/firm'
import { ROUTER_MODE } from './router'

interface SeoProps {
  title: string
  description: string
  path: string
  jsonLd?: object[]
  noindex?: boolean
}

function setMeta(selector: string, attr: 'name' | 'property', key: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', value)
}

export const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  '@id': `${firm.url}/#firm`,
  name: firm.legalName,
  alternateName: firm.name,
  url: firm.url,
  slogan: firm.tagline,
  telephone: '+1-416-601-3676',
  email: firm.email,
  faxNumber: '+1-416-601-3677',
  address: {
    '@type': 'PostalAddress',
    streetAddress: firm.address.street,
    addressLocality: firm.address.city,
    addressRegion: firm.address.region,
    postalCode: firm.address.postal,
    addressCountry: firm.address.country,
  },
  areaServed: [{ '@type': 'City', name: 'Brampton' }, { '@type': 'AdministrativeArea', name: 'Peel Region' }, { '@type': 'AdministrativeArea', name: 'Greater Toronto Area' }],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' }],
  knowsLanguage: ['en', 'gu', 'hi'],
  knowsAbout: ['Real estate law', 'Family law', 'Civil litigation', 'Business law', 'Wills and estates', 'Immigration law'],
  founder: { '@type': 'Person', name: firm.attorney.name, jobTitle: firm.attorney.role, knowsLanguage: ['en', 'gu', 'hi'] },
  description: `Law firm at ${addressLine}.`,
}

/** Sets title, description, canonical, Open Graph and JSON-LD for the current route. */
const NO_LD: object[] = []
export function Seo({ title, description, path, jsonLd = NO_LD, noindex }: SeoProps) {
  useEffect(() => {
    document.title = title
    const url = firm.url + (path === '/' ? '/' : path)
    setMeta('meta[name="description"]', 'name', 'description', description)
    setMeta('meta[property="og:title"]', 'property', 'og:title', title)
    setMeta('meta[property="og:description"]', 'property', 'og:description', description)
    setMeta('meta[property="og:url"]', 'property', 'og:url', url)
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex,follow' : 'index,follow')
    let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
    if (ROUTER_MODE === 'browser' && !noindex) {
      if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
      link.href = url
    } else link?.remove()
    const nodes = [orgJsonLd, ...jsonLd].map((obj) => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.dataset.route = 'ld'
      s.textContent = JSON.stringify(obj)
      document.head.appendChild(s)
      return s
    })
    return () => nodes.forEach((n) => n.remove())
  }, [title, description, path, noindex, jsonLd])
  return null
}

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: firm.url + it.path })),
})

export const faqLd = (faq: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
})
