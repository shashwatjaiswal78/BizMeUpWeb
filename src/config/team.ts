// The team, shown on the About page. Each card opens a pop-up with the full bio.
// Neetu and Manish are outside advisors, not staff: never describe them as doing the day-to-day work.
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
  /** Card label: how this person is involved, then what they handle, e.g. "Founder · Strategy". */
  involvement: string;
  focus: string;
  photo?: ImageMetadata;
  /** Crop for the team print: focal point and zoom (wide shots zoom in so faces read at the same size). */
  photoPosition?: string;
  photoZoom?: number;
  /** Tighter face crop for the small round photo in the pop-up. */
  avatarZoom?: { origin: string; scale: number };
};

export const team: TeamMember[] = [
  {
    id: 'arihan-jaiswal',
    name: 'Arihan Jaiswal',
    role: 'Founder & CEO',
    involvement: 'Founder & CEO',
    focus: 'Strategy',
    short: 'Leads strategy: turns your goals into a marketing plan and stays on your project from the first audit to launch day.',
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
    involvement: 'Co-founder',
    focus: 'Creative direction',
    short: 'Leads creative direction: the look, voice and ideas behind every website, post and shoot.',
    expertise: ['Creative direction', 'Music and performance', 'Brand identity'],
    bio: [
      'Maneswita is a professional drummer, percussionist, DJ and composer with 500+ shows and recordings, from intimate gigs to large festivals, in clubs, colleges, corporate events and abroad. She also works in artist management and live entertainment at Artist Bridge.',
      'That same pull to create runs through her work here. She leads the creative side of BizMeUp: the look of every website, the voice of every caption and the idea behind every shoot.',
    ],
    tone: 'mustard',
    photo: maneswitaPhoto,
    photoPosition: '45% 0%',
    avatarZoom: { origin: '42% 8%', scale: 2 },
  },
  {
    id: 'neetu-jaiswal',
    name: 'Neetu Jaiswal',
    role: 'Strategic Advisor',
    involvement: 'Advisor',
    focus: 'Business strategy',
    short: 'Advises on business strategy, so every plan serves real goals like enquiries, footfall and repeat customers.',
    expertise: ['Business strategy', 'Growth planning', 'Client advisory'],
    bio: [
      'Neetu is an outside advisor to BizMeUp on direction and growth, bringing a business-first view to the big decisions.',
      'Neetu helps shape the plans we build for clients, so the marketing serves real goals like footfall, enquiries and repeat customers, not just likes.',
    ],
    tone: 'blue',
  },
  {
    id: 'manish-gupta',
    name: 'Manish Kumar',
    role: 'Technical Advisor',
    involvement: 'Advisor',
    focus: 'Development',
    short: 'Advises on technical development, so websites, integrations and automations are built on solid ground.',
    expertise: ['Web development', 'Site speed and SEO', 'Automations'],
    bio: [
      'Manish is an outside advisor to BizMeUp on the technical side: websites, integrations and automations.',
      'Manish’s advice helps us plan sites that load fast, work on every phone and are easy for search engines to read.',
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
