import { business, serviceArea, showSampleDirectory } from '../content/business.ts';
import { neighbourhoods } from '../content/neighbourhoods.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

/** RealEstateAgent structured data derived from typed content. */
export function businessStructuredData() {
  const url = absoluteUrl('/');
  const { address, email, phone, hours } = business;
  const openingHoursSpecification = hours
    .filter(entry => entry.opens && entry.closes)
    .map(entry => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${entry.day}`,
      opens: entry.opens,
      closes: entry.closes,
    }));
  const areaServed = serviceArea
    ? (showSampleDirectory ? neighbourhoods.map(area => `${area.name}, ${serviceArea}`) : [serviceArea])
        .map(name => ({ '@type': 'Place', name }))
    : [];
  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: site.name,
    description: site.description || business.introduction,
    email,
    ...(phone ? { telephone: phone } : {}),
    ...(url ? { url } : {}),
    ...(address ? {
      address: {
        '@type': 'PostalAddress',
        streetAddress: address.street,
        addressLocality: address.city,
        ...(address.region ? { addressRegion: address.region } : {}),
        ...(address.postcode ? { postalCode: address.postcode } : {}),
        addressCountry: address.country,
      },
    } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
    ...(areaServed.length ? { areaServed } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
