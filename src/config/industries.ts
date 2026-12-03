// The five industry landing pages. Each entry drives its card on the homepage and
// its page at /industries/<slug>/. Content avoids results, guarantees and claims
// BizMeUp cannot show.

import { enquireHref } from './site';

export interface Industry {
  slug: string;
  name: string;
  art: 'restaurant' | 'hotel' | 'healthcare' | 'realestate' | 'interior';
  tone: 'orange' | 'mustard' | 'blue' | 'espresso' | 'white';
  card: string;
  headline: string;
  intro: string;
  cta: string;
  discovery: { title: string; text: string }[];
  challenges: string[];
  solutions: { title: string; text: string }[];
  examples: { title: string; items: string[] }[];
  recommended: { name: string; price: string; why: string; href: string }[];
  compliance?: string;
  faqs: { question: string; answer: string }[];
  /** Case study ids relevant to this industry */
  cases: string[];
  seoTitle: string;
  seoDescription: string;
}

const web = (why: string) => ({ name: 'Website design', price: 'From ₹6,999', why, href: '/services/websites/' });
const gbp = (why: string) => ({ name: 'Google Business Profile management', price: '₹5,000/month', why, href: '/services/google-business-profile-management/' });
const growth = (why: string) => ({ name: 'Digital Growth Package', price: '₹32,999/month', why, href: enquireHref('Digital Growth Package') });
const social = (why: string) => ({ name: 'Social media management', price: 'From ₹18,000/month', why, href: '/services/social-media/' });
const ads = (why: string) => ({ name: 'Meta and Google Ads management', price: 'From ₹5,000/month, ad budget separate', why, href: '/services/performance-marketing/' });
const rankings = {
  question: 'Can you guarantee a top position on Google?',
  answer: 'No. Nobody can guarantee Google rankings. We make your profile and website accurate, complete and useful, and report what changes.',
};

