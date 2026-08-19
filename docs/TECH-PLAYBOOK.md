# XIX tech playbook

What you can own from the tech side to get the brand selling, without building a custom shop.

Boss and suppliers make the boots. You make it possible to take money, ship pairs, and look like a real brand. That is the whole job for launch.

Do **not** build a custom checkout, warehouse system, or app. Footwear returns, size variants, and payments are already solved by Shopify. Your leverage is setup, data, and the brand site.

---

## What you personally handle

| You own | Boss / suppliers own |
|---|---|
| Domain, email, website, store | Product design, last, materials |
| SKU system, size chart, product pages | Factory samples, QC, production |
| Payments, tax, shipping rules | Cash, pricing, MOQs |
| Waitlist, analytics, pixels | Photography budget, talent |
| Legal pages, returns flow | Company formation, insurance |
| Order emails, customer support inbox | Packaging, physical fulfilment |

---

## Phase 0 — this week, before samples land

These are the unblocking moves. None of them need a finished boot.

1. **Company identity in the browser**
   - Register a domain. First choices: `xixboots.com`, `wearexix.com`, `xixnineteen.com`.
   - Run a trademark search before you spend on ads. Adidas retired the **X** silo, but **X 19** still lives in football search. XIX as *Roman nineteen* is the safer story. Keep the mark as **XIX**, never “X 19”.
   - Google Workspace (or Microsoft 365) on that domain: `hello@`, `orders@`, `press@`. Stop using Gmail for supplier threads.

2. **Put a site live**
   - Ship the landing page in this repo (waitlist + brand story + size guide).
   - Host on Cloudflare Pages, Netlify, or GitHub Pages. Takes an afternoon.
   - Point the domain. Add a privacy/terms stub so the waitlist is not a naked form.

3. **Waitlist**
   - Collect email, country, preferred size, playing surface.
   - That list is the first asset. Use it for sample feedback and drop-day sales.
   - Start on Netlify Forms / Formspree. Move to Klaviyo when Shopify is up.

4. **Shared operating folder**
   - One Google Drive / Notion: suppliers, tech packs, costs, photos, SKUs.
   - You create the structure. Everyone else drops files into it.

---

## Phase 1 — sell the first drop (Shopify, not custom)

### Store

- Shopify Basic is enough. Enable Shopify Payments (or a local equivalent) and Shop Pay on day one. Football-boot traffic is phone-first.
- Theme: a fast, dark, editorial theme. Do not install twenty apps.
- Markets: start with one region (UK or EU is the natural “football boots” language). Add US later; studs, VAT, and returns get painful if you go global on day one.

### Catalogue (this is the real tech work)

Football boots explode into SKUs. You need a boring, strict system before the factory quote lands.

Example:

```
XIX-STRIKE-FG-BLK-UK8
brand-model-surface-colour-size
```

- **Model** — one silhouette at launch. Two colourways max.
- **Surface** — FG / AG / SG / TF / IC. Do not launch all five. Launch FG + AG, or FG only if the factory last is built for it.
- **Size** — UK 6–12 with halves, mapped to EU and US. Publish the chart. Never let Shopify free-text the size.
- **Width** — skip for v1 unless the last is genuinely wide. Width × size × colour is how inventory dies.

Keep the source of truth in `data/sku-template.csv`. Shopify imports from that. When the factory sends a size run, you update one file.

### Product page must-haves

Buyers cannot try on. The page *is* the fitting room.

- On-foot or stud-plate video, even if it is a phone clip of the sample
- Size selector that greys out empty sizes
- Fit line: “true to size” / “go half up” — get this from 10 people on samples before ads
- Surface compatibility in plain English
- Weight, stud pattern, upper material, outsole, country of origin
- Size guide with UK / EU / US converter (this repo has one)
- Returns: free first exchange, 14–30 days, worn-on-grass rules written clearly

### Money and shipping

- Stripe / Shopify Payments, Apple Pay, Google Pay
- VAT/GST configured for the launch country
- Shipping: one tracked service, one price band (or free over a threshold)
- Pack: box in a mailer, returns label in the box or in the returns portal
- Do not offer cash on delivery

### Legal (templates, then a solicitor pass)

- Privacy, terms, cookie notice
- Returns & exchanges
- Shipping & customs
- Accessibility statement can wait; the four above cannot

