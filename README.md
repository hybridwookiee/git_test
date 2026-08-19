# XIX / Nineteen

Independent football boot brand. This repo is the tech launch kit: a public pre-drop site plus the operating files you need before suppliers cut bulk.

## Public site

Static pages. No build step.

- `index.html` — brand, Strike brief, waitlist
- `size-guide.html` — UK / EU / US converter
- `privacy.html` / `terms.html` — stubs, replace before checkout

### Preview locally

```bash
python3 -m http.server 4173
```

Open http://localhost:4173

### Put it on the internet

1. Buy a domain (`xixboots.com` or similar).
2. Drop this folder on [Netlify](https://www.netlify.com/) or Cloudflare Pages (publish directory `.`).
3. Waitlist uses **Netlify Forms** (`name="xix-waitlist"`). On Netlify, submissions appear in the form inbox. Off Netlify they are stored in `localStorage` until you point the form at Formspree / Klaviyo.
4. Add Google Workspace on the same domain: `hello@`, `orders@`.

## What you should actually do

Read **[docs/TECH-PLAYBOOK.md](docs/TECH-PLAYBOOK.md)** first. Short version:

1. Domain + email
2. This site live + waitlist
3. GA4 + Meta Pixel
4. SKU file + supplier intake
5. Shopify when samples exist — do not build a custom shop

Send factories **[docs/SUPPLIER-INTAKE.md](docs/SUPPLIER-INTAKE.md)**.

Fill **[data/sku-template.csv](data/sku-template.csv)** as the catalogue source of truth (then import to Shopify).

## Brand note

The mark is **XIX** (Roman nineteen). Do not style it as “X 19” — that collides with old adidas search traffic.
