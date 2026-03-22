import { useEffect } from 'react';

const SITE_URL = import.meta.env.VITE_SITE_URL ?? 'https://brandoslawn.com.au';

const schemaData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'LocalBusiness',
      '@id': `${SITE_URL}/#business`,
      name: "Brando's Lawn and Garden Maintenance",
      image: 'https://public.readdy.ai/ai/img_res/1f34382f-2c53-4c9e-8e56-ed221fff1ca4.png',
      logo: 'https://public.readdy.ai/ai/img_res/1f34382f-2c53-4c9e-8e56-ed221fff1ca4.png',
      url: SITE_URL,
      telephone: '0401428626',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '0401428626',
        contactType: 'customer service',
        areaServed: 'AU',
        availableLanguage: 'English',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '110-112 Boxer Avenue',
        addressLocality: 'Shailer Park',
        addressRegion: 'QLD',
        postalCode: '4128',
        addressCountry: 'AU',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -27.6556,
        longitude: 153.1736,
      },
      areaServed: [
        { '@type': 'City', name: 'Logan' },
        { '@type': 'City', name: 'Brisbane' },
        { '@type': 'AdministrativeArea', name: 'Bayside' },
        { '@type': 'City', name: 'Gold Coast' },
      ],
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '07:00',
          closes: '17:00',
        },
      ],
      priceRange: '$$',
      description:
        "Professional lawn mowing, garden maintenance, hedge trimming & yard cleanup in Shailer Park QLD 4128. Serving Logan, Brisbane, Bayside and Gold Coast areas. Expert lawn care Gold Coast and hedge pruning services.",
      sameAs: [],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Brando's Lawn and Garden Maintenance QLD and Brisbane",
      description:
        'Professional lawn and garden maintenance services — lawn mowing Brisbane Bayside, lawn care Gold Coast, garden maintenance Logan. Servicing QLD including Brisbane and Gold Coast areas.',
    },
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: "Lawn and Garden Maintenance QLD and Brisbane | Brando's",
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#business` },
      dateModified: '2026-03-21',
      breadcrumb: { '@id': `${SITE_URL}/#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: SITE_URL,
        },
      ],
    },
    {
      '@type': 'Service',
      name: 'Lawn Mowing & Garden Maintenance QLD',
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: [
        { '@type': 'City', name: 'Logan' },
        { '@type': 'City', name: 'Brisbane' },
        { '@type': 'AdministrativeArea', name: 'Bayside' },
        { '@type': 'City', name: 'Gold Coast' },
      ],
      serviceType: 'Lawn & Garden Maintenance',
      description:
        'Lawn mowing Brisbane Bayside, lawn care Gold Coast, garden maintenance Logan, hedge trimming, hedge pruning, yard cleanup Gold Coast QLD, weeding, and general yard maintenance for residential and rental properties across QLD.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: "What areas does Brando's Lawn and Garden Maintenance service?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: "We proudly service the Logan Area, Brisbane Area, Bayside Area, and Gold Coast Area including Labrador, Southport, Biggera Waters, Parkwood, Helensvale, Runaway Bay and surrounds.",
          },
        },
        {
          '@type': 'Question',
          name: "Where is Brando's Lawn and Garden Maintenance based?",
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We are based at 110-112 Boxer Avenue, Shailer Park QLD 4128.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I get a free quote for lawn care in Logan or Brisbane?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Simply contact us via phone at 0401428626 or fill out the contact form on our website. We respond quickly and offer free, no-obligation quotes.',
          },
        },
      ],
    },
  ],
};

export default function SEOHead() {
  useEffect(() => {
    const existingScript = document.getElementById('schema-org-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    const script = document.createElement('script');
    script.id = 'schema-org-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(schemaData);
    document.head.appendChild(script);

    return () => {
      const s = document.getElementById('schema-org-jsonld');
      if (s) s.remove();
    };
  }, []);

  return null;
}
