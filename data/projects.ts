export type GalleryItem = {
  id: string;
  type: 'image' | 'video';
  src: string;
  title: string;
  description: string;
  category?: 'Residential' | 'Office' | 'Retail';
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

// 8 On-Site Construction Video Recordings
export const ongoingMedia: GalleryItem[] = [
  {
    id: 'ong-vid-1',
    type: 'video',
    src: '/images/projects/MicrosoftTeams-video.mp4',
    title: 'On-Site Earthwork & Excavation',
    description: 'Heavy machinery preparing deep foundation trenches for column footings.'
  },
  {
    id: 'ong-vid-2',
    type: 'video',
    src: '/images/projects/MicrosoftTeams-video (1).mp4',
    title: 'Column Steel Reinforcement',
    description: 'TMT steel rebar cage tying and vertical alignment check by structural engineers.'
  },
  {
    id: 'ong-vid-3',
    type: 'video',
    src: '/images/projects/MicrosoftTeams-video (2).mp4',
    title: 'Slab Concrete Casting',
    description: 'Ready-mix concrete pouring using high-capacity boom pump on site.'
  },
  {
    id: 'ong-vid-4',
    type: 'video',
    src: '/images/projects/MicrosoftTeams-video (3).mp4',
    title: 'Site Operations & Inspection Walkthrough',
    description: 'Supervisory inspection of beam shuttering and safety scaffolding.'
  },
  {
    id: 'ong-vid-5',
    type: 'video',
    src: '/images/projects/IMG_1537.mp4',
    title: 'Retail Zone Structure',
    description: 'Lower floor progress designated for high-traffic retail commercial spaces.'
  },
  {
    id: 'ong-vid-6',
    type: 'video',
    src: '/images/projects/IMG_1538.mp4',
    title: 'Structural Safety Verification',
    description: 'Verifying rebar spacing and concrete cover before final pour.'
  },
  {
    id: 'ong-vid-7',
    type: 'video',
    src: '/images/projects/IMG_1539.mp4',
    title: 'Multi-Story Column Alignment',
    description: 'Vertical laser alignment and shuttering check for upper level columns.'
  },
  {
    id: 'ong-vid-8',
    type: 'video',
    src: '/images/projects/IMG_1542.mp4',
    title: 'High-Level Scaffolding & Masonry',
    description: 'Exterior structural brickwork and safety netting assembly.'
  }
];

export type Project = {
  slug: string;
  name: string;
  category: string;
  location: string;
  year: string;
  status: string;
  description: string;
  photos: string[];
  videos?: string[];
};

export const projects: Project[] = portfolioGallery.map((item) => ({
  slug: item.id,
  name: item.title,
  category: item.category || 'Residential',
  location: 'Gurugram & NCR',
  year: '2024',
  status: 'Completed',
  description: item.description,
  photos: [item.src],
}));
