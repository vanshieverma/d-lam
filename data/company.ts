// Single source of truth for company info used across the site.
export const company = {
  name: 'D Lam Infra',
  legalName: 'D Lam Infra Private Limited',
  tagline: 'Crafting Premium Homes. Inspiring Commercial Spaces. Built to Last.',
  foundedYear: 2026,
  phone: '+91 7814499044',
  email: 'dlaminfra01@gmail.com',
  whatsapp: '917814499044',
  address: 'Mahal Hospital Rd, South City, Ayali Khurd, Ludhiana, Punjab 142027',
  mapCoordinates: '30.91469044936989,75.76892823708168 (D LAM INFRA PVT.LTD)',
  mapLink: 'https://www.google.co.in/maps/place/D+LAM+INFRA+PVT.LTD/@30.9146971,75.7688806,21z/data=!4m14!1m7!3m6!1s0x391a81003eefe277:0x5f4fd0a484a19715!2sD+LAM+INFRA+PVT.LTD!8m2!3d30.9146756!4d75.7689287!16s%2Fg%2F11nvhsglv_!3m5!1s0x391a81003eefe277:0x5f4fd0a484a19715!8m2!3d30.9146756!4d75.7689287!16s%2Fg%2F11nvhsglv_?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D',
  city: 'Ludhiana, Punjab',
  social: {
    instagram: 'https://www.instagram.com/dlaminfra?igsi=MTRkZWdsc2Z4aDVpbA==',
  },
  web3FormsAccessKey: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '',
};

// Stats bar on the homepage.
// Highlighting founders' combined experience and key residential/commercial milestones.
export const stats = [
  { label: 'Combined Experience', value: '15+ Yrs' },
  { label: 'Projects Delivered', value: '50+' },
  { label: 'Client Satisfaction', value: '100%' },
];

