export type ProjectLayout =
  | 'sequence-strip'
  | 'vertical-duo'
  | 'story-product'
  | 'carousel-spread'
  | 'contrast-editorial'
  | 'illustrated-film'
  | 'community-split'
  | 'founder-cutouts';

export interface ProjectImage {
  id: string;
  caption: string;
  alt: string;
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  client?: string;
  selfInitiated?: boolean;
  category: string;
  year?: string;
  services: string[];
  summary: string;
  layout: ProjectLayout;
  coverImage: string;
  secondaryImage: string;
  previewVideo?: string;
  fullVideo?: string;
  videoPoster?: string;
  gallery: ProjectImage[];
  btsNote?: string;
  palette?: { name: string; hex: string }[];
  metrics?: { value: string; label: string }[];
}

export const PROJECTS: Project[] = [
  {
    slug: 'lookbook-motion-study',
    number: '01',
    title: 'Lookbook Motion Study',
    selfInitiated: true,
    category: 'Fashion · Motion Study',
    year: '2026',
    services: ['Concept', 'Overhead Framing', 'Match-Cut Editing'],
    summary: 'One overhead angle, four outfit transitions, cut purely on movement.',
    layout: 'sequence-strip',
    coverImage: 'lookbook-02',
    secondaryImage: 'lookbook-04',
    previewVideo: '/media/previews/lookbook-preview.mp4',
    fullVideo: '/media/videos/lookbook.mp4',
    videoPoster: '/media/posters/lookbook.webp',
    gallery: [
      { id: 'lookbook-01', caption: '00:01 — Opening look under the beam', alt: 'Overhead fashion lookbook frame in black tank and olive trousers' },
      { id: 'lookbook-02', caption: '00:07 — Book and headphones match cut', alt: 'Overhead lookbook frame with magazine and silver headphones' },
      { id: 'lookbook-03', caption: '00:10 — Relaxed denim shift', alt: 'Overhead lookbook frame transitioning into wide-leg blue denim' },
      { id: 'lookbook-04', caption: '00:13 — Cream tailored trousers', alt: 'Overhead lookbook frame in cream trousers on woven jute rug' },
      { id: 'lookbook-05', caption: '00:15 — Cropped jacket finale', alt: 'Closing overhead fashion frame in cream zip jacket and wired earphones' },
    ],
  },
  {
    slug: 'fck-3',
    number: '02',
    title: 'FCK-3',
    client: 'FCK-3',
    category: 'Apparel · Denim',
    year: '2026',
    services: ['Creative Direction', 'Styling', 'Short-Form Video'],
    summary: 'Pantone-coded denim styling built for fast-scroll product discovery.',
    layout: 'vertical-duo',
    coverImage: 'fck3-02',
    secondaryImage: 'fck3-03',
    previewVideo: '/media/previews/fck3-preview.mp4',
    fullVideo: '/media/videos/fck3.mp4',
    videoPoster: '/media/posters/fck3.webp',
    btsNote: 'Shot alongside behind-the-scenes production coverage on set.',
    gallery: [
      { id: 'fck3-01', caption: 'Opening hook — Denim that never disappoints', alt: 'FCK-3 denim reel opening frame in cream ribbed knit and blue jeans' },
      { id: 'fck3-02', caption: '18-1405 TCX Flint & 18-3929 TCX Vintage Indigo', alt: 'Wide-leg grey-blue denim styled with zip cardigan and Pantone swatches' },
      { id: 'fck3-03', caption: '17-0839 TCX Antique Gold & 17-4037 TCX Blue Yonder', alt: 'Light-wash denim paired with olive top and Pantone swatches' },
      { id: 'fck3-04', caption: '19-3911 TCX Charcoal & 18-4321 TCX Aegean Blue', alt: 'Denim corset styling with Pantone Aegean Blue and Charcoal swatches' },
      { id: 'fck3-05', caption: '17-1644 TCX Spiced Coral & 19-3921 TCX Dress Blues', alt: 'Dark indigo denim paired with striped rugby knit and Pantone swatches' },
    ],
  },
  {
    slug: 'jewels-of-siroya',
    number: '03',
    title: 'Jewels of Siroya',
    client: 'Jewels of Siroya',
    category: 'Fine Jewellery',
    year: '2026',
    services: ['Reel Production', 'Story Design', 'Art Direction'],
    summary: 'Sunlit product storytelling paired with editorial story collages.',
    layout: 'story-product',
    coverImage: 'story-siroya',
    secondaryImage: 'siroya-02',
    previewVideo: '/media/previews/siroya-preview.mp4',
    fullVideo: '/media/videos/siroya.mp4',
    videoPoster: '/media/posters/siroya.webp',
    gallery: [
      { id: 'story-siroya', caption: 'Editorial story collage — chandelier crystal earrings', alt: 'Jewels of Siroya editorial moodboard collage with model and water textures' },
      { id: 'siroya-01', caption: 'Diamond bracelet stack in direct sunlight', alt: 'Close-up of stacked diamond bracelets in bright natural daylight' },
      { id: 'siroya-02', caption: 'Ring and wrist styling against window light', alt: 'Hand wearing diamond rings and bracelets by sunlit window' },
      { id: 'siroya-03', caption: 'Embossed navy Jewels of Siroya presentation box', alt: 'Hands holding gold-stamped navy Jewels of Siroya jewellery box' },
    ],
  },
  {
    slug: 'pravaya',
    number: '04',
    title: 'Pravaya',
    client: 'Pravaya',
    category: 'Fashion Jewellery · Social Design',
    year: '2026',
    services: ['Social Media Content', 'Carousel Art Direction'],
    summary: 'A five-part editorial carousel turning individual pieces into themed moodboards.',
    layout: 'carousel-spread',
    coverImage: 'pravaya-01',
    secondaryImage: 'pravaya-02',
    palette: [
      { name: 'Deep Burgundy', hex: '#450C13' },
      { name: 'Warm Gold', hex: '#E6C97A' },
      { name: 'Cream Type', hex: '#F3ECDF' },
    ],
    gallery: [
      { id: 'pravaya-01', caption: '01 — The ultimate jewellery guide cover', alt: 'Pravaya carousel slide 1 burgundy cover with gold heart pearl studs' },
      { id: 'pravaya-02', caption: '02 — Sea & Edge collection spread', alt: 'Pravaya slide 2 featuring turquoise seahorse pendant, gold snake ring and spiderweb earrings' },
      { id: 'pravaya-03', caption: '03 — Petal Play botanical spread', alt: 'Pravaya slide 3 featuring floral enamel hoops, knot necklace and framed floral earrings' },
      { id: 'pravaya-04', caption: '04 — Sweetheart Club enamel hoops', alt: 'Pravaya slide 4 featuring red, pink and patterned heart-shaped hoop earrings' },
      { id: 'pravaya-05', caption: '05 — The Gilded Affair statement pieces', alt: 'Pravaya slide 5 featuring baroque pearl drops, heart pendant and star hoops' },
    ],
  },
  {
    slug: 'bridal-festive-editorial',
    number: '05',
    title: 'Bridal & Festive Editorial',
    category: 'Jewellery & Ethnicwear',
    year: '2026',
    services: ['Reels', 'Story Design', 'Monochrome & Colour Grading'],
    summary: 'Quiet monochrome portraits balanced against rich festive colour and detail.',
    layout: 'contrast-editorial',
    coverImage: 'bridal-03',
    secondaryImage: 'story-bridal',
    previewVideo: '/media/previews/bridal-preview.mp4',
    fullVideo: '/media/videos/bridal.mp4',
    videoPoster: '/media/posters/bridal.webp',
    gallery: [
      { id: 'story-bridal', caption: 'Three-frame orange lehenga & monochrome story collage', alt: 'Editorial story collage showing festive orange lehenga and black-and-white portrait' },
      { id: 'bridal-01', caption: 'Monochrome over-the-shoulder bridal profile', alt: 'Black-and-white portrait of bride in silk saree and kundan jewellery' },
      { id: 'bridal-02', caption: 'Festive pink & gold haathphool detail', alt: 'Close-up of bridal hands adorned with kundan haathphool and jasmine garlands' },
      { id: 'bridal-03', caption: 'Choker & maang tikka portrait in monochrome', alt: 'Black-and-white bridal portrait highlighting choker necklace and bangles' },
      { id: 'bridal-04', caption: 'Back-hair jada ornament detail', alt: 'Back portrait showcasing traditional gold hair ornament against woven tapestry' },
    ],
  },
  {
    slug: 'surge-supply',
    number: '06',
    title: 'Surge Supply',
    client: 'Surge Supply',
    category: 'Beverage · Mumbai Story',
    year: '2026',
    services: ['Motion Concept', 'Illustrated Story Reel'],
    summary: 'Cultural storytelling rooted in Mumbai streets and city landmarks.',
    layout: 'illustrated-film',
    coverImage: 'surge-01',
    secondaryImage: 'surge-02',
    previewVideo: '/media/previews/surge-preview.mp4',
    fullVideo: '/media/videos/surge.mp4',
    videoPoster: '/media/posters/surge.webp',
    gallery: [
      { id: 'surge-01', caption: 'Chhatrapati Shivaji Maharaj Terminus', alt: 'Illustrated red BEST bus carrying Surge Supply cup past CST Mumbai' },
      { id: 'surge-02', caption: 'Aaram Vada Pav stop', alt: 'Illustrated Surge Supply BEST bus passing Aaram Vada Pav stall' },
      { id: 'surge-03', caption: 'Taj Mahal Palace waterfront', alt: 'Illustrated Surge Supply BEST bus passing Taj Mahal Palace hotel' },
      { id: 'surge-04', caption: 'Bandra-Worli Sea Link crossing', alt: 'Illustrated Surge Supply BEST bus crossing Bandra-Worli Sea Link' },
      { id: 'surge-05', caption: 'Jehangir Art Gallery, Kala Ghoda', alt: 'Illustrated Mumbai scene at Jehangir Art Gallery' },
    ],
  },
  {
    slug: 'paddle-play',
    number: '07',
    title: 'Paddle Play',
    client: 'Paddle Play',
    category: 'Sports & Community',
    year: '2026',
    services: ['Event Reels', 'On-Court Vox-Pops'],
    summary: 'On-court interviews and gameday coverage built around live community energy.',
    layout: 'community-split',
    coverImage: 'paddle-01',
    secondaryImage: 'paddle-02',
    previewVideo: '/media/previews/paddle-play-preview.mp4',
    fullVideo: '/media/videos/paddle-play.mp4',
    videoPoster: '/media/posters/paddle-play.webp',
    gallery: [
      { id: 'paddle-01', caption: 'Was PaddlePlay Worth It? — Gameday setup', alt: 'Host interviewing player beside Paddle Play banner and easel on court' },
      { id: 'paddle-02', caption: 'Two-player court vox-pop at Torba', alt: 'Two players holding pickleball paddles during an on-court interview' },
      { id: 'paddle-03', caption: 'Post-match reaction by heritage court wall', alt: 'On-court interview with player in front of stone campus facade' },
    ],
  },
  {
    slug: 'rashi',
    number: '08',
    title: 'Rashi',
    client: 'Rashi',
    category: 'Fashion · Founder Series',
    year: '2026',
    services: ['Founder Storytelling', 'Rapid-Fire Editing', 'Cutout Graphics'],
    summary: 'Founder-led storytelling and rapid-fire reels generating 41.1K+ organic views.',
    layout: 'founder-cutouts',
    coverImage: 'rashi-views-23k',
    secondaryImage: 'rashi-views-17k',
    previewVideo: '/media/previews/rashi-preview.mp4',
    fullVideo: '/media/videos/rashi.mp4',
    videoPoster: '/media/posters/rashi.webp',
    metrics: [
      { value: '23.5K', label: 'Naming Story Views' },
      { value: '17.6K', label: 'Gup Shup Views' },
      { value: '41.1K+', label: 'Combined Organic Reach' },
    ],
    gallery: [
      { id: 'rashi-views-23k', caption: '23.5K verified views — Naming story founder reel', alt: 'Rashi naming story reel showing 23.5K Instagram views' },
      { id: 'rashi-views-17k', caption: '17.6K verified views — Gup Shup pastel collection reel', alt: 'Rashi Gup Shup reel showing 17.6K Instagram views' },
      { id: 'rashi-01', caption: 'Hi Rashi — Mirror opening hook', alt: 'Rashi in pink striped co-ord looking into an organic framed mirror' },
      { id: 'rashi-03', caption: 'Floating layered jewellery styling cutouts', alt: 'Rashi speaking on mic flanked by layered gold necklace cutout graphics' },
      { id: 'rashi-04', caption: 'The Rosé pants & dress cutout reveal', alt: 'Rashi flanked by floating pastel trouser and mint dress cutouts' },
    ],
  },
];
