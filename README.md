# Sydney Oceania Yachts

Modern, premium yacht charter website for **Sydney Oceania Yachts** — Darling Harbour, Sydney.

## Features

- Responsive single-page home with all brand sections
- Full fleet page with 30 curated yachts and capacity filters
- Individual yacht detail pages with gallery and amenities
- Multi-step booking / enquiry flow
- Contact form with availability request
- FAQ, pricing tiers, testimonials and gallery

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS 3**
- **Framer Motion** for subtle animations

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build & Deploy

```bash
npm run build
npm start
```

Deploy the `.next` output to Vercel, Netlify, or any Node.js host.

## Project Structure

```
src/
├── app/                  # Next.js pages
│   ├── page.tsx          # Home
│   ├── fleet/            # Fleet listing + yacht detail
│   └── booking/          # Booking enquiry flow
├── components/           # UI components
├── data/
│   ├── yachts.ts         # 30 yacht records (edit here)
│   ├── company.ts        # Brand info, pricing, nav
│   ├── experiences.ts    # Service scenarios
│   ├── testimonials.ts
│   ├── faq.ts
│   └── gallery.ts
└── lib/utils.ts
```

## Customisation

1. **Company details** — `src/data/company.ts`
2. **Yacht fleet** — `src/data/yachts.ts` (names, prices, images, amenities)
3. **Colours & fonts** — `tailwind.config.ts` + `src/app/layout.tsx`
4. **Images** — Replace Unsplash URLs with your own yacht photography

## Notes

- Forms are frontend-only (no backend). Wire to your CRM or email service when ready.
- Google Map in Contact section is a placeholder — embed your map iframe there.
