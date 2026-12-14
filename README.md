# Maanvlam (Ghent, Belgium): midnight-apothecary candle e-commerce showcase

A premium static storefront for an invented Belgian candle brand, built by Vooklu as a portfolio piece for candle businesses
(candle site 3 of 3, the dark counterpart to Hearthfold and Ängsljus). People, reviews, ratings, stockists and credentials are **sample content**.

## Concept
- **Mood:** candlelight in the dark. A former pharmacist's candle apothecary in Patershol: ten numbered, never-reformulated formulas in smoked glass,
  batch numbers and pour dates on every jar, perfumer's lab notes in a mono face, a shop that opens at 16:00.
- **Voice:** precise, nocturnal, a little dry ("Sig.: light at 22:00", "Strike out", "Patient notes", "Fol. 04").
- **Palette:** night `#0D0A0C`, aubergine-black `#1A1216`, aubergine `#2A1720`, oxblood `#6B1F2A`, amber `#E9A54C`, amber-hi `#F6C27A`, brass `#C79A5B`,
  parchment `#EFE5D3`, smoke text `#B7A995`. All body text is parchment/smoke on near-black (contrast > 9:1).
- **Fonts:** Bona Nova 400 + italic (display and body) and Atkinson Hyperlegible Mono 400 (labels, prices, lab notes), via `next/font`.
- **Layout:** left-aligned "ledger" architecture: folio numbers on page heads, a numbered formula index in the hero, collections as cabinet drawers with
  brass pulls, apothecary paper labels on product cards, prescription-slip reviews, a dispensary-ledger cart.

## Signature interactions (all CSS/HTML, no WebGL)
| Feature | How |
|---|---|
| Cursor is the light source | `components/Lamp.tsx`: one 240vmax pre-rendered radial-gradient disc moved with `transform` only (composited, never repainted). On touch screens a draggable flame handle (also arrow-key movable) moves the light. Header lamp switch toggles it and is remembered; off by default for reduced motion and touch. |
| Scroll-scrubbed match strike | `components/MatchStrike.tsx`: JS writes one CSS variable `--p`; every layer (match, spark, wick flame, room glow, captions) derives transform/opacity from it with `clamp()` in `globals.css`. Reduced motion pins the lit state. |
| Ingredient vials | `components/Vials.tsx`: notes as glowing stoppered vials (colour per note); select a vial to read its tincture card. Home bench + top/heart/base on every product page. |
| Hero formula ledger | `components/HeroSpecimen.tsx`: hover/focus a formula to lay its photo over the hero jar and rewrite the jar label (images load on first interaction only). |
| After-dark ritual box | `components/RitualBuilder.tsx`: choose the hour (auto-suggests 3 formulas), swap Vials, add tools, hand-lettered lid label with live preview. |
| Scent consultation | `components/ScentQuiz.tsx`: three questions → a prescription slip with "Sig." instructions and two second opinions. |
| Flickering flames | `.flame` CSS (transform/opacity keyframes only). |

## Pages
Home · Shop/formulary (family / collection / room / price filters, sort, `?collection=` / `?family=` deep links) · 10 product pages · Collections +
Nocturnes / Pharmacopoeia / Smoke Room · Ritual box (gift sets) · Scent finder · Our story & lab · Candle care (HowTo schema) · Journal + 3 articles ·
Wholesale & stockists · FAQ (FAQPage) · Shipping & returns · Contact (stylised SVG night map) · Privacy (GDPR) · Terms · custom 404 · sitemap, robots, `public/llms.txt`.

## Cart and checkout
`components/CartContext.tsx` persists the bag in `localStorage` (`maanvlam-cart-v1`). The drawer is a numbered ledger with a burning-fuse free-delivery bar
(€80, BE/NL/LU), VAT line (21%) and a checkout placeholder: "payment with Bancontact, cards and iDEAL connects through Shopify / Stripe at launch",
plus a pre-filled order email. **No card data is collected.**

## SEO / AEO
Organization + Store/OnlineStore (address, geo, hours), Product with three Offers + sample AggregateRating + Reviews, ItemList, CollectionPage,
BreadcrumbList on inner pages, FAQPage, HowTo, Article on journal posts; unique titles/descriptions with candle + Ghent keywords; OpenGraph/Twitter images; `llms.txt`.

## Performance (Lighthouse 12, local static server, 2026-12-10)
| Page | Mobile Perf | Desktop Perf | A11y | Best Pr. | SEO |
|---|---|---|---|---|---|
| Home | 100 (LCP 1.6 s, TBT 30 ms, CLS 0) | 100 | 100 | 100 | 100 |
| Product (`/shop/oxblood-oud/`) | 100 (LCP 1.6 s, TBT 20 ms) | 100 | 100 | 100 | 100 |

Recipe: inline CSS (`experimental.inlineCss`), AVIF/WebP `<picture>` at 480/768/1200/1600 with explicit sizes, priority LCP image only,
static fonts (2 families, 3 files), server-rendered product grid (client code only filters), `scripts/defer-hydration.mjs` (Next.js runtime starts right after FCP),
no animation of SVG elements (only HTML wrappers via transform/opacity).

## Run / deploy
```bash
npm install        # once, at the repo root (npm workspaces)
npm run dev
npm run build      # static export to out/ + hydration deferral
npx serve out
```
Deploy `out/` to Vercel, Netlify, Cloudflare Pages or any static host; cache `/_next/static/*` and `/images/*` long-term.

## Make it a real client's site
- `lib/site.ts`: name, address, phone, hours, delivery threshold, VAT, FAQ, navigation.
- `lib/products.ts`: formulas (number, latin name, notes with vial colours, lab note, batch, glass, throw, hour), prices, collections, sample reviews.
- `lib/journal.ts`; `lib/images.ts` (alt text). New photos: edit `scripts/images.json`, then `npm run images`.
- `app/globals.css` tokens; `app/layout.tsx` fonts + store JSON-LD; replace `https://maanvlam.example.com` (also in `public/llms.txt`).

Photography: Unsplash (free licence), downloaded and resized locally; photos with readable third-party labels were excluded.
