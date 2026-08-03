# BuildCraft — Next.js 14 + Tailwind CSS

Reference site ka clone, Next.js 14 (App Router) aur Tailwind CSS se bana hua.
Code simple aur readable rakha gaya hai — advanced patterns avoid kiye hain.

## Setup (apne computer par)

```bash
npm install
npm run dev
```

Phir browser mein `http://localhost:3000` khol lein.

## Structure

```
app/
  layout.tsx      → root layout, font, metadata
  page.tsx         → homepage (sab sections yahan combine hote hain)
  globals.css      → tailwind base styles
components/
  Navbar.tsx        → sticky header + mobile menu
  Hero.tsx          → hero + top stats bar
  TrustedBy.tsx      → client logos strip
  About.tsx          → about section
  Services.tsx        → 6 services grid
  WhyChooseUs.tsx      → dark "advantage" section
  Portfolio.tsx         → filterable projects grid (All/Commercial/Residential/Hospitality)
  StatsBar.tsx           → second dark stats strip
  Testimonials.tsx        → working carousel (prev/next + dots)
  Team.tsx                 → team grid with hover social icons
  CTA.tsx                   → call-to-action strip
  Contact.tsx                → validated contact form (client-side)
  Footer.tsx                  → footer + newsletter input
```

## Functionality implemented

- Mobile responsive nav with hamburger menu
- Portfolio filter buttons (client-side state)
- Testimonials carousel (next/prev/dot navigation)
- Contact form with field validation and a success message on submit
- Hover states, transitions, smooth scroll to sections

## Notes

- Images use Unsplash URLs via `next/image` — replace with your own project
  photos in each component when you have real assets.
- The contact form currently only logs to console + shows a success message.
  To actually send messages, wire `handleSubmit` in `components/Contact.tsx`
  to an API route or a form service (e.g. Resend, Formspree).
