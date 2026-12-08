// Client testimonials, shown in the three testimonial cards on the homepage.
import type { ImageMetadata } from 'astro';

export interface Testimonial {
  /** Full name, as the client gave it */
  name: string;
  initials: string;
  /** Designation, only where the client gave one (never guessed) */
  designation?: string;
  /** Business name, shown in bold under the name */
  business: string;
  /** What the business does and where, shown after the business name */
  detail?: string;
  /** Client photo or business logo, in src/assets/testimonials/. Initials show until one is supplied. */
  photo?: ImageMetadata;
  quote: string;
  tone: 'orange' | 'mustard' | 'blue';
}

export const testimonials: Testimonial[] = [
  {
    name: 'Nishant Jaiswal',
    initials: 'NJ',
    designation: 'Co-Founder',
    business: 'Vina Alkohal Liquor Store',
    detail: 'Lucknow',
    quote:
      "The site was live in under three weeks and already getting enquiries. I've worked with agencies before but never had one be this responsive and clear at every step.",
    tone: 'orange',
  },
  {
    name: 'Nikhil Anand',
    initials: 'NA',
    business: 'Elemento',
    detail: 'Tiles and sanitaryware, Gorakhpur',
    quote:
      'We needed a website that could handle a large product catalogue and still load fast. BizMeUp delivered exactly that. The site is clean, professional, and our sales inquiries went up noticeably within the first month of going live. They understood our industry right away.',
    tone: 'mustard',
  },
  {
    name: 'Ahalya Sangeeta',
    initials: 'AS',
    business: 'Ahllya Mystic',
    detail: 'Lucknow',
    quote:
      'I wanted a website that felt spiritual and trustworthy, not generic. BizMeUp took the time to understand the soul of my practice and built something that truly reflects it. My clients frequently tell me the website made them feel comfortable reaching out. That says everything.',
    tone: 'blue',
  },
];
