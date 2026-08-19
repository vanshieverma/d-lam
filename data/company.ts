// Single source of truth for company info used across the site.
export const company = {
  name: 'D Lam Infra',
  legalName: 'D Lam Infra Private Limited',
  tagline: 'Precision Engineering. Dynamic Infrastructure. Sustainable Futures.',
  foundedYear: 2026,
  phone: '+91 98765 43210',
  email: 'info@dlaminfra.com',
  whatsapp: '919876543210',
  address: 'Plot No. C-184, Phase 8B, Industrial Area, Sector 74, Mohali, Punjab',
  city: 'Mohali, Punjab',
  social: {
    linkedin: 'https://linkedin.com/company/d-lam-infra',
    instagram: 'https://instagram.com/d_lam_infra',
  },
};

// Stats bar on the homepage.
// Since the company is newly incorporated, avoid inflating "years in operation."
// Led by founders' combined experience and projected contract sizes.
export const stats = [
  { label: 'Founded', value: '2026' },
  { label: 'Project Portfolio', value: '₹420Cr+' }, // active projects value
  { label: 'Highway Stretch', value: '14Km+' },     // bypass project
  { label: 'Industrial Space', value: '120k SqFt' }, // warehouse project
];

