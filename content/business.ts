import { parseOpeningHours, summarizeHours, type OpeningHours } from '../lib/hours.ts';

// Jamstacks setup rewrites these literals. Name, search description and time zone are in site.config.json.
export const headline: string = "Your rental, properly kept.";
export const introduction = "We find the right tenant, collect the rent, fix what breaks and send you a plain statement every month.";
export const publicEmail = "hello@alderkey.example";
export const publicPhone: string = "(503) 555-0142";
export const maintenanceEmail: string = "maintenance@alderkey.example";
export const emergencyPhone: string = "(503) 555-0199";
export const serviceArea: string = "Portland, Oregon";
export const postalAddress = "Suite 410, 812 SW Alder Street\nPortland\nOR\n97205\nUS";
export const openingSchedule = "Mo-Fr 09:00–17:30; Sa 10:00–13:00";

export const showSampleDirectory: boolean = true;
const sampleNote: string = "Sample website for the Jamstacks gallery. Its people, figures and contact details are fictitious.";
const landmarkNote: string = "Half a block from Pioneer Courthouse Square. Visitors are welcome during office hours; appraisals happen at the property.";

const [street, city, region, postcode, country] = postalAddress.split('\n');
const locality = [city, region].filter(Boolean).join(', ');
const postalLocality = [locality, postcode].filter(Boolean).join(' ');
const address = street ? {
  street, city, region, postcode, country, locality, postalLocality, landmarkNote,
  formatted: [street, postalLocality, country].filter(Boolean).join(', '),
} : null;
const hours = parseOpeningHours(openingSchedule);

export const tenantContactFallback = 'Use the maintenance contacts in your lease or move-in packet.';

export interface BusinessAddress {
  /** Street address, including any suite. */
  street: string;
  /** City name. */
  city: string;
  /** State or region abbreviation. */
  region: string;
  /** Postal code. */
  postcode: string;
  country: string;
  locality: string;
  postalLocality: string;
  /** Short walking landmark for visitors. */
  landmarkNote: string;
  /** Single-line formatted address used for maps and structured data. */
  formatted: string;
}

export interface Business {
  introduction: string;
  address: BusinessAddress | null;
  /** Public general and appraisal email address. */
  email: string;
  /** Maintenance email for tenants of managed homes. */
  maintenanceEmail: string;
  /** Public office phone number. */
  phone: string;
  /** 24/7 emergency maintenance line for tenants of managed homes only. */
  emergencyPhone: string;
  /** Seven same-day office hours records (Monday through Sunday). */
  hours: readonly OpeningHours[];
  /** Human-readable summary of office hours for static displays. */
  hoursSummary: string;
  /** Fair housing notice displayed in the footer. */
  equalHousingStatement: string;
  /** Sample gallery disclaimer displayed in the footer. */
  sampleNote: string;
  /** Contact copy; the hosted form supports name, email and message only. */
  enquiries: {
    /** Contact page heading. */
    title: string;
    /** No booking, payment or delivery promises. */
    introduction: string;
    /** Suggestions for the message, not additional form inputs. */
    usefulToInclude: string[];
  };
}

export const business: Business = {
  introduction,
  address,
  email: publicEmail,
  maintenanceEmail,
  phone: publicPhone,
  emergencyPhone,
  hours,
  hoursSummary: summarizeHours(hours),
  equalHousingStatement: 'Equal Housing Opportunity. We apply written screening criteria consistently to every applicant.',
  sampleNote,
  enquiries: {
    title: 'Talk to our team',
    introduction:
      'Ask for a free rental appraisal, compare management plans or ask a leasing question. We’ll reply to arrange a time — sending a message is an enquiry, not a booked appointment or management agreement.',
    usefulToInclude: [
      'Property address or neighbourhood',
      'Home type, bedrooms and bathrooms',
      'Whether it is vacant, tenanted or your own home right now',
      'When you would like it rented',
      'Which plan you are interested in (Lease-Up, Full Management or Small Building)',
      'Good times for a walk-through at the property',
    ],
  },
};

/** Strip punctuation to produce a valid tel: href. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
