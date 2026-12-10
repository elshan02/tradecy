# Tradecy Inc. — Home Renovations Website (`tradecy.ca`)

Official website for **Tradecy Inc. (Design • Build • Renovate)**, a London, Ontario home renovation and general contracting company. Built with **Next.js 16 (App Router)** and **TypeScript** for fast page loads, mobile usability, and local SEO.

**Live Site:** [https://tradecy.ca](https://tradecy.ca)

---

## Features

- **11 SEO-Optimized Pages:** Homepage, About, Projects Portfolio, Services Overview, and 7 dedicated local service pages (`kitchen`, `bathroom`, `basement`, `laundry`, `handyman`, `painting`, `decks-fences`).
- **Technical & Local SEO:** Auto-generated `sitemap.xml` (`app/sitemap.ts`) and `robots.txt` (`app/robots.ts`), permanent `301` redirects from legacy URLs (`next.config.ts`), unique metadata/canonicals per page, and structured JSON-LD (`HomeAndConstructionBusiness`, `Service`, `AboutPage`, and `FAQPage`).
- **Live Google Reviews:** Server-side integration with the **Google Places API (New)** (`components/GoogleReviews.tsx`) cached hourly (`revalidate: 3600`), plus curated room-specific reviews (`components/ServiceReviews.tsx`).
- **Lead-Capture Quote Form:** Client-side form (`components/QuoteForm.tsx`) powered by **Web3Forms** with automatic 10-digit Canadian phone formatting/validation and honeypot spam protection.
- **Interactive Photo Lightbox:** Click-to-zoom project galleries (`components/PhotoGallery.tsx`) with keyboard navigation (`Esc`, `←`, `→`) and Next.js `<Image>` optimization.
- **Responsive Design:** Custom red-and-navy brand stylesheet matched to `tradecy-logo.png`, with a collapsible mobile navigation drawer (`components/Navbar.tsx`).

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React
- **Language:** TypeScript
- **Styling:** Custom CSS (`app/globals.css` + component stylesheets)
- **Integrations:** Google Places API (New), Web3Forms
- **Hosting & CI/CD:** Vercel (auto-deploys on push to `main`)

---

## Project Structure

```text
tradecy/
├── app/
│   ├── layout.tsx              # Root layout, metadata, JSON-LD, top bar, Navbar & Footer
│   ├── globals.css             # Global brand theme & layout styles
│   ├── icon.png                # Browser tab favicon
│   ├── page.tsx                # Homepage (Hero + QuoteForm, Services, Process, Reviews, FAQ)
│   ├── sitemap.ts              # Auto-generated /sitemap.xml
│   ├── robots.ts               # Auto-generated /robots.txt
│   ├── about/                  # About Us page & styles
│   ├── projects/               # Portfolio overview page
│   └── services/
│       ├── page.tsx            # All services overview
│       ├── kitchen/page.tsx
│       ├── bathroom/page.tsx
│       ├── basement/page.tsx
│       ├── laundry/page.tsx
│       ├── handyman/page.tsx
│       ├── painting/page.tsx
│       └── decks-fences/page.tsx
├── components/
│   ├── Navbar.tsx / Navbar.css # Responsive desktop & mobile navigation
│   ├── QuoteForm.tsx           # Web3Forms quote form with 10-digit phone validation
│   ├── GoogleReviews.tsx       # Live Google Places API (New) reviews feed
│   ├── ServiceReviews.tsx      # Reusable room-specific review cards
│   ├── PhotoGallery.tsx / .css # Click-to-zoom lightbox gallery
│   └── HomeFaq.tsx             # SEO FAQ accordion + FAQPage JSON-LD
├── public/
│   ├── tradecy-logo.png        # Horizontal brand logo
│   ├── hero-bg.jpg             # Homepage hero background
│   ├── about-history.jpg       # About page photos
│   ├── about-team.webp
│   └── projects/               # Room-specific project photos (bathroom, kitchen, basement, laundry)
└── next.config.ts              # Next.js config & permanent 301 redirects
```

---

## Environment Variables

Create a `.env.local` file in the project root (never commit `.env.local` to GitHub) and add the same keys in **Vercel → Project Settings → Environment Variables**:

```env
GOOGLE_PLACES_API_KEY=your_google_places_api_new_key
GOOGLE_PLACE_ID=your_tradecy_google_place_id
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Run the development server (http://localhost:3000)
npm run dev

# 3. Run a production build check before pushing
npm run build
npm run start
```

---

## Deployment & Updating Content

- **Deploy:** Pushing to the `main` branch on GitHub automatically triggers a Vercel production build and publishes updates to `https://tradecy.ca` within 1–2 minutes.
- **Adding Project Photos:** Drop optimized `.webp` or `.jpg` images into `public/projects/<room>/` and add their `src`, `alt`, and `caption` entries to the corresponding `app/services/<room>/page.tsx` file.
- **Updating Room Reviews:** Add verbatim Google Business Profile reviews to the `ManualReview[]` array in the matching service page.