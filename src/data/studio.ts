export interface DeliverableSlice {
  id: string;
  label: string;
  format: string;
  caption: string;
  imageId: string;
  alt: string;
  isVideo?: boolean;
  videoSrc?: string;
  posterSrc?: string;
}

export const ONE_SHOOT_OUTPUTS: DeliverableSlice[] = [
  {
    id: 'hero-reel',
    label: '01 · Hero Campaign Reel',
    format: '9:16 Vertical Motion',
    caption: 'FCK-3 denim launch reel featuring Pantone-coded styling transitions.',
    imageId: 'fck3-04',
    alt: 'FCK-3 denim corset look from hero reel',
    isVideo: true,
    videoSrc: '/media/previews/fck3-preview.mp4',
    posterSrc: '/media/posters/fck3.webp',
  },
  {
    id: 'look-stills',
    label: '02 · Individual Look Frames',
    format: 'Story & Carousel Cutouts',
    caption: 'Distinct denim washes separated for product tags and story frames.',
    imageId: 'fck3-05',
    alt: 'FCK-3 dark indigo denim and rugby top look',
  },
  {
    id: 'bts-capture',
    label: '03 · Set & Lighting BTS',
    format: '16:9 / 9:16 Studio Proof',
    caption: 'The same shoot day captured on set—hair, styling and camera framing.',
    imageId: 'bts-03',
    alt: 'Photographer and stylist directing the FCK-3 model on set',
  },
  {
    id: 'beauty-closeup',
    label: '04 · Crew & Prep Moments',
    format: 'Warm-up & Process Clips',
    caption: 'Candid prep frames from 06:00 call time through final wrap.',
    imageId: 'bts-02',
    alt: 'Makeup artist prepping the model under studio lighting',
  },
];

export const PROCESS_STEPS = [
  { number: '01', title: 'The idea', note: 'Sharp concept shaped around your brand.' },
  { number: '02', title: 'The plan', note: 'Shot list, references, styling and locations.' },
  { number: '03', title: 'The shoot', note: 'Hands-on direction, camera and lighting.' },
  { number: '04', title: 'The edit', note: 'Pacing, colour, typography and sound.' },
  { number: '05', title: 'The final cut', note: 'Ready-to-post formats delivered cleanly.' },
];

export const BTS_FRAMES = [
  {
    id: 'bts-01',
    time: '06:00 AM',
    caption: 'Camera rig & gimbal framing check',
    alt: 'Crew checking camera monitor and gimbal setup on set',
  },
  {
    id: 'bts-02',
    time: '11:00 AM',
    caption: 'Prep, makeup and studio key light',
    alt: 'Stylist and camera operator prepping model under arched backdrop',
  },
  {
    id: 'bts-03',
    time: '06:00 PM',
    caption: 'Final look direction before wrap',
    alt: 'Photographer capturing final look on mirrorless rig with stylist beside model',
  },
];

export interface ArchivePiece {
  id: string;
  imageId: string;
  title: string;
  category: string;
  projectSlug?: string;
  x: number;
  y: number;
  w: number;
  rotate: number;
}

export const ARCHIVE_PIECES: ArchivePiece[] = [
  { id: 'ar-1', imageId: 'lookbook-02', title: 'Overhead Lookbook Study', category: 'Fashion', projectSlug: 'lookbook-motion-study', x: 80, y: 70, w: 250, rotate: -2 },
  { id: 'ar-2', imageId: 'story-shells', title: 'Shells & Sparkle Story', category: 'Jewellery Graphic', x: 380, y: 120, w: 220, rotate: 1.5 },
  { id: 'ar-3', imageId: 'palette-01', title: 'The Palette — Relief Detail', category: 'Interiors & Art', x: 660, y: 50, w: 240, rotate: -1 },
  { id: 'ar-4', imageId: 'fck3-02', title: 'FCK-3 Vintage Indigo', category: 'Denim Campaign', projectSlug: 'fck-3', x: 960, y: 130, w: 230, rotate: 2 },
  { id: 'ar-5', imageId: 'bts-01', title: '06:00 Shoot Day Setup', category: 'Behind the Scenes', x: 1250, y: 80, w: 320, rotate: -1.5 },
  { id: 'ar-6', imageId: 'pravaya-03', title: 'Pravaya — Petal Play', category: 'Social Design', projectSlug: 'pravaya', x: 140, y: 520, w: 250, rotate: 1.5 },
  { id: 'ar-7', imageId: 'beauty-01', title: 'Bridal Glam Application', category: 'Beauty', x: 450, y: 560, w: 220, rotate: -2 },
  { id: 'ar-8', imageId: 'surge-04', title: 'Sea Link Illustration', category: 'Motion Film', projectSlug: 'surge-supply', x: 740, y: 500, w: 230, rotate: 1 },
  { id: 'ar-9', imageId: 'interior-02', title: 'Blue Marble Wardrobe', category: 'Interiors', x: 1030, y: 540, w: 220, rotate: -1.5 },
  { id: 'ar-10', imageId: 'bridal-04', title: 'Gold Hair Jada Detail', category: 'Bridal Editorial', projectSlug: 'bridal-festive-editorial', x: 1310, y: 460, w: 240, rotate: 2 },
  { id: 'ar-11', imageId: 'creator-01', title: '@theblushhour_ Outdoor Frame', category: 'Creator Series', x: 480, y: 960, w: 230, rotate: 1.5 },
  { id: 'ar-12', imageId: 'palette-02', title: 'The Palette — Living Room', category: 'Interiors', x: 820, y: 920, w: 240, rotate: -1 },
  { id: 'ar-13', imageId: 'paddle-03', title: 'Court Post-Match', category: 'Community', projectSlug: 'paddle-play', x: 1140, y: 950, w: 230, rotate: 2 },
  { id: 'ar-14', imageId: 'siroya-03', title: 'Jewels of Siroya Box', category: 'Fine Jewellery', projectSlug: 'jewels-of-siroya', x: 160, y: 900, w: 230, rotate: -1.5 },
];

export const STUDIO_CONTACT = {
  email: 'xixi.studioo@gmail.com',
  location: 'Mumbai, India',
  brand: 'XIXI Studios',
};
