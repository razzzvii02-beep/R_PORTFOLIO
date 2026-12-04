export type TocCardId = 'about' | 'projects' | 'exp' | 'contact';

export interface TocItem {
  id: TocCardId;
  label: string;
  number: string;
}

export interface ProjectLink {
  number: string;
  label: string;
  targetSectionId: string;
}

export interface ExperienceItem {
  number: string;
  company: string;
  role: string;
  duration: string;
}

export interface ContactStrip {
  id: string;
  label: string;
  value: string;
  displayText: string;
  href: string;
  tiltClass: string;
}

export interface SocialPost {
  id: string;
  handle: string;
  image: string;
  title: string;
  caption: string;
  initialLikes: number;
}

export interface PosterItem {
  id: string;
  title: string;
  subtitle: string;
  leftPercent: number;
  topPercent: number;
  widthPercent: number;
  heightPercent: number;
  rotateDeg: number;
}

export const TOC_ITEMS: TocItem[] = [
  { id: 'about', label: 'ABOUT ME', number: '01' },
  { id: 'projects', label: 'PROJECTS', number: '02' },
  { id: 'exp', label: 'EXP', number: '03' },
  { id: 'contact', label: 'CONTACT', number: '04' },
];

export const PROJECT_LINKS: ProjectLink[] = [
  { number: '01', label: 'BRANDING', targetSectionId: 'section-branding' },
  { number: '02', label: 'SOCIAL MEDIA', targetSectionId: 'section-social-media' },
  { number: '03', label: 'POSTERS', targetSectionId: 'section-posters' },
];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    number: '1',
    company: 'MARKETING MOJITO',
    role: 'Graphic Designer',
    duration: '6 months',
  },
  {
    number: '2',
    company: 'INSYBLE TECH',
    role: 'Graphic Designer',
    duration: '3 months',
  },
  {
    number: '3',
    company: 'FROM SCRATCH',
    role: 'Social Media Manager',
    duration: '2 months',
  },
];

export const CONTACT_STRIPS: ContactStrip[] = [
  {
    id: 'phone',
    label: 'Phone',
    value: '+91 7338677972',
    displayText: 'Phone:  +91 7338677972',
    href: 'tel:+917338677972',
    tiltClass: '-rotate-[1.5deg]',
  },
  {
    id: 'gmail',
    label: 'Gmail',
    value: 'raajvihiremath@gmail.com',
    displayText: 'Gmail:  raajvihiremath@gmail.com',
    href: 'mailto:raajvihiremath@gmail.com',
    tiltClass: 'rotate-[0.7deg]',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@rajvi.hiremath',
    displayText: 'Instagram:  @rajvi.hiremath',
    href: 'https://instagram.com/rajvi.hiremath',
    tiltClass: '-rotate-[0.8deg]',
  },
  {
    id: 'pinterest',
    label: 'Pinterest',
    value: 'https://in.it/60sV6uWdj',
    displayText: 'Pinterest:https://in.it/60sV6uWdj',
    href: 'https://in.it/60sV6uWdj',
    tiltClass: '-rotate-[0.4deg]',
  },
];

export const BRAND_SWATCHES = [
  { hex: '#1e6a80', textColor: '#ffffff', label: 'Deep Teal' },
  { hex: '#f9f5e5', textColor: '#1e6a80', label: 'Warm Cream' },
  { hex: '#fad463', textColor: '#1e6a80', label: 'Mango Yellow' },
];

export const SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'post-1',
    handle: 'fromscratch.in',
    image: '/assets/portfolio/ig-post-1.jpg',
    title: 'Packaging Design — Cylindrical Tubes',
    caption: 'Custom botanical & geometric sleeve illustrations for colorful cylindrical packaging tubes.',
    initialLikes: 124,
  },
  {
    id: 'post-2',
    handle: 'fromscratch.in',
    image: '/assets/portfolio/ig-post-2.png',
    title: 'We Design From Scratch. Literally.',
    caption: 'Studio brand voice social carousel featuring bold editorial typography and hand-drawn accents.',
    initialLikes: 186,
  },
  {
    id: 'post-3',
    handle: 'fromscratch.in',
    image: '/assets/portfolio/ig-post-3.jpg',
    title: 'Client Website & UI/UX Showcase',
    caption: 'Web interface showcase for client digital presence and responsive brand storytelling.',
    initialLikes: 142,
  },
  {
    id: 'post-4',
    handle: 'fromscratch.in',
    image: '/assets/portfolio/ig-post-4.jpg',
    title: 'Aerial Brand Mark Installation',
    caption: 'Organic circular emblem concept rendered across natural landscape photography.',
    initialLikes: 169,
  },
];

export const POSTER_ITEMS: PosterItem[] = [
  {
    id: 'poster-1',
    title: 'GWARI — Editorial Glitch Portrait',
    subtitle: 'Adobe Photoshop',
    leftPercent: 2.5,
    topPercent: 41,
    widthPercent: 25,
    heightPercent: 52,
    rotateDeg: -34,
  },
  {
    id: 'poster-2',
    title: 'HUM — Macro Bee Poster',
    subtitle: 'Adobe Photoshop & Illustrator',
    leftPercent: 14,
    topPercent: 20,
    widthPercent: 22,
    heightPercent: 50,
    rotateDeg: -22,
  },
  {
    id: 'poster-3',
    title: 'FUNKY — Psychedelic Collage',
    subtitle: 'Adobe Photoshop',
    leftPercent: 31,
    topPercent: 5,
    widthPercent: 20,
    heightPercent: 52,
    rotateDeg: -10,
  },
  {
    id: 'poster-4',
    title: 'BLINDED — Halftone Typography',
    subtitle: 'Adobe Photoshop & Illustrator',
    leftPercent: 50,
    topPercent: 6,
    widthPercent: 20,
    heightPercent: 52,
    rotateDeg: 6,
  },
  {
    id: 'poster-5',
    title: 'd| — Crimson Stencil Portrait',
    subtitle: 'Adobe Photoshop & Illustrator',
    leftPercent: 63,
    topPercent: 20,
    widthPercent: 23,
    heightPercent: 52,
    rotateDeg: 28,
  },
  {
    id: 'poster-6',
    title: 'Butterfly Effect — Botanical Study',
    subtitle: 'Adobe Photoshop',
    leftPercent: 71,
    topPercent: 45,
    widthPercent: 26,
    heightPercent: 50,
    rotateDeg: 44,
  },
];
