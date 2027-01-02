# TEKSYNK — Corporate Website

Official standalone corporate website for **TEKSYNK** — built with Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and GSAP ScrollTrigger.

> **Connect · Automate · Achieve**  
> Digital experiences, intelligent software, and connected business systems that help businesses simplify operations, automate workflows, and grow.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Typography:** Manrope (headings) & Inter (body) via `next/font/google`
- **Motion:** Framer Motion + GSAP ScrollTrigger (separated per element, reduced-motion aware)
- **Icons:** Lucide React
- **Validation & Email:** Zod + Nodemailer (real SMTP integration — no fake delivery)

---

## Pages & Routes

| Route | Description |
| --- | --- |
| `/` | 12-section corporate homepage (Hero, About, Services Bento, Products, Solutions, Industries, Technology, Process Timeline, FAQ, Final CTA, Footer) |
| `/about` | Company story, philosophy, snapshot, values, and technology stack |
| `/services` | Interactive hero ecosystem animation and full details for all 8 services |
| `/products` | Interactive suite showcase and 4-column product cards with hover animations |
| `/products/teksynk-crm` | Teksynk CRM — *Complete sales automation* (interactive 6-module preview) |
| `/products/teksynk-hrms` | Teksynk HRMS — *People & payroll, simplified* |
| `/products/tekchat` | TekChat — *WhatsApp Business automation* |
| `/products/tekmeet` | TekMeet — *Meetings, made simple* |
| `/solutions` | Real business use cases and 6 industry sectors |
| `/process` | GSAP ScrollTrigger 7-step delivery timeline |
| `/contact` | Animated response workflow hero + validated inquiry form (`POST /api/contact`) |

Also includes `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, branded `icon.svg`, loading state, error boundary, and custom 404 page.

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in your SMTP credentials so `/api/contact` sends real emails:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SITE_URL=https://teksynk.com

SMTP_HOST=
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=
SMTP_PASS=
CONTACT_FROM_EMAIL=no-reply@teksynk.com
CONTACT_TO_EMAIL=info@teksynk.com
```

> If SMTP variables are not configured, `/api/contact` honestly returns HTTP `503` (`EMAIL_NOT_CONFIGURED`) with direct contact links instead of simulating delivery.

### 3. Run Locally

```bash
# Development server
npm run dev

# Production build & server (recommended for instant page switching)
npm run build
npm run start
```

---

## Quality Checks

```bash
npx tsc --noEmit   # TypeScript typecheck
npm run lint       # ESLint check
npm run build      # Production build
```

---

## Project Structure

```text
public/
  images/teksynk-logo.png      # Official TEKSYNK logo
src/
  app/                         # App Router pages, API route, SEO & error boundaries
  components/
    brand/                     # TeksynkLogo component
    layout/                    # Sticky Navbar (with Products dropdown), Footer, PageHero
    motion/                    # Framer Motion primitives & GSAP ScrollTrigger helpers
    sections/                  # Homepage & hero animation sections
    ui/                        # Reusable Button & SectionHeader components
  data/                        # Centralized company, services, products, solutions & FAQ data
  lib/                         # Utility helpers & Zod validation schema
```

---

## Contact

- **Website:** [https://teksynk.com](https://teksynk.com)
- **Email:** [info@teksynk.com](mailto:info@teksynk.com)
- **Phone:** +91 70167 86959
- **Hours:** Monday – Saturday, 10:00 AM – 6:00 PM IST
- **Address:** C-902, Akshar Greens, Silvassa, Dadra & Nagar Haveli, India
