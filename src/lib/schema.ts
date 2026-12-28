import {
  BUSINESS_INFO,
  FAQS,
  HERO_IMAGE,
  SERVICE_DISCIPLINES,
  SITE_URL,
} from '../data/businessData';
import {SITE_DESCRIPTION, SITE_TITLE} from './seo';

const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const WEBPAGE_ID = `${SITE_URL}/#webpage`;

/** Produces a schema.org `@graph` covering the contractor entity, website, FAQ and services. */
export function getSiteSchema() {
  const areaServed = BUSINESS_INFO.serviceRegions.map((region) => ({
    '@type': region.includes('Region') ? 'AdministrativeArea' : 'City',
    name: region,
  }));

  const services = SERVICE_DISCIPLINES.map((discipline) => ({
    '@type': 'Offer',
    itemOffered: {
      '@type': 'Service',
      '@id': `${SITE_URL}/#service-${discipline.id}`,
      name: discipline.title,
      serviceType: discipline.title,
      description: discipline.summary,
      provider: {'@id': BUSINESS_ID},
      areaServed,
    },
  }));

  const contactPoints = BUSINESS_INFO.phones.map((phone) => ({
    '@type': 'ContactPoint',
    telephone: phone.href.replace('tel:', ''),
    contactType: 'customer service',
    areaServed: 'IN',
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'GeneralContractor',
        '@id': BUSINESS_ID,
        name: BUSINESS_INFO.name,
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
          width: 512,
          height: 512,
        },
        image: [
          `${SITE_URL}${HERO_IMAGE.src}`,
          ...SERVICE_DISCIPLINES.map((discipline) => `${SITE_URL}${discipline.imagePath}`),
        ],
        description: BUSINESS_INFO.aboutOverview,
        slogan: BUSINESS_INFO.tagline,
        telephone: BUSINESS_INFO.phones[0].href.replace('tel:', ''),
        email: BUSINESS_INFO.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress:
            '1st Floor, Flat No. 109, Fresca Wing D, 16th Street, Multilevel Parking, Palava City Phase 2',
          addressLocality: 'Kalyan',
          addressRegion: 'Maharashtra',
          postalCode: '421204',
          addressCountry: 'IN',
        },
        vatID: BUSINESS_INFO.gstin,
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
            opens: '09:30',
            closes: '19:00',
          },
        ],
        areaServed,
        contactPoint: contactPoints,
        sameAs: [BUSINESS_INFO.instagramUrl],
        knowsAbout: [
          'Turnkey interior contracting',
          'Civil and interior finishing',
          'Structural masonry and RCC modifications',
          'Waterproofing',
          'Vitrified and marble tiling',
          'Gypsum and grid false ceilings',
          'POP punning and wall mouldings',
          'Modular kitchens and wardrobes',
          'Custom carpentry and joinery',
          'Acoustic wall paneling',
          'Concealed electrical wiring',
          'Distribution board setup',
          'Architectural LED profile lighting',
          'HVAC ducting coordination',
          'Concealed sanitary plumbing',
          'Residential and commercial fit-outs',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Turnkey civil and interior contracting services',
          itemListElement: services,
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: `${SITE_URL}/`,
        name: BUSINESS_INFO.name,
        inLanguage: 'en-IN',
        publisher: {'@id': BUSINESS_ID},
      },
      {
        '@type': 'WebPage',
        '@id': WEBPAGE_ID,
        url: `${SITE_URL}/`,
        name: `${SITE_TITLE} | ${BUSINESS_INFO.name}`,
        description: SITE_DESCRIPTION,
        inLanguage: 'en-IN',
        isPartOf: {'@id': WEBSITE_ID},
        about: {'@id': BUSINESS_ID},
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/og-image.jpg`,
          width: 1200,
          height: 630,
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        isPartOf: {'@id': WEBPAGE_ID},
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
