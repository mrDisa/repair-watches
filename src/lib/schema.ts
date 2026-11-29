import { site } from '../data/site';
import { services, type Service } from '../data/services';

const abs = (p: string) => site.url + p;
export const businessId = abs('/#business');

export function businessSchema() {
  const sameAs = [site.yandexMapsUrl, site.twoGisUrl, site.avitoUrl].filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': businessId,
    name: site.name,
    description: `Ремонт настенных часов в ${site.city}: механические, кварцевые, с боем и кукушкой. Опыт мастера — ${site.experienceYears} лет.`,
    url: abs('/'),
    telephone: site.phone,
    image: abs('/img/og.png'),
    priceRange: '₽₽',
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: 'RU',
      ...(site.address ? { streetAddress: site.address } : {}),
    },
    areaServed: { '@type': 'City', name: site.city },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Ремонт настенных часов в Ставрополе',
      itemListElement: services.map((s) => ({
        '@type': 'Offer',
        url: abs(`/uslugi/${s.slug}/`),
        priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'RUB', minPrice: s.priceFrom },
        itemOffered: { '@type': 'Service', name: s.name, url: abs(`/uslugi/${s.slug}/`) },
      })),
    },
    ...(sameAs.length ? { sameAs } : {}),
  };
}

export function serviceSchema(s: Service) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.h1,
    serviceType: s.name,
    description: s.seoDesc,
    url: abs(`/uslugi/${s.slug}/`),
    provider: { '@id': businessId },
    areaServed: { '@type': 'City', name: site.city },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'RUB',
      priceSpecification: { '@type': 'PriceSpecification', priceCurrency: 'RUB', minPrice: s.priceFrom },
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.href),
    })),
  };
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': abs('/#website'),
    url: abs('/'),
    name: 'Мастер Карен — ремонт настенных часов в Ставрополе',
    inLanguage: 'ru-RU',
    publisher: { '@id': businessId },
  };
}

export function webPageSchema(path: string, title: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': path === '/kontakty/' ? 'ContactPage' : path === '/o-mastere/' ? 'AboutPage' : 'WebPage',
    '@id': abs(path + '#webpage'),
    url: abs(path),
    name: title,
    description,
    inLanguage: 'ru-RU',
    isPartOf: { '@id': abs('/#website') },
    about: { '@id': businessId },
  };
}
