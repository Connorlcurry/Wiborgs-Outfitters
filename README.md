# Wiborg's Outfitters — Website

Marketing website for Wiborg's Outfitters, an old-school menswear and headwear
store on Voortrekker Road, Parow, Cape Town. Established 1947.

The site is a static, no-e-commerce brochure site. Its job is to drive foot
traffic to the physical store and make it easy to reach the shop on WhatsApp.

## Live site

- Production: https://wiborgs-outfitters.conleecurry.workers.dev
- Preview: https://*-wiborgs-outfitters.conleecurry.workers.dev

## Pages

- `/` — Home
- `/about/` — About the shop
- `/products/` — Product categories
- `/contact/` — Address, hours, directions

## Stack

- Plain HTML, CSS and vanilla JavaScript — no framework, no build step
- Self-hosted fonts (Roboto Slab for headings, Inter for body)
- Images in WebP, lazy-loaded below the fold
- Hosted on Cloudflare Pages, deployed from this repo on push to `main`

## Local development

```bash
python3 -m http.server 8000
# then open http://localhost:8000