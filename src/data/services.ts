export interface ServiceItem {
  number: string;
  title: string;
  line: string;
  previewImage: string;
  previewAlt: string;
  tag: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Creative Direction',
    line: 'From the first reference to the final frame.',
    previewImage: 'story-siroya',
    previewAlt: 'Jewels of Siroya editorial story art direction',
    tag: 'Concepts · Moodboards · Styling',
  },
  {
    number: '02',
    title: 'Reels & Short Films',
    line: 'Concepts, shoots and edits made for how people actually watch.',
    previewImage: 'lookbook-02',
    previewAlt: 'Lookbook motion study overhead frame',
    tag: '9:16 Video · Hooks · Pacing',
  },
  {
    number: '03',
    title: 'Product & Lifestyle Stills',
    line: 'Products, people, spaces and everything in between.',
    previewImage: 'bridal-01',
    previewAlt: 'Monochrome editorial portrait in saree and jewellery',
    tag: 'Studio · Natural Light · Portraits',
  },
  {
    number: '04',
    title: 'Social Content & Carousels',
    line: 'Cohesive grid spreads, stories and launch graphics.',
    previewImage: 'pravaya-01',
    previewAlt: 'Pravaya burgundy and gold jewellery carousel cover',
    tag: 'Carousels · Stories · Typography',
  },
  {
    number: '05',
    title: 'Video Editing & Grading',
    line: 'Match cuts, rhythm, colour balance and motion typography.',
    previewImage: 'fck3-04',
    previewAlt: 'FCK-3 denim reel with Pantone swatch graphics',
    tag: 'Match Cuts · Colour · Graphics',
  },
  {
    number: '06',
    title: 'Monthly Production',
    line: 'One planned shoot day, a consistent look and a full content library.',
    previewImage: 'bts-01',
    previewAlt: 'XIXI Studios crew behind the camera on shoot day',
    tag: 'Planning · Shoot Day · Delivery',
  },
];
