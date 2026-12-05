import {
  cityEthiopia,
  cityUSA,
  email,
  facebook,
  geoEthiopia,
  geoUSA,
  github,
  instagram,
  linkedin,
  logo,
  phone,
  phoneEthiopia,
  postalCodeUSA,
  siteName,
  siteUrl,
  stateUSA,
  streetEthiopia,
  streetUSA,
} from '@/constants';
import { build, growth, type Faq, type PodTier } from '@/content/pods';

/**
 * Structured data for the homepage.
 *
 * Restored during the M7 cutover. The old marketing homepage carried
 * Organization, WebSite, two LocalBusiness records and a navigation list, and
 * deleting that page in M7.2 took all of it with it. That layer was the
 * strongest SEO asset in the original codebase, so it is rebuilt here rather
 * than lost, with the descriptions updated to the current positioning.
 *
 * Extracted into lib rather than inlined so the next page that needs a
 * builder does not copy one.
 */

const logoUrl = `${siteUrl}${logo}`;

/** One identity for the company, so every page's structured data points at it. */
export const ORG_ID = `${siteUrl}/#organization`;

/** The Company Profile 2026 cover subhead, verbatim — both engines, one line. */
const POSITIONING =
  'Custom AI & software builds, and embedded talent strictly vetted to high global standards. Two engines, one firm.';

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: siteName,
  url: siteUrl,
  logo: logoUrl,
  description: POSITIONING,
  email,
  telephone: phone,
  address: [
    {
      '@type': 'PostalAddress',
      streetAddress: streetUSA,
      addressLocality: cityUSA,
      addressRegion: stateUSA,
      postalCode: postalCodeUSA,
      addressCountry: 'US',
    },
    {
      '@type': 'PostalAddress',
      streetAddress: streetEthiopia,
      addressLocality: cityEthiopia,
      addressCountry: 'ET',
    },
  ],
  sameAs: [linkedin, instagram, facebook, github],
  knowsAbout: [
    'Embedded engineering teams',
    'Custom software development',
    'AI engineering',
    'Cloud infrastructure',
    'Managed business operations',
  ],
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteName,
  url: siteUrl,
};

/**
 * The old version emitted a bare ARRAY of SiteNavigationElement, which is not
 * valid structured data on its own. Wrapped in an ItemList so it parses.
 */
export const siteNavigationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: `${siteName} navigation`,
  itemListElement: [
    { name: 'Growth Pods', url: `${siteUrl}/pods/growth` },
    { name: 'Build Pods', url: `${siteUrl}/pods/build` },
    { name: 'Our Work', url: `${siteUrl}/work` },
    { name: 'Careers', url: `${siteUrl}/careers` },
    { name: 'Contact', url: `${siteUrl}/contact` },
  ].map((item, i) => ({
    '@type': 'SiteNavigationElement',
    position: i + 1,
    name: item.name,
    url: item.url,
  })),
};

export const addisOfficeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}/#addis-engineering-centre`,
  name: `${siteName} — Engineering centre`,
  description:
    'Engineering centre in Addis Ababa, Ethiopia. Embedded engineering teams, custom software and AI systems for companies in the US, UK and across Africa.',
  url: siteUrl,
  logo: logoUrl,
  image: logoUrl,
  telephone: phoneEthiopia,
  email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: streetEthiopia,
    addressLocality: cityEthiopia,
    addressCountry: 'ET',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: geoEthiopia.latitude,
    longitude: geoEthiopia.longitude,
  },
  priceRange: '$$',
  sameAs: [linkedin, instagram, facebook, github],
};

export const usOfficeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${siteUrl}/#us-registered-office`,
  name: `${siteName}, LLC`,
  description:
    'Registered office in Middletown, Delaware. Contracting entity for all engagements, under US law with full IP assignment.',
  url: siteUrl,
  logo: logoUrl,
  image: logoUrl,
  telephone: phone,
  email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: streetUSA,
    addressLocality: cityUSA,
    addressRegion: stateUSA,
    postalCode: postalCodeUSA,
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: geoUSA.latitude,
    longitude: geoUSA.longitude,
  },
  priceRange: '$$',
  sameAs: [linkedin, instagram, facebook, github],
};

export const homepageJsonLd = [
  organizationJsonLd,
  websiteJsonLd,
  siteNavigationJsonLd,
  addisOfficeJsonLd,
  usOfficeJsonLd,
];

/* ------------------------------------------------------------------ pods
   Structured data for /pods/growth and /pods/build. Built from
   content/pods.ts so the prices in the markup can never drift from the
   prices on the page.
   ------------------------------------------------------------------------ */

/** "$5,000" or "from $15,000" to 5000 / 15000. */
function dollars(price: string): number {
  return Number(price.replace(/[^0-9.]/g, ''));
}

function tierOffer(tier: PodTier, pageUrl: string) {
  const amount = dollars(tier.price);
  const isFrom = /^from\b/i.test(tier.price);
  return {
    '@type': 'Offer',
    name: tier.name,
    description: tier.summary,
    url: pageUrl,
    priceCurrency: 'USD',
    ...(isFrom ? {} : { price: amount }),
    priceSpecification: {
      '@type': 'UnitPriceSpecification',
      priceCurrency: 'USD',
      ...(isFrom ? { minPrice: amount } : { price: amount }),
      unitText: 'MONTH',
    },
  };
}

function faqPage(items: readonly Faq[], pageUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

function podJsonLd({
  path,
  name,
  serviceType,
  description,
  tiers,
  extraOffers,
  faq,
}: {
  path: string;
  name: string;
  serviceType: string;
  description: string;
  tiers: PodTier[];
  extraOffers: object[];
  faq: readonly Faq[];
}) {
  const url = `${siteUrl}${path}`;
  const serviceId = `${url}#service`;
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': serviceId,
      name,
      serviceType,
      description,
      url,
      provider: { '@id': ORG_ID },
      // The profile's "clients across the US, Europe, and Africa".
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Place', name: 'Europe' },
        { '@type': 'Place', name: 'Africa' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${name} pricing`,
        itemListElement: [...tiers.map((t) => tierOffer(t, url)), ...extraOffers],
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url,
      url,
      name,
      description,
      about: { '@id': serviceId },
      isPartOf: { '@type': 'WebSite', name: siteName, url: siteUrl },
    },
    {
      // Two levels: /pods itself only redirects to /pods/growth.
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
        { '@type': 'ListItem', position: 2, name, item: url },
      ],
    },
    faqPage(faq, url),
  ];
}

export const growthPodsJsonLd = podJsonLd({
  path: '/pods/growth',
  name: 'Growth Pods',
  serviceType: 'Dedicated sales and marketing team',
  description: growth.metaDescription,
  tiers: growth.tiers,
  extraOffers: [
    {
      '@type': 'Offer',
      name: 'Executive dashboard licensing fee',
      description: 'One-time fee at contract signature, covering creation and integration of the executive dashboard.',
      price: 3000,
      priceCurrency: 'USD',
    },
  ],
  faq: growth.faq,
});

export const buildPodsJsonLd = podJsonLd({
  path: '/pods/build',
  name: 'Build Pods',
  serviceType: 'Embedded software development team',
  description: build.metaDescription,
  tiers: build.tiers,
  extraOffers: [
    {
      '@type': 'Offer',
      name: 'Sustain maintenance plan',
      description: 'Maintenance when there is no continuous build: Essential, Growth or Dedicated plans.',
      priceCurrency: 'USD',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'USD',
        minPrice: 950,
        unitText: 'MONTH',
      },
    },
  ],
  faq: build.faq,
});
