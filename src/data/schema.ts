/* Hidden data that tells Google and AI tools who Chef Alan is.
   It reads from site.ts, so you rarely need to change this file. */
import { site } from './site';
import { services } from './services';

export const baseGraph = (base: string) => [
  { '@type': 'WebSite', '@id': `${base}#website`, url: base, name: site.name, alternateName: site.foodBrand, inLanguage: 'en', sameAs: [site.facebookProfile, site.facebookPage, site.instagram], publisher: { '@id': `${base}#business` } },
  {
    '@type': 'Person', '@id': `${base}#person`, name: site.name, alternateName: site.fullName, jobTitle: site.jobTitle, url: `${base}about/`,
    description: 'Maltese private chef with more than 25 years of cooking experience, working in Malta and moving to West Cork, Ireland, in January 2027.',
    nationality: 'Maltese', worksFor: { '@id': `${base}#business` },
    alumniOf: [{ '@type': 'EducationalOrganization', name: 'Institute of Tourism Studies, Malta' }, { '@type': 'EducationalOrganization', name: 'Ashburton Chefs Academy' }],
    knowsAbout: ['Private dining', 'Maltese cuisine', 'Mediterranean cooking', 'Handmade pasta', 'Sous vide cooking', 'Barbecue', 'Canapés', 'Yacht catering'],
    sameAs: [site.facebookProfile, site.facebookPage, site.instagram],
  },
  {
    '@type': 'ProfessionalService', '@id': `${base}#business`, name: site.name, alternateName: site.foodBrand, slogan: site.tagline, url: base,
    description: 'Private chef and catering for homes, villas, yachts and celebrations in West Cork, Ireland, and Malta.',
    image: `${base}og.jpg`, telephone: site.phoneLink, email: site.email,
    address: { '@type': 'PostalAddress', addressLocality: site.baseTown, addressCountry: site.baseCountry },
    areaServed: [{ '@type': 'AdministrativeArea', name: 'West Cork, Ireland' }, { '@type': 'Country', name: 'Malta' }],
    founder: { '@id': `${base}#person` },
    contactPoint: { '@type': 'ContactPoint', contactType: 'bookings', telephone: site.phoneLink, email: site.email, availableLanguage: 'en' },
    hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Private chef services', itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${base}services/${s.slug}/` } })) },
    sameAs: [site.facebookPage, site.instagram],
  },
];

export const crumbSchema = (crumbs: [string, string][], url: string, base: string) => ({
  '@type': 'BreadcrumbList', '@id': `${url}#breadcrumbs`,
  itemListElement: [['Home', '/'] as [string, string], ...crumbs].map(([name, href], i) => ({ '@type': 'ListItem', position: i + 1, name, item: new URL(href, base).href })),
});
export const faqSchema = (faqs: { q: string; a: string }[], url: string) => ({
  '@type': 'FAQPage', '@id': `${url}#faq`,
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
