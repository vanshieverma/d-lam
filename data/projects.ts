export type GalleryItem = {
  id: string;
  type: 'image' | 'video';
  src: string;
  title: string;
  description: string;
  category?: 'Residential' | 'Office' | 'Retail'; // only relevant for portfolio items
};

export const portfolioGallery: GalleryItem[] = [
  {
    id: 'res-1',
    type: 'image',
    src: '/images/projects/j2.jpg.jpeg',
    title: 'Modern Villa Exterior',
    description: 'A turnkey luxury villa featuring premium finishes and a classic architectural facade.',
    category: 'Residential'
  },
  {
    id: 'res-2',
    type: 'image',
    src: '/images/projects/k1.png',
    title: 'Contemporary Dual-Story',
    description: 'Custom-built home showcasing large glass facades and integrated smart home automation.',
    category: 'Residential'
  },
  {
    id: 'res-3',
    type: 'image',
    src: '/images/projects/WhatsApp Image 2026-08-21 at 11.10.45 PM.jpeg',
    title: 'Urban Builder Floor',
    description: 'Elegant white mansion styling applied to a spacious urban builder floor layout.',
    category: 'Residential'
  },
  {
    id: 'res-4',
    type: 'image',
    src: '/images/projects/WhatsApp Image 2026-08-21 at 11.11.52 PM.jpeg',
    title: 'Premium Flat Roof Design',
    description: 'Seismic-resistant RCC framing combined with a sleek flat roof aesthetic.',
    category: 'Residential'
  },
  {
    id: 'res-6',
    type: 'image',
    src: '/images/projects/j2.png',
    title: 'Villa Compound',
    description: 'Secure gated design ensuring privacy with high-end exterior aesthetic choices.',
    category: 'Residential'
  },
  {
    id: 'res-7',
    type: 'image',
    src: '/images/projects/k11.png',
    title: 'Architectural Rendering',
    description: 'High-fidelity pre-construction rendering used for precise client approval.',
    category: 'Residential'
  },
  {
    id: 'res-8',
    type: 'image',
    src: '/images/projects/op 2.png',
    title: 'Classic White Finish',
    description: 'A signature D Lam Infra look featuring a striking all-white exterior finish.',
    category: 'Residential'
  }
];

export const ongoingMedia: GalleryItem[] = [
  {
    id: 'ong-img-1',
    type: 'image',
    src: '/images/projects/IMG_1540.JPG.jpeg',
    title: 'Commercial Plaza Structural Work',
    description: 'Active site progress showing column erection for a new multi-story retail complex.'
  },
  {
    id: 'ong-img-2',
    type: 'image',
    src: '/images/projects/IMG_1544.JPG.jpeg',
    title: 'Shuttering and Framing',
    description: 'Robust civil work underway for dedicated modular office units.'
  },
  {
    id: 'ong-vid-3',
    type: 'video',
    src: '/images/projects/IMG_1537.MOV',
    title: 'Retail Zone Construction',
    description: 'Lower floor progress designated for high-traffic retail spaces.'
  },
  {
    id: 'ong-vid-4',
    type: 'video',
    src: '/images/projects/IMG_1538.MOV',
    title: 'Reinforcement Inspection',
    description: 'Ensuring structural integrity and safety standards are met on-site.'
  },
  {
    id: 'ong-vid-5',
    type: 'video',
    src: '/images/projects/IMG_1539.MOV',
    title: 'Second Floor Framing',
    description: 'Erecting the framework for the second level office spaces.'
  },
  {
    id: 'ong-vid-7',
    type: 'video',
    src: '/images/projects/IMG_1542.MOV',
    title: 'Scaffolding Setup',
    description: 'Safe and secure scaffolding erected for high-level exterior masonry.'
  }
];
