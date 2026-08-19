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
    slug: 'jalandhar-bypass-expressway',
    name: 'Jalandhar Bypass Expressway',
    category: 'Roads & Highway',
    location: 'Jalandhar, Punjab',
    year: '2026',
    status: 'Ongoing',
    summary: 'Four-lane bypass expressway facilitating seamless freight transport.',
    description:
      'Construction of a 14.2 km greenfield bypass expressway. The project scope includes structural grade-separated interchanges, eco-friendly soil stabilization techniques, drainage networks, and high-visibility road safety infrastructure designed for heavy commercial logistics.',
    photos: ['/images/project_highway.jpg'],
  },
  {
    slug: 'ludhiana-logistics-warehouse',
    name: 'Ludhiana Logistics Warehouse',
    category: 'Industrial Builds',
    location: 'Ludhiana, Punjab',
    year: '2026',
    status: 'Completed',
    summary: 'State-of-the-art eco-friendly warehouse and pre-engineered factory shell.',
    description:
      'A premium 120,000 sq ft pre-engineered steel industrial structure. Built with high-strength structural members, self-insulated roofing sheets, active solar array piping, industrial drainage channels, and reinforced heavy-load concrete flooring.',
    photos: ['/images/project_industrial.jpg'],
  },
  {
    slug: 'amritsar-corporate-plaza',
    name: 'Amritsar Corporate Plaza',
    category: 'Civil & Structural',
    location: 'Amritsar, Punjab',
    year: '2026',
    status: 'Completed',
    summary: 'Multi-story premium commercial complex with modern glass curtain walls.',
    description:
      'Turnkey civil construction of an energy-efficient multi-level commercial complex. Incorporates state-of-the-art thermal glass curtain walls, rainwater harvesting systems, stone-paved landscaping, and multi-level basement parking.',
    photos: ['/images/project_commercial.jpg'],
  },
];

