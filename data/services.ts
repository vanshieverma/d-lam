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
    slug: 'custom-home-building',
    title: 'Custom Home Construction',
    description: 'Bespoke residential solutions. We build custom luxury villas and houses on contract, handling everything from architectural planning to the final finishing touches.',
  },
  {
    slug: 'residential-sales',
    title: 'Turnkey Homes for Sale',
    description: 'High-quality modern builder floors and independent houses fully constructed by our team using premium materials and offered ready for immediate purchase.',
  },
  {
    slug: 'commercial-offices',
    title: 'Commercial & Offices',
    description: 'Design and civil construction of premium corporate offices, business plazas, and workspace environments designed for productivity.',
  },
  {
    slug: 'retail-shops',
    title: 'Retail Stores & Shops',
    description: 'Highly functional retail showrooms, market shops, and local shopping complexes designed to maximize consumer engagement.',
  },
];
