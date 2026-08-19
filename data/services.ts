// Add/edit services here — no component code needs to change.
export type Service = {
  slug: string;
  title: string;
  description: string;
};

// TODO: confirm actual service categories with the client — these are placeholders
// based on common infra/construction categories, not confirmed for D Lam Infra.
export const services: Service[] = [
  {
    slug: 'road-highway',
    title: 'Road & Highway',
    description: 'Construction and maintenance for state and national highway stretches.',
  },
  {
    slug: 'industrial-builds',
    title: 'Industrial Builds',
    description: 'Factory shells, warehouses and heavy-load structural work.',
  },
  {
    slug: 'civil-structural',
    title: 'Civil & Structural',
    description: 'Commercial and institutional buildings from foundation to finish.',
  },
  {
    slug: 'site-development',
    title: 'Site Development',
    description: 'Grading, drainage and utility groundwork for large sites.',
  },
];