export const industries: Industry[] = [
  {
    slug: 'restaurants-cafes',
    name: 'Restaurants & Cafés',
    art: 'restaurant',
    tone: 'orange',
    card: 'Menus, photos, reviews and reels that make people choose your table.',
    headline: 'Your Food Deserves to Be Seen.',
    intro: 'Diners decide before they walk in. They search Google, read reviews, look at photographs, check the menu and scroll your social pages. We help what they find match what you serve.',
    cta: 'Get a Free Restaurant Digital Presence Audit',
    discovery: [
      { title: 'They search nearby', text: '“Cafe near me” or a dish plus your area, usually on a phone and often right before deciding.' },
      { title: 'They judge the photos', text: 'Food, seating and ambience pictures do a lot of the persuading.' },
      { title: 'They read reviews and the menu', text: 'Ratings, recent reviews, prices and timings decide whether you stay on the shortlist.' },
      { title: 'They check your social pages', text: 'A recent post or reel shows the place is open, busy and worth the trip.' },
    ],
    challenges: [
      'An incomplete Google Business Profile.',
      'Outdated menus, timings and information.',
      'Food photography that undersells the kitchen.',
      'Social media that goes quiet for weeks.',
      'No professional website of your own.',
      'Reservations and enquiries that take too many steps.',
    ],
    solutions: [
      { title: 'Restaurant website', text: 'Menu, gallery, location and reservation enquiries in one mobile-friendly site.' },
      { title: 'Google Business Profile', text: 'Optimisation and ongoing management of photos, hours, posts and review replies.' },
      { title: 'Food-focused social media', text: 'A planned calendar of posts, stories and reels built around your menu.' },
      { title: 'Local SEO', text: 'Pages and information that help nearby diners find you.' },
      { title: 'Meta and Google Ads', text: 'Campaigns for launches, offers and busy seasons, with the ad budget kept separate.' },
    ],
    examples: [
      { title: 'Reels', items: ['Signature dish reels', 'Chef introductions', 'Restaurant walkthroughs', 'Food preparation videos'] },
      { title: 'Campaigns', items: ['Seasonal offers', 'Festive menus', 'New dish launches', 'Weekend and event promotions'] },
    ],
    recommended: [
      growth('Regular food content and a looked-after Google profile, planned together.'),
      web('A menu and reservation enquiry page you control.'),
      ads('To push offers and events to people nearby.'),
    ],
    faqs: [
      { question: 'Do we need a website if we are already on delivery apps?', answer: 'Delivery apps take orders but they are not your space. A website shows your menu, location and dine-in experience without competing listings beside it.' },
      { question: 'Do you shoot the food?', answer: 'Our social media packages include shoot days. We agree the dishes and shot list with you beforehand.' },
      { question: 'Can you reply to our reviews?', answer: 'Yes, review monitoring and responses are part of Google Business Profile management. We agree the tone and escalation points with you first.' },
      rankings,
    ],
    cases: [],
    seoTitle: 'Website Design and Social Media for Restaurants | BizMeUp',
    seoDescription: 'Websites, Google Business Profile management and food content for restaurants and cafés. Digital presence support from Lucknow.',
  },
  {
    slug: 'hotels-hospitality',
    name: 'Hotels & Hospitality',
    art: 'hotel',
    tone: 'blue',
    card: 'Rooms, venues and packages presented so enquiries turn into bookings.',
    headline: 'Turn Online Interest Into Bookings.',
    intro: 'Guests and event planners compare properties online before they call. Show your rooms, venues and food properly, and make it easy to ask about dates.',
    cta: 'Get a Free Hospitality Digital Presence Audit',
    discovery: [
      { title: 'They search by place and occasion', text: 'Stays, resorts, banquet halls and wedding venues in a particular town or area.' },
      { title: 'They compare galleries', text: 'Rooms, lawns, halls and food pictures decide which properties make the shortlist.' },
      { title: 'They check reviews and location', text: 'Google ratings, directions and distance matter, especially for families and groups.' },
      { title: 'They ask about dates and packages', text: 'The property that answers clearly and quickly stays in the running.' },
    ],
    challenges: [
      'No website, or one that does not show the property well.',
      'Rooms, banquet and wedding details scattered or missing.',
      'Corporate and event facilities that nobody knows about.',
      'A Google profile with old photos and thin information.',
      'Social media that does not show the experience of staying.',
    ],
    solutions: [
      { title: 'Hotel and resort websites', text: 'Room and property showcases with clear enquiry options.' },
      { title: 'Banquet, wedding and MICE pages', text: 'Dedicated pages for weddings, corporate events and conference facilities.' },
      { title: 'Google Business Profile', text: 'Accurate information, fresh photos, posts and review replies.' },
      { title: 'Hospitality social media', text: 'Property walkthroughs, food and dining content and seasonal stories.' },
      { title: 'Booking campaigns', text: 'Meta and Google Ads for seasonal packages, weddings and corporate bookings.' },
    ],
    examples: [
      { title: 'Content', items: ['Property walkthrough reels', 'Room tours', 'Food and dining content', 'Event set-up showcases'] },
      { title: 'Campaigns', items: ['Seasonal packages', 'Wedding season enquiries', 'Corporate offsite packages', 'Long weekend offers'] },
    ],
    recommended: [
      web('A property website with room, venue and wedding pages.'),
      growth('Walkthroughs, dining content and an up-to-date Google profile.'),
      ads('For wedding and corporate booking campaigns.'),
    ],
    faqs: [
      { question: 'Can the website take enquiries for rooms and weddings separately?', answer: 'Yes. We can set up separate enquiry options so each request reaches you with the right details.' },
      { question: 'Do you set up online booking and payments?', answer: 'That depends on the booking system you use. We review it first and quote any integration separately.' },
      { question: 'Who provides photographs?', answer: 'You can share existing material, or we plan a shoot. Shoot days and travel are covered by your package or quoted separately.' },
      rankings,
    ],
    cases: ['rudra-imperial-resort'],
    seoTitle: 'Digital Marketing for Hotels and Resorts | BizMeUp',
    seoDescription: 'Hotel and resort websites, Google visibility and hospitality social media that help turn interest into booking enquiries.',
  },
  {
    slug: 'healthcare',
    name: 'Healthcare',
    art: 'healthcare',
    tone: 'mustard',
    card: 'Clear, responsible information that builds trust before the first visit.',
    headline: 'Build Trust Before the First Appointment.',
    intro: 'Patients look up a doctor or clinic before booking. They want to know who they will see, what is treated, where to go and how to ask for an appointment.',
    cta: 'Get a Free Healthcare Digital Presence Audit',
    discovery: [
      { title: 'They search a need and a place', text: 'A speciality or treatment plus an area, or a doctor’s name.' },
      { title: 'They check who will treat them', text: 'Qualifications, experience and the services offered.' },
      { title: 'They read reviews and timings', text: 'Consultation hours, directions and other patients’ experiences.' },
      { title: 'They want a simple next step', text: 'A call, a message or an appointment enquiry form.' },
    ],
    challenges: [
      'No clinic website, or outdated treatment information.',
      'Doctor profiles and qualifications that are hard to find.',
      'Wrong timings or an unclaimed Google profile.',
      'No straightforward way to request an appointment.',
      'Uncertainty about what is appropriate to post or advertise.',
    ],
    solutions: [
      { title: 'Clinic and doctor websites', text: 'Doctor profiles, qualifications, treatment and service pages.' },
      { title: 'Appointment enquiry forms', text: 'A simple request form with only the details needed to call back.' },
      { title: 'Google Business Profile', text: 'Accurate categories, hours, location and review monitoring.' },
      { title: 'Educational content', text: 'Awareness posts and videos approved by you before publishing.' },
      { title: 'Local SEO and compliant ads', text: 'Visibility work that stays within advertising rules.' },
    ],
    examples: [
      { title: 'Content', items: ['Doctor introductions', 'Health awareness posts', 'What to expect at a visit', 'Answers to common questions'] },
      { title: 'Campaigns', items: ['Awareness days', 'Seasonal health information', 'Clinic opening or new service announcements'] },
    ],
    recommended: [
      web('Doctor profiles, services and appointment enquiries.'),
      gbp('Correct information where patients search first.'),
      social('Only if you can review and approve content regularly.'),
    ],
    compliance:
      'All medical content must be approved by the healthcare client before it is published. We do not make misleading medical claims, guarantee treatment outcomes or publish confidential patient information, and work is to follow the Indian healthcare advertising and professional council rules that apply to you.',
    faqs: [
      { question: 'Who checks the medical content?', answer: 'You or a qualified person in your practice. Nothing medical is published without your approval.' },
      { question: 'Can you share patient stories?', answer: 'We do not publish confidential patient information. Any patient-related content needs to be permitted by the applicable rules and consented to in writing.' },
      { question: 'Can we run ads for treatments?', answer: 'It depends on the treatment, the platform and the rules that apply. We check these before proposing a campaign.' },
      rankings,
    ],
    cases: [],
    seoTitle: 'Digital Marketing for Clinics and Doctors | BizMeUp',
    seoDescription: 'Clinic websites, Google Business Profile management and approved educational content for doctors and healthcare providers.',
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    art: 'realestate',
    tone: 'espresso',
    card: 'Project pages, walkthroughs and site visit enquiries buyers can act on.',
    headline: 'Make Your Properties Stand Out Online.',
    intro: 'Buyers study a project online long before a site visit. Give them clear, accurate information about the property and an easy way to ask for a visit.',
    cta: 'Get a Free Real Estate Digital Presence Audit',
    discovery: [
      { title: 'They search by location and type', text: 'Flats, plots, villas or commercial space in a preferred area.' },
      { title: 'They study the details', text: 'Plans, layouts, amenities, specifications and connectivity.' },
      { title: 'They look for proof of progress', text: 'Photos, walkthroughs and updates from the site.' },
      { title: 'They shortlist, then visit', text: 'A brochure and a site visit enquiry are the usual next steps.' },
    ],
    challenges: [
      'One crowded website trying to sell every project.',
      'Floor plans, amenities and location details buried or missing.',
      'No brochure download or site visit enquiry.',
      'Progress that happens on site but never online.',
      'Ad spend sending people to weak pages.',
    ],
    solutions: [
      { title: 'Company websites and project landing pages', text: 'A page for each project with its own enquiry form.' },
      { title: 'Galleries, plans and specifications', text: 'Property galleries, floor plans, layouts, amenities and connectivity information.' },
      { title: 'Brochure and site visit enquiries', text: 'Brochure downloads and visit requests that reach your sales team.' },
      { title: 'Google Business Profile', text: 'Accurate office and project information.' },
      { title: 'Walkthroughs and ads', text: 'Property walkthrough reels, progress content and Meta and Google Ads.' },
    ],
    examples: [
      { title: 'Content', items: ['Property walkthrough reels', 'Construction progress updates', 'Neighbourhood and connectivity explainers', 'Sample flat tours'] },
      { title: 'Campaigns', items: ['Project launch enquiries', 'Site visit weekends', 'Phase or tower announcements'] },
    ],
    recommended: [
      web('A project landing page is often the right first step.'),
      ads('To bring in site visit enquiries, with the budget separate.'),
      growth('Ongoing walkthroughs and progress content.'),
    ],
    compliance:
      'Property advertising must follow the applicable advertising and property-sector requirements, including RERA where it applies. You provide and approve the project details. We do not invent property information or publish unverified claims.',
    faqs: [
      { question: 'Can each project have its own page?', answer: 'Yes. A separate landing page per project keeps information and enquiries clear.' },
      { question: 'Do you need our registration details?', answer: 'Yes, where they apply. Please share registration numbers and approved project information so ads and pages can show them correctly.' },
      { question: 'Do you guarantee leads or sales?', answer: 'No. We can set up tracking, test campaigns and report what they bring in, but results depend on the project, price, location and market.' },
      rankings,
    ],
    cases: [],
    seoTitle: 'Real Estate Website Development and Marketing | BizMeUp',
    seoDescription: 'Real estate websites, project landing pages, walkthrough content and enquiry-focused campaigns for developers and agents.',
  },
  {
    slug: 'interior-design-architecture',
    name: 'Interior Design & Architecture',
    art: 'interior',
    tone: 'white',
    card: 'A portfolio that shows your thinking, not just finished rooms.',
    headline: 'Your Work Deserves a Better Digital Showcase.',
    intro: 'Clients choose a designer by looking at the work. Present your projects so visitors understand your style, process and how to start a consultation.',
    cta: 'Get a Free Design Studio Digital Presence Audit',
    discovery: [
      { title: 'They browse for ideas', text: 'Instagram, Pinterest and search, often months before a project begins.' },
      { title: 'They look for similar projects', text: 'A home, office or shop like theirs, at a standard they want.' },
      { title: 'They check the people', text: 'Who the founder or designer is and how the studio works.' },
      { title: 'They ask for a consultation', text: 'Usually after seeing several projects they like.' },
    ],
    challenges: [
      'Strong work sitting in a phone gallery.',
      'Projects shown without context or story.',
      'An Instagram page standing in for a portfolio.',
      'Little visibility for local searches.',
      'Enquiries that arrive without useful detail.',
    ],
    solutions: [
      { title: 'Portfolio websites', text: 'Project case studies across residential and commercial work.' },
      { title: 'Consultation enquiry forms', text: 'Ask for space type, location and timeline up front.' },
      { title: 'Social content', text: 'Before-and-after, design concepts, mood boards and walkthrough reels.' },
      { title: 'Google Business Profile', text: 'Photos, services, reviews and accurate studio information.' },
      { title: 'Local SEO', text: 'Pages that help people in your area find your studio.' },
    ],
    examples: [
      { title: 'Content', items: ['Before-and-after comparisons', 'Design concepts and mood boards', 'Project walkthrough reels', 'Material and finish selection'] },
      { title: 'Trust builders', items: ['Founder and designer introductions', 'How a project runs', 'Site visit moments'] },
    ],
    recommended: [
      web('A portfolio site with project pages.'),
      social('To keep new work and your process visible.'),
      gbp('So local clients find an accurate studio profile.'),
    ],
    faqs: [
      { question: 'We have no professional photos yet. Can we still start?', answer: 'Yes. We can begin with what you have and plan photography as projects finish. Professional photography is charged separately for websites.' },
      { question: 'Can we add new projects ourselves?', answer: 'We can build the site so new projects are easy to add. Tell us this is important and we will plan for it.' },
      { question: 'Do we need client permission to show a project?', answer: 'Yes. Please confirm permission before we publish photos or details of a client’s space.' },
      rankings,
    ],
    cases: ['elemento'],
    seoTitle: 'Website Design for Interior Designers and Architects | BizMeUp',
    seoDescription: 'Portfolio websites, project case studies, social content and local visibility for interior design and architecture studios.',
  },
];
