// The single source for every price on the site. Pricing page, homepage teaser,
// service pages and industry pages all read from here.

export interface Plan {
  id: string;
  name: string;
  price: string;
  /** Shown after the price, e.g. "/month" or "onwards" */
  unit: string;
  summary?: string;
  features: string[];
  note?: string;
  featured?: boolean;
}

export const websitePlans: Plan[] = [
  {
    id: 'landing-page',
    name: 'Landing Page',
    price: '₹6,999',
    unit: 'onwards',
    summary: 'One focused page to get you online.',
    features: [
      'One-page website',
      'Up to about 6 to 7 sections',
      'Mobile-responsive design',
      'WhatsApp button',
      'Contact form',
      'Social media links',
      'Basic on-page SEO',
      'One revision round',
    ],
  },
  {
    id: 'basic-website',
    name: 'Basic Business Website',
    price: '₹14,999',
    unit: 'onwards',
    summary: 'The essentials for an established business.',
    features: ['4 to 5 pages', 'Responsive design', 'Contact form', 'WhatsApp integration', 'Basic SEO', 'Google Maps where relevant'],
  },
  {
    id: 'professional-website',
    name: 'Professional Website',
    price: '₹24,999',
    unit: 'onwards',
    summary: 'More pages, built to generate enquiries.',
    features: ['6 to 8 pages', 'Customised design', 'Enhanced functionality', 'Lead-generation features', 'Basic SEO'],
  },
  {
    id: 'premium-website',
    name: 'Premium Website',
    price: '₹34,999',
    unit: 'onwards',
    summary: 'A richer showcase for brands that need one.',
    features: ['8 to 10 pages', 'Advanced visual presentation', 'Enhanced functionality and integrations, as scoped'],
  },
  {
    id: 'ecommerce-website',
    name: 'E-commerce Website',
    price: '₹39,999',
    unit: 'onwards',
    summary: 'Sell your products online.',
    features: ['Online store', 'Product catalogue', 'Shopping cart', 'Checkout', 'Payment gateway integration', 'Basic store configuration'],
  },
];

export const websiteNote =
  'Domain, hosting, paid plugins, premium themes, professional photography and additional functionality may be charged separately. Revision rounds are agreed in your quote.';

const socialCommon = ['Content calendar', 'Captions and hashtags', 'Scheduling and publishing', 'Monthly report'];

export const socialPlans: (Plan & { quarterly: string })[] = [
  {
    id: 'social-starter',
    name: 'Starter',
    price: '₹18,000',
    unit: '/month',
    features: ['4 reels', '4 static or carousel posts', '8 stories', '1 shoot day', ...socialCommon],
    quarterly: '₹48,000 for 3 months',
  },
  {
    id: 'social-growth',
    name: 'Growth',
    price: '₹30,000',
    unit: '/month',
    features: ['6 reels', '6 static or carousel posts', '10 stories', 'Up to 2 shoot days', ...socialCommon],
    quarterly: '₹81,000 for 3 months',
  },
  {
    id: 'social-premium',
    name: 'Premium',
    price: '₹45,000',
    unit: '/month',
    features: ['10 reels', '8 static or carousel posts', '15 stories', 'Up to 2 shoot days', ...socialCommon],
    quarterly: '₹1,20,000 for 3 months',
  },
];

export const gbpPlan: Plan = {
  id: 'google-business-profile',
  name: 'Google Business Profile Management',
  price: '₹5,000',
  unit: '/month',
  features: [
    'Business information and category updates',
    'Services and product updates',
    'Business hours and special hours updates',
    '4 Google Business Profile posts a month',
    'Photo and video updates from your material',
    'Review monitoring and responses',
    'Monthly performance report',
  ],
};

export const gbpSetup = [
  { name: 'New profile setup and optimisation', price: '₹3,500', unit: 'one-time' },
  { name: 'Existing profile audit and optimisation', price: '₹2,500', unit: 'one-time' },
];

export const growthPackage: Plan = {
  id: 'digital-growth-package',
  name: 'Digital Growth Package',
  price: '₹32,999',
  unit: '/month',
  summary: 'Social media and Google visibility, planned together.',
  features: [
    '6 reels',
    '6 static or carousel posts',
    '10 stories',
    'Up to 2 shoot days',
    'Social media content planning and publishing',
    'Google Business Profile management',
    '4 Google posts a month',
    'Profile information updates',
    'Review monitoring and responses',
    'Monthly reporting',
    'Combined growth strategy',
  ],
  note: 'Minimum engagement: 3 months. Website development, SEO and advertising campaigns are quoted separately.',
  featured: true,
};

export const seoExtras = [
  { name: 'Website SEO (ongoing)', price: '₹4,999', unit: '/month onwards' },
  { name: 'SEO blogs, 2 blogs', price: '₹3,500', unit: '' },
  { name: 'SEO blogs, 4 blogs', price: '₹6,000', unit: '' },
];

export const adsExtras = [
  { name: 'Meta Ads management', price: '₹5,000', unit: '/month onwards' },
  { name: 'Google Ads management', price: '₹5,000', unit: '/month onwards' },
];

export const contentExtras = [
  { name: 'Additional reel editing', price: '₹2,000', unit: '' },
  { name: 'Additional static post', price: '₹700', unit: '' },
  { name: 'Additional shoot day', price: '₹6,000', unit: '' },
];

export const additionalServices = [...seoExtras, ...adsExtras, ...contentExtras];

export const thirdPartyNote = 'Advertising budget, domain, hosting, paid tools, travel and third-party expenses are separate.';

export const teaser = [
  { label: 'Website development', price: '₹6,999', unit: 'starting', href: '/pricing/#websites' },
  { label: 'Social media management', price: '₹18,000', unit: '/month starting', href: '/pricing/#social-media' },
  { label: 'Google Business Profile', price: '₹5,000', unit: '/month', href: '/pricing/#google-business-profile' },
  { label: 'Digital Growth Package', price: '₹32,999', unit: '/month', href: '/pricing/#digital-growth-package' },
];
