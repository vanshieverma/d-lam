# D Lam Infra — Website

Next.js (App Router) + TypeScript + Tailwind, static export. 5 pages: Home, About, Services, Projects (+ per-project detail pages), Contact.

## ⚠️ Before anything else — real content

This scaffold was built with a lot of `TODO` placeholders because D Lam Infra was incorporated in **2026** (confirmed via its MCA CIN) — there's no real company history, project list, or stats to pull from public records yet. Search every file for `TODO` and replace with real content from the client before launch:

- `data/company.ts` — name, tagline, contact info, real stats
- `data/services.ts` — actual service categories
- `data/projects.ts` — real projects (needs client's photos + permission to publish)
- `app/about/page.tsx` — real founding story, mission/vision/values
- `app/contact/page.tsx` — Web3Forms/Formspree access key, Google Map embed

## Running locally

Requires Node.js 18.17+ installed on your machine.

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Building for deployment (Hostinger / static hosting)

```bash
npm run build
```

This produces a static site in the `out/` folder — plain HTML/CSS/JS, no server needed. Upload the **contents** of `out/` (not the folder itself) to your Hostinger `public_html` directory via File Manager or FTP.

## Project structure

```
app/
  page.tsx                 → Home
  about/page.tsx            → About Us
  services/page.tsx         → Services
  projects/page.tsx         → Projects list
  projects/[slug]/page.tsx  → Individual project page (auto-generated per project in data/projects.ts)
  contact/page.tsx          → Contact
  layout.tsx                → Shared nav/footer/fonts
  globals.css
components/
  Nav.tsx, Footer.tsx, WhatsAppButton.tsx
data/
  company.ts   → site-wide info: name, contact, stats
  services.ts  → services list
  projects.ts  → projects list — add a new project by adding one object here
public/images/ → put real photos here, referenced from data/projects.ts
```

## Adding a new project later

Open `data/projects.ts` and add one object to the array — a page at `/projects/<slug>` is generated automatically on the next build. No other file needs to change.

## Color theme

All colors are defined once in `tailwind.config.ts` under `theme.extend.colors` (the approved "Foundation" palette — forest green + gold on warm stone). To adjust the theme, change values there; the whole site updates.

## Contact form

The form in `app/contact/page.tsx` is wired for [Web3Forms](https://web3forms.com) (free, no backend needed — works with static export). Sign up, get an access key, and paste it into the hidden `access_key` input. [Formspree](https://formspree.io) is a drop-in alternative if preferred.

## Still to do before launch

- [ ] Replace all `TODO` placeholders with real content
- [ ] Add real photos to `public/images/` and reference them in `data/projects.ts`
- [ ] Set up Web3Forms/Formspree account, add access key
- [ ] Add real Google Map embed on Contact page
- [ ] Buy domain + hosting on Hostinger, point DNS
- [ ] Set up Google Business Profile, Analytics, Search Console post-launch
