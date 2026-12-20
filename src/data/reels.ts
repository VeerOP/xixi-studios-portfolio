export interface ReelItem {
  id: string;
  number: string;
  title: string;
  client: string;
  category: string;
  duration: string;
  aspect: '9:16' | '16:9';
  videoSrc: string;
  previewSrc: string;
  posterSrc: string;
  projectSlug?: string;
  reachHighlight?: string;
}

export const REELS: ReelItem[] = [
  {
    id: 'lookbook',
    number: '01',
    title: 'Lookbook Motion Study',
    client: 'Self-Initiated',
    category: 'Fashion · Match Cut',
    duration: '0:17',
    aspect: '9:16',
    videoSrc: '/media/videos/lookbook.mp4',
    previewSrc: '/media/previews/lookbook-preview.mp4',
    posterSrc: '/media/posters/lookbook.webp',
    projectSlug: 'lookbook-motion-study',
  },
  {
    id: 'fck3',
    number: '02',
    title: 'Denim Pantone Drop',
    client: 'FCK-3',
    category: 'Apparel · Campaign',
    duration: '0:17',
    aspect: '9:16',
    videoSrc: '/media/videos/fck3.mp4',
    previewSrc: '/media/previews/fck3-preview.mp4',
    posterSrc: '/media/posters/fck3.webp',
    projectSlug: 'fck-3',
  },
  {
    id: 'siroya',
    number: '03',
    title: '3 Things I’m Good At',
    client: 'Jewels of Siroya',
    category: 'Fine Jewellery',
    duration: '0:11',
    aspect: '9:16',
    videoSrc: '/media/videos/siroya.mp4',
    previewSrc: '/media/previews/siroya-preview.mp4',
    posterSrc: '/media/posters/siroya.webp',
    projectSlug: 'jewels-of-siroya',
  },
  {
    id: 'surge',
    number: '04',
    title: 'Mumbai BEST Bus Tour',
    client: 'Surge Supply',
    category: 'Beverage · Motion',
    duration: '0:20',
    aspect: '9:16',
    videoSrc: '/media/videos/surge.mp4',
    previewSrc: '/media/previews/surge-preview.mp4',
    posterSrc: '/media/posters/surge.webp',
    projectSlug: 'surge-supply',
  },
  {
    id: 'bridal',
    number: '05',
    title: 'Monochrome & Heritage',
    client: 'Bridal Editorial',
    category: 'Jewellery & Ethnicwear',
    duration: '0:13',
    aspect: '9:16',
    videoSrc: '/media/videos/bridal.mp4',
    previewSrc: '/media/previews/bridal-preview.mp4',
    posterSrc: '/media/posters/bridal.webp',
    projectSlug: 'bridal-festive-editorial',
  },
  {
    id: 'the-palette',
    number: '06',
    title: 'Sculpted Relief & Room',
    client: 'The Palette',
    category: 'Interiors & Bespoke Art',
    duration: '0:30',
    aspect: '9:16',
    videoSrc: '/media/videos/the-palette.mp4',
    previewSrc: '/media/previews/the-palette-preview.mp4',
    posterSrc: '/media/posters/the-palette.webp',
  },
  {
    id: 'paddle-play',
    number: '07',
    title: 'Was PaddlePlay Worth It?',
    client: 'Paddle Play',
    category: 'Sports & Community',
    duration: '0:47',
    aspect: '9:16',
    videoSrc: '/media/videos/paddle-play.mp4',
    previewSrc: '/media/previews/paddle-play-preview.mp4',
    posterSrc: '/media/posters/paddle-play.webp',
    projectSlug: 'paddle-play',
  },
  {
    id: 'rashi',
    number: '08',
    title: 'Rapid Fire with Rashi',
    client: 'Rashi',
    category: 'Fashion · Founder Series',
    duration: '0:58',
    aspect: '9:16',
    videoSrc: '/media/videos/rashi.mp4',
    previewSrc: '/media/previews/rashi-preview.mp4',
    posterSrc: '/media/posters/rashi.webp',
    projectSlug: 'rashi',
    reachHighlight: '41.1K+ Series Views · 23.5K & 17.6K Reels',
  },
];
