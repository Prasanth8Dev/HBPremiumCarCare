# HB Complete Premium Car Care & Repairs — Website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · GSAP + ScrollTrigger · Lenis · Lucide

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) before deploying. It drives canonical URLs, the sitemap, Open Graph and structured data.

## Where to edit things

| What | File |
| --- | --- |
| Phone, WhatsApp, address, Instagram, opening hours, Google rating | `lib/site.ts` |
| Services, “Why choose us” statements, gallery, reviews, review-section photos, before/after | `lib/content.ts` |
| WhatsApp enquiry message template | `lib/whatsapp.ts` |
| Structured data (schema.org AutoBodyShop) | `lib/seo.ts` |
| Page title / description / Open Graph | `app/layout.tsx` |

### Replacing images
All photos live in `public/images/…`. Drop a real photo in **with the same filename** (or update the path in `lib/content.ts`). Recommended: landscape JPG, at least 1600 px wide (2400 px for the hero).

- `hero/hero-car.jpg`: hero background
- `about/workshop.jpg`: introduction section
- `services/*.jpg`: one per service card
- `before-after/before.jpg` + `after.jpg`: same car, same angle
- `gallery/*.jpg`: gallery (category and layout size are set in `lib/content.ts`)
- `sections/*.jpg`: subtle section backgrounds
- `reviews/*.webp`: **real** photos from the HB Google profile, shown under Reviews (list in `reviewPhotos`)

## ⚠️ Before publishing: placeholder content

Everything below is **not confirmed** and is visibly tagged “Placeholder” on the site until changed:

1. **Services list.** Confirm with the owner and set `placeholder: false` in `lib/content.ts`.
2. **Reviews.** The three cards show Google's review highlights from the HB profile (no names, dates or per-review stars, because Google doesn't show them). Full reviews can be added in `lib/content.ts`.
3. **Google rating.** Verified on 28 Nov 2026 as 4.7 from 37 Google reviews. Keep it updated in `lib/site.ts`.
4. **Imagery.** Apart from the Reviews photos, every image is Unsplash stock. The “before” image is a digitally aged copy of the “after” image.
5. **Opening hours** come from the Google profile (28 Nov 2026) and live in `lib/site.ts`. Map coordinates aren't included.