Companies House / equivalent, product liability insurance, and import paperwork sit with the boss. You still need the public policies live before checkout opens.

---

## Phase 2 — launch stack (keep it tiny)

Install only this:

| Job | Tool |
|---|---|
| Store + checkout | Shopify |
| Email / SMS | Klaviyo (welcome, abandoned cart, drop, post-purchase) |
| Reviews + fit feedback | Judge.me |
| Analytics | GA4 + Meta Pixel + CAPI |
| Support | hello@ inbox, later Gorgias if volume hurts |
| Returns | Shopify native at first; Loop / AfterShip once you feel the return rate |
| Accounting | Shopify → Xero or FreeAgent |

That is enough to take the first 500 orders. ERP, custom apps, and AR try-on are later.

---

## Phase 3 — what to get from suppliers (tech-shaped)

You are the person who turns factory files into a store. Ask for the packet in `docs/SUPPLIER-INTAKE.md` on every sample.

Minimum you must store:

- Tech pack + last measurements
- Size run and grading
- Material and REACH / Prop 65 / UKCA-CE notes
- MOQ, lead time, payment terms, FOB vs DDP
- High-res photos of the actual sample, 360 if possible
- Weight per pair, boxed weight, carton dimensions (shipping rates depend on this)
- Barcode plan (buy a GS1 range, do not invent EAN codes)

Put every sample on a simple QC sheet: glue, stitching, studs, last symmetry, insole, tongue, print quality. Photos of faults go in the shared folder. That is operations, but it is spreadsheet work you can run.

---

## Photography and content pipeline

You do not need a studio for v1.

1. Sample lands → you shoot: lateral, medial, top, heel, stud plate, on-foot, box
2. One 15-second clip: ball roll, stud close-up, walk
3. Filename convention: `XIX-STRIKE-FG-BLK-lat.jpg`
4. Compress for web (Shopify will too). Keep originals in Drive
5. Size-guide photo: foot on paper with a ruler. Cheap, converts

If budget appears, book a proper packshot day before the paid drop. Do not delay the waitlist site for that.

---

## Marketing tech you can set up alone

- Instagram + TikTok on the brand name, same bio link to the waitlist
- Meta Business Manager + Pixel on the site *before* you run ads
- GA4 on the landing page this week
- Klaviyo flows: welcome, drop reminder, abandoned checkout, “how did they fit?”
- No paid ads until size data from samples is honest. Footwear ads with a bad size line burn cash

StatsMapp (or any football audience you already have) is a distribution channel, not the store. Link out. Do not weld the shop into the analytics product.

---

## Explicitly skip until you are taking real orders

- Native iOS/Android app
- Custom headless storefront
- Wholesale B2B portal
- Loyalty programme
- Multi-currency everything
- 3D configurator / AR try-on
- Building your own “operating system”

Those are how DTC brands stall while the factory is still quoting.

---

## Suggested order of work (you)

1. Domain + professional email
2. Deploy this landing page + waitlist
3. GA4 + Meta Pixel
4. Trademark / name check with whoever handles legal
5. SKU spreadsheet + size chart locked
6. Supplier intake filled for the shortlisted factory
7. Shopify store, payments, shipping, legal pages
8. Sample shoot + fit notes from 8–12 players
9. Product pages, Klaviyo, checkout test order
10. Drop to the waitlist first, ads second

---

## Costs you should expect (launch, not fantasy)

Rough monthly, one region:

- Domain + email: cheap
- Shopify Basic
- Klaviyo free/low until the list grows
- Pixel + GA4: free
- Shipping app: optional
- Returns portal: later

One-off: theme, photographer or a day-rate, GS1 barcodes, solicitor review of policies.

The expensive parts are inventory, duties, and returns — not software.

---

## How this repo fits

| Path | Use |
|---|---|
| `index.html` | Public brand site + waitlist |
| `size-guide.html` | UK / EU / US converter you can link from Shopify later |
| `docs/SUPPLIER-INTAKE.md` | Send this to every factory |
| `data/sku-template.csv` | Import skeleton for Shopify |
| `data/size-chart.csv` | Canonical size map |
| `data/waitlist.example.json` | Fields the form collects |

Host the HTML as the pre-drop site. When Shopify is ready, either redirect the domain to Shopify or keep this as the brand layer and send “Shop” to the store.
