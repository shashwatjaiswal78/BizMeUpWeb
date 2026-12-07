// Site-wide settings. Values in [square brackets] are placeholders
// awaiting real details from BizMeUp (CLAUDE.md section 12).

export const site = {
  name: 'BizMeUp',
  tagline: 'Turning Business Challenges into Success Stories',
  location: 'Lucknow, India',
  // Shown in the footer
  country: 'India',
  email: 'mail.bizmeup@gmail.com',
  phone: { label: '+91 73091 38731', href: 'tel:+917309138731' },
  instagram: { label: 'Instagram', url: 'https://www.instagram.com/bizmeup.in/' },
  linkedin: { label: 'LinkedIn', url: 'https://www.linkedin.com/company/biz-me-up-india/' },
  // Digits only with country code
  whatsappNumber: '917309138731',
  whatsappMessage: "Hi BizMeUp, I’d like a free visibility audit.",
};

/** Office addresses, shown on the contact page. The first is the head office (also used in LocalBusiness schema). */
export const offices: { city: string; label?: string; lines: string[] }[] = [
  { city: 'Lucknow', label: 'Head Office', lines: ['41, Eldeco Greens, Gomti Nagar,', 'Lucknow, 226010'] },
  { city: 'Mumbai (Thane)', lines: ['Solus, Hiranandani Business Park,', '1511, Thane, Maharashtra 400607'] },
  { city: 'Gurgaon', lines: ['J-307, Rail Vihar, Sector 15, Part II,', 'Gurgaon, 122001'] },
];

/** Google Maps search link for an office address. */
export const mapsUrl = (lines: string[]) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(lines.join(' ').replace(/,\s*$/, ''))}`;

export const nav: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  {
    label: 'Services',
    href: '/services/',
    children: [
      { label: 'Website Design & Development', href: '/services/websites/' },
      { label: 'Social Media Management', href: '/services/social-media/' },
      { label: 'Google Business Profile Management', href: '/services/google-business-profile-management/' },
      { label: 'SEO & Content Marketing', href: '/services/seo-and-blogs/' },
      { label: 'Performance Marketing', href: '/services/performance-marketing/' },
      { label: 'Marketing Automation', href: '/services/automations/' },
    ],
  },
  {
    label: 'Industries',
    href: '/industries/',
    children: [
      { label: 'Restaurants & Cafés', href: '/industries/restaurants-cafes/' },
      { label: 'Hotels & Hospitality', href: '/industries/hotels-hospitality/' },
      { label: 'Healthcare', href: '/industries/healthcare/' },
      { label: 'Real Estate', href: '/industries/real-estate/' },
      { label: 'Interior Design & Architecture', href: '/industries/interior-design-architecture/' },
      { label: 'Education & Coaching', href: '/industries/education-coaching/' },
      { label: 'Events & Entertainment', href: '/industries/events-entertainment/' },
      { label: 'Fashion & Retail', href: '/industries/fashion-retail/' },
      { label: 'Professional Services', href: '/industries/professional-services/' },
    ],
  },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const auditHref = '/#audit';

/** wa.me link with a pre-filled message. */
export function whatsappUrl(message: string = site.whatsappMessage): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** "Enquire Now" on a package or service: a WhatsApp message naming what they asked about. */
export const enquireHref = (interest: string) => whatsappUrl(`Hi BizMeUp, I’d like to enquire about: ${interest}.`);
