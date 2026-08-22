// Add a new project by adding one object to this array.
// `slug` becomes the URL: /projects/<slug>
export type Project = {
  slug: string;
  name: string;
  category: string;
  location: string;
  year: string;
  status: 'Completed' | 'Ongoing';
  summary: string;      // shown on project cards
  description: string;  // shown on the project detail page
  photos: string[];     // paths under /public/images/
};

// High-quality projects matching our generated image assets
export const projects: Project[] = [
  {
    slug: 'mohali-custom-villas',
    name: 'Mohali Custom Villas',
    category: 'Residential Construction',
    location: 'Mohali, Punjab',
    year: '2026',
    status: 'Ongoing',
    summary: 'Turnkey luxury villas custom-built for residential clients.',
    description:
      'Turnkey civil execution of premium double-story villas in Mohali. Designed and constructed from excavation to finish, including seismic-resistant RCC framing, premium tile work, modular layouts, and energy-efficient building automation.',
    photos: ['/images/project_villa.jpg'],
  },
  {
    slug: 'ludhiana-premium-floors',
    name: 'Ludhiana Luxury Floors',
    category: 'Turnkey Homes for Sale',
    location: 'Ludhiana, Punjab',
    year: '2026',
    status: 'Completed',
    summary: 'Bespoke modern builder floors constructed and offered for turnkey sale.',
    description:
      'Speculative residential project featuring premium builder floors ready for possession. Built using top-grade construction materials, high-end marble flooring, false ceiling details, premium wood frames, and independent car parking.',
    photos: ['/images/hero_residential.jpg'],
  },
  {
    slug: 'amritsar-corporate-plaza',
    name: 'Amritsar Corporate Plaza',
    category: 'Commercial & Retail',
    location: 'Amritsar, Punjab',
    year: '2026',
    status: 'Completed',
    summary: 'Premium commercial complex with corporate offices and retail shops.',
    description:
      'Civil construction of an energy-efficient commercial plaza. Features high-performance glass curtain walls, dedicated retail shop zones on lower floors, modular office units above, robust plumbing, and a landscaped pedestrian pathway.',
    photos: ['/images/project_commercial.jpg'],
  },
];

