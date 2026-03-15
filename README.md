# Brookman Plumbing — Website

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v3 · Leaflet.js · Netlify

---

## Quick Start

```bash
# 1. Install dependencies
npm install --legacy-peer-deps

# 2. Initialize shadcn/ui (one-time setup)
npx shadcn@latest init
# Prompts:
#   Style: New York
#   Base color: Slate (you will override with custom CSS variables)
#   CSS variables: Yes

# 3. Add shadcn components used in the project
npx shadcn@latest add accordion select dialog

# 4. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| UI Library | React 19 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v3 |
| Components | shadcn/ui (Radix UI primitives) |
| Fonts | next/font/google — Playfair Display + DM Sans |
| Maps | Leaflet.js + react-leaflet (OpenStreetMap tiles, no API key) |
| Images | next/image |
| Deployment | Netlify + @netlify/plugin-nextjs |
| CI/CD | GitHub Actions |

---

## Project Structure

```
app/
├── layout.tsx                    # Root layout, fonts, header, footer
├── page.tsx                      # Homepage
├── not-found.tsx                 # Global 404
├── sitemap.ts                    # Auto-generated sitemap
├── robots.ts                     # robots.txt
├── our-story/page.tsx
├── faqs/page.tsx
├── testimonials/page.tsx
├── emergency-plumbing/page.tsx
├── specials/page.tsx
├── contact/page.tsx
├── residential-plumbing/page.tsx
├── commercial-plumbing/page.tsx
├── drain-cleaning/page.tsx
├── sewer-water-lines/page.tsx
├── water-heaters-boilers/page.tsx
├── gas-lines/page.tsx
├── service-areas/
│   ├── page.tsx                  # Service areas hub
│   └── [city]/page.tsx           # Dynamic city pages (18 cities, generateStaticParams)
components/
├── layout/
│   ├── Header.tsx                # Transparent-hero + scroll-to-navy header
│   ├── Footer.tsx                # 3-column footer
│   ├── StickyCallBar.tsx         # Mobile-only tap-to-call bar (C-01)
│   └── SkipNav.tsx               # Accessibility skip link
└── sections/
    ├── Hero.tsx                  # C-03 — 4 variants
    ├── TrustBar.tsx              # C-04
    ├── MeetRobbie.tsx            # C-05
    ├── ServiceCardGrid.tsx       # C-06
    ├── ProcessSteps.tsx          # C-07
    ├── ReviewCard.tsx            # C-08 + ReviewGrid
    ├── EmergencyBanner.tsx       # C-09
    ├── CouponCard.tsx            # C-10 + CouponGrid
    ├── ServiceAreaMap.tsx        # C-11 — Leaflet client component
    ├── ServiceAreaSection.tsx    # Map + city grid wrapper
    ├── ServicePageTemplate.tsx   # Reusable service page layout
    ├── ContactForm.tsx           # C-13 — full + condensed
    ├── InstagramGrid.tsx         # C-14
    ├── FAQAccordion.tsx          # C-16
    └── SchemaMarkup.tsx          # C-17 — JSON-LD structured data
lib/
└── utils.ts                      # Constants, data (reviews, FAQs, cities, services)
public/
└── data/
    └── anne-arundel-county.geojson
styles/
└── globals.css
```

---

## Environment Variables

No environment variables are required for the base build.

```bash
# .env.local — optional enhancements
NEXT_PUBLIC_GOOGLE_PLACE_ID=     # For live Google Reviews widget
INSTAGRAM_ACCESS_TOKEN=           # For live Instagram Basic Display API feed
```

---

## Deployment

### Netlify (Production)

1. Push repo to GitHub
2. Log in to [app.netlify.com](https://app.netlify.com) → **Add new site** → **Import from Git**
3. Select your repository
4. Build settings auto-detected from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `.next`
5. Add GitHub Secrets for CI/CD:
   - `NETLIFY_AUTH_TOKEN` — from Netlify user settings → Personal access tokens
   - `NETLIFY_SITE_ID` — from Netlify site settings → Site information

### Manual Deploy

```bash
npm run build
npx netlify-cli deploy --prod --dir=.next
```

---

## Client Confirmations Still Needed

> These items were flagged in the Designer Spec (Section 10) and are marked with
> `// needs client review` comments throughout the codebase.

1. **Hero photo of Robbie Brookman** — Replace picsum.photos placeholder in `app/page.tsx` hero `imageSrc`
2. **All service page hero photos** — Replace picsum seeds in each service page with real job photos
3. **Instagram profile URL** — Update in `components/sections/InstagramGrid.tsx`
4. **Gold color confirmation** — Is `#D4961A` present in logo/truck wrap?
5. **Maryland Master Plumber license number** — Add to `app/layout.tsx` metadata and `components/layout/Footer.tsx`
6. **Business hours** — Update in `app/contact/page.tsx` and `components/sections/SchemaMarkup.tsx`
7. **Vector logo files** — Replace text logo in `Header.tsx` and `Footer.tsx` with `next/image` SVG once provided
8. **Email address** — Update `info@brookmanplumbing.com` in `lib/utils.ts` with real address
9. **Domain** — Update `metadataBase` in `app/layout.tsx` and all schema URLs from `brookmanplumbing.com`

---

## Design Tokens

All colors, fonts, and type scale are defined in:
- `tailwind.config.ts` — Tailwind utilities
- `styles/globals.css` — CSS custom properties (`--color-*`, `--font-*`)

Color palette:
- `--color-navy: #1B2F5E`
- `--color-navy-dark: #132246`
- `--color-navy-light: #2A4580`
- `--color-gold: #D4961A`
- `--color-gold-light: #F5C842`
- `--color-off-white: #F4F1EC`
- `--color-charcoal: #2B2B2B`
- `--color-emergency-red: #B91C1C`

---

## Accessibility

- Skip navigation link (first focusable element)
- ARIA landmarks on every page (`header`, `main`, `nav`, `footer`)
- All images have explicit `alt` text
- All form inputs have associated `<label>` elements
- Accordion uses `aria-expanded` / `aria-controls` / `role="region"`
- Mobile hamburger uses `aria-label` (open/close states)
- Leaflet map has `aria-label` + city list as accessible fallback
- Focus ring: `2px solid gold` on all interactive elements
- `prefers-reduced-motion` respected — all animations disabled when set

---

*Built by DEVELOPER Agent · Brookman Plumbing Redesign · March 2026*
