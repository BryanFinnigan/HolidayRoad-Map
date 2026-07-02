# Holiday Road Map

A branded Next.js App Router MVP for **Holiday Road Map** — a holiday planning and gift-discovery website with GiftMatch v3.1, GiftGraph starter data, The Holiday Guidebook, WrapLab, Road Map Pages, a coming soon paid planner entry, MerryMap, and local Christmas SEO page structure.

Brand promise: **Plan the season. Find the gifts. Enjoy the road.**

Seasonal positioning: **Less stressful. More joyful.**

## Stack

- Next.js App Router
- TypeScript
- CSS in `app/globals.css`
- Static sample data in `data/`
- GiftMatch v3.1 logic in `lib/matchGifts.ts`: precision-first recommendations, work/life role matching, emotional gift message matching, relationship fit, recipient situation, burden/risk scoring, expandable result routes, and review-carefully handling
- Static downloadable planner files in `public/`
- No external APIs
- No authentication
- No database setup yet

## Getting started

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository into Vercel.
3. Use the default Next.js settings.
4. Optional: set `NEXT_PUBLIC_SITE_URL` in Vercel to your production domain.

## Current public downloads

The MVP now includes a working free download path:

- Bundle: `/downloads/road-map-pages-starter-pack.zip`
- Individual SVG files:
  - `/road-map-pages/starter-pack/gift-tracker.svg`
  - `/road-map-pages/starter-pack/holiday-budget-planner.svg`
  - `/road-map-pages/starter-pack/december-calendar-page.svg`
  - `/road-map-pages/starter-pack/shipping-deadline-tracker.svg`
  - `/road-map-pages/starter-pack/christmas-meal-planner.svg`

These are starter SVG files for the first public Road Map Pages download. Future releases can replace or expand them with the full 20-page library, PDFs, print-ready SVGs, or individual download tracking.

## Planner product structure

The repo now separates two planner pathways:

1. **Free Road Map Pages Starter Pack** — available now as static SVG downloads.
2. **The Holiday Road Map Planner** — coming soon paid print-on-demand product for the September 1 through January 15 season.

Relevant files:

- `data/printableLinks.ts`
- `data/plannerProducts.ts`
- `app/printables/page.tsx`
- `app/planner/page.tsx`

## Important future hooks

- `components/GiftCard.tsx`: replace placeholder affiliate links with real affiliate URLs and use `rel="sponsored nofollow"`.
- `components/NewsletterSignup.tsx`: connect the form to Beehiiv, ConvertKit, Mailchimp, or another email provider.
- `app/printables/page.tsx`: replace starter SVG files with polished final free printables when design assets are finalized.
- `app/planner/page.tsx`: connect the paid planner CTA to a print-on-demand storefront, preorder form, or planner waitlist.
- `app/christmas-near-me/michigan/detroit/page.tsx`: verify all local listings, dates, prices, addresses, and official source links before publication.
- `data/gifts.ts`: expand GiftGraph into a larger structured gift dataset. GiftMatch v3.1 supports optional fields such as `workRoleHints`, `giftIntent`, `relationshipFits`, `recipientSituations`, `emotionalJobs`, `riskLevel`, `setupBurden`, `spaceBurden`, `personalness`, and `returnRisk`.
- Future feature note: investigate **carbon copy Christmas lists** for reusable, duplicable, shared, or template-based gift lists.

## GiftMatch v3.1 notes

GiftMatch v3.1 is built around a calmer holiday-shopping principle:

> Show the safest, strongest gifts first — then let users expand into more discovery.

The matcher supports:

- **Work / life role** matching for teachers, healthcare workers, remote workers, office workers, tradespeople, drivers/commuters, students, parents/caregivers, hosts, retirees, and creative professionals.
- **Gift message** matching: “You deserve a break,” “I appreciate you,” “Make life easier,” “Make a memory,” “Make them laugh,” “Safe but thoughtful,” and more.
- **Relationship appropriateness** so professional, teacher, host, coworker, close-family, friend, and partner gifts can rank differently.
- **Recipient situation** matching for always busy, needs rest, hard to shop for, has everything, new parent, college life, long commute, long shifts, recently moved, loves hosting, trying to simplify, and memory/tradition-oriented recipients.
- **Risk and burden scoring** for setup burden, space burden, maintenance burden, personalness, return risk, and low-stress gift fit.
- **Editorial confidence labels** so cards show Strong fit, Good fit, or Review fit instead of raw scores.
- **Best overall pick** separated from other results.
- **Safest thoughtful bets** shown by default, limited to clean matches with no warnings or conflict notes.
- **Show more thoughtful options** as an expandable section.
- **Explore different gift routes** as expandable practical, timeless, cozy, sentimental, creative, goofy, active, food/treat, experience, last-minute, and impressive lanes.
- **Review carefully** as an expandable section for gifts that may still be useful but have a budget, fit, setup, or avoidance note.
- No crawlable filter-combination URLs. The matcher remains client-side for MVP SEO safety.

## QA notes from the v3.1 pass

Sample scenario checks confirmed that:

- Toddler results prioritize age-appropriate, screen-free, low-risk gifts.
- Teacher results prioritize professional, low-assumption gifts.
- Healthcare worker results prioritize shift recovery and rest when avoidances allow.
- “No kitchen / no cooking / no mugs” blocks kitchen-adjacent ideas from top recommendations.
- “No food” keeps food gifts out of top white elephant results and moves them into review carefully.
- Grandparent sentimental searches can still show non-tech memory gifts while moving digital frames into review carefully when tech is avoided.

## Latest repo reflow

This revision carries GiftMatch v3.1 across the broader site and gives the free/paid planner ecosystem clearer structure. The homepage now promotes the free Road Map Pages starter pack and coming soon paid planner option, `/printables` includes working download links, `/planner` distinguishes the free starter pack from the future paid planner, and the global brand copy leans into **less stressful, more joyful** Christmas planning.
