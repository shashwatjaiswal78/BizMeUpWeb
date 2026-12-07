// Core team, shown on the About page. Each card opens a pop-up with the full bio.
// Bios are drafts for the team to review. Anyone without a photo gets a large monogram
// in the photo frame until one is supplied (add it under src/assets/team/ and set `photo`).
import type { ImageMetadata } from 'astro';
import arihanPhoto from '../assets/founder/founder.webp';
import maneswitaPhoto from '../assets/team/maneswita.webp';

export type TeamMember = {
  id: string;
  name: string;
  role: string;
  /** One line on the card. */
  short: string;
  expertise: string[];
  /** Paragraphs in the pop-up. */
  bio: string[];
  tone: 'orange' | 'mustard' | 'blue' | 'espresso';
  photo?: ImageMetadata;
  /** Crop for the team print: focal point and zoom (wide shots zoom in so faces read at the same size). */
  photoPosition?: string;
  photoZoom?: number;
};

export const team: TeamMember[] = [
  {
    id: 'arihan-jaiswal',
    name: 'Arihan Jaiswal',
    role: 'Founder',
    short: 'Turns business goals into a plan people can actually see.',
    expertise: ['Brand strategy', 'Performance marketing', 'Client partnerships'],
    bio: [
      'Arihan brings five years of marketing experience across brand management, social media and paid ads, including marketing work for the Indian Air Force and the Hyatt group.',
      'BizMeUp grew out of one pattern Arihan kept seeing everywhere: good businesses losing to louder ones. Arihan stays hands-on with every client, from the first audit to launch day and beyond.',
    ],
    tone: 'orange',
    photo: arihanPhoto,
  },
  {
    id: 'maneswita-jaiswal',
    name: 'Maneswita Jaiswal',
    role: 'Creative Director & Co-Founder',
    short: 'Sets the look, feel and voice of everything we make.',
    expertise: ['Creative direction', 'Music and performance', 'Brand identity'],
    bio: [
      'Maneswita is a drummer, percussionist, DJ and composer with 500+ shows and counting, from intimate gigs to large festivals, in clubs, colleges, corporate events and abroad. She also manages artists at Artist Bridge.',
      'That same pull to create runs through her work here. She leads the creative side of BizMeUp: the look of every website, the voice of every caption and the idea behind every shoot.',
    ],
    tone: 'mustard',
    photo: maneswitaPhoto,
    photoPosition: '50% 30%',
    photoZoom: 1.35,
  },
  {
    id: 'neetu-jaiswal',
    name: 'Neetu Jaiswal',
    role: 'Strategic Advisor',
    short: 'Keeps every plan grounded in how businesses really grow.',
    expertise: ['Business strategy', 'Growth planning', 'Client advisory'],
    bio: [
      'Neetu advises BizMeUp on direction and growth, bringing a business-first view to every big decision.',
      'Neetu helps shape the plans we build for clients, so the marketing serves real goals like footfall, enquiries and repeat customers, not just likes.',
    ],
    tone: 'blue',
  },
  {
    id: 'manish-gupta',
    name: 'Manish Gupta',
    role: 'Technical Lead',
    short: 'Builds the fast, reliable websites behind our work.',
    expertise: ['Web development', 'Site speed and SEO', 'Automations'],
    bio: [
      'Manish leads the technical side of BizMeUp: the websites, the integrations and the automations that keep enquiries flowing.',
      'Every site we launch goes through Manish, so it loads fast, works on every phone and is easy for search engines to read. After launch, Manish keeps it running smoothly.',
    ],
    tone: 'espresso',
  },
];

export const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
