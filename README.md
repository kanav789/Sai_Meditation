# SAI Meditation

**One Desire. 108 Days. A Personalized Technology for Fulfilment.**

Production-ready Next.js (App Router) landing page for **SAI Meditation — The Supreme Alternative Intensity System**, uniting Indian, Chinese, and Japanese spiritual sciences into a scan-based 108-day metaphysical protocol.

## Technology Stack

- **Framework:** Next.js (App Router) + React 19
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS + `next/font/google` (`Cinzel`, `Cormorant Garamond`, `Plus Jakarta Sans`, `JetBrains Mono`)
- **Motion & Icons:** Framer Motion (selective, reduced-motion-aware) + Lucide React
- **Visuals & Optimization:** Custom AI-generated imagery delivered as AVIF (primary) and WebP (fallback) via `next/image`, plus inline sacred geometry SVGs
- **SEO:** Next.js Metadata API, Open Graph, Twitter/X cards, canonical URLs, JSON-LD structured data, `sitemap.ts`, and `robots.ts`

## Project Structure

```text
sai_medition/
├── public/
│   ├── images/          # Optimized AVIF & WebP visual assets
│   └── icons/           # Brand SVG icon
├── src/
│   ├── app/
│   │   ├── framework/   # Printable / PDF-ready SAI Master Framework (/framework)
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── layout/      # Navbar, Footer, legal info modal buttons
│   │   ├── sections/    # All 16 landing page sections
│   │   ├── ui/          # Modal provider, registration form, reveal motion, headings
│   │   └── visualizations/ # SacredMandalaSvg & TripleWitnessDiagram
│   ├── data/            # Structured landing copy & domain constants
│   ├── hooks/           # Modal state management hook
│   ├── lib/             # API client, form validation, SEO metadata & JSON-LD
│   └── types/           # TypeScript domain & form payload interfaces
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## Getting Started

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional):**

   Copy `.env.example` to `.env.local` and set:
   - `NEXT_PUBLIC_SITE_URL` — canonical domain used by metadata, `sitemap.xml`, and `robots.txt`
   - `NEXT_PUBLIC_SCAN_API_URL` — backend `POST` endpoint to receive validated `ScanRegistrationPayload` JSON submissions

   > Note: When `NEXT_PUBLIC_SCAN_API_URL` is not configured, the registration modal validates all cosmic inputs and 11 intake answers client-side and clearly reports that backend integration is pending rather than simulating a fake registration.

3. **Run development server:**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Typecheck and build for production:**

   ```bash
   npm run typecheck
   npm run build
   npm run start
   ```

## Deployment (Vercel)

This project is configured for zero-config deployment on Vercel:

- `next.config.ts` enables `image/avif` and `image/webp` optimization.
- `src/app/sitemap.ts` and `src/app/robots.ts` generate `/sitemap.xml` and `/robots.txt`.
- Set `NEXT_PUBLIC_SITE_URL` and `NEXT_PUBLIC_SCAN_API_URL` in Vercel Project Environment Variables before deploying.
