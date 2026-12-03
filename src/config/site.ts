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
