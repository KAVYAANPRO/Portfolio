import { Portfolio } from '@/components/Portfolio';
import { profile } from '@/data/profile';
import { socials } from '@/data/socials';
import { getSiteUrl } from '@/lib/site-url';

export default function Home() {
  const siteUrl = getSiteUrl();
  const sameAs = socials.map((s) => s.href).filter((href): href is string => Boolean(href));

  const personJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    url: siteUrl,
    jobTitle: 'Independent Developer & Creative Technologist',
    description: profile.intro,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Ahmedabad',
      addressCountry: 'IN',
    },
    sameAs,
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: profile.name,
    url: siteUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, '\\u003c') }}
      />
      <Portfolio />
    </>
  );
}
