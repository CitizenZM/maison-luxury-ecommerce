# MAISON — Shopify Theme

A complete, production-ready Shopify theme with dark luxury editorial design.

## Theme Overview

| Design System | Details |
|---|---|
| Color palette | #0A0A0A black · #C8A26A gold · #F8F6F2 warm white |
| Headline font | Cormorant Garamond (Google Fonts) |
| Body font | DM Sans (Google Fonts) |
| Style | Dark luxury editorial, spacious layout |

## Files Included

### Layout
- `layout/theme.liquid` — Main site wrapper
- `layout/password.liquid` — Coming soon page

### Sections (all schema-driven, editable in Shopify Customizer)
- `announcement-bar.liquid` — Rotating promo bar
- `header.liquid` — Sticky header + mega menu + mobile menu
- `hero.liquid` — Split hero with dual product images
- `trust-strip.liquid` — 4-column trust icons
- `brand-story.liquid` — Editorial brand story with pillars
- `featured-collections.liquid` — 6-tile collection grid
- `featured-products.liquid` — Product grid from any collection
- `showrooms-section.liquid` — Global showroom list + image
- `reviews-section.liquid` — Review cards + aggregate rating
- `journal-section.liquid` — Blog preview cards
- `newsletter-section.liquid` — Email capture
- `footer.liquid` — 4-column footer

### Templates
- `index.json` — Homepage (all sections pre-wired)
- `collection.liquid` — Collection with filters + sorting
- `collection.sale.liquid` — Sale collection alternate
- `product.liquid` — PDP with gallery, variants, accordion, sticky CTA
- `cart.liquid` — Cart page with upsell thresholds
- `gift_card.liquid` — Interactive gift card selector
- `page.liquid` — Generic page
- `page.about.liquid` — About page with pillars
- `page.showrooms.liquid` — Showrooms directory
- `blog.liquid` — Blog/journal with featured layout
- `article.liquid` — Article with styled content
- `search.liquid` — Search results
- `404.liquid` — Custom 404
- `password.liquid` — Password/coming soon
- `customers/account.liquid` — Order history
- `customers/login.liquid` — Sign in
- `customers/register.liquid` — Create account

### Assets
- `theme.css` — Complete design system (2,000+ lines)
- `theme.js` — Cart AJAX, mega menu, accordion, scroll animations, search

## Installation

### Option 1 — Shopify CLI (recommended)
```bash
npm install -g @shopify/cli @shopify/theme
shopify theme push --store YOUR-STORE.myshopify.com
```

### Option 2 — Manual Upload
1. Zip the theme folder: `zip -r maison-theme.zip .`
2. Go to Shopify Admin → Online Store → Themes
3. Click "Add theme" → "Upload zip file"
4. Upload `maison-theme.zip`
5. Click "Customize" to start editing

### Option 3 — GitHub Integration
1. Push this repo to GitHub
2. In Shopify Admin → Online Store → Themes → Add theme → Connect from GitHub

## Shopify Customizer Sections

Once installed, every section is editable via **Online Store → Customize**:

- **Announcement Bar** — Edit 3 promo messages
- **Hero** — Upload images, edit headline/subtitle/CTAs
- **Trust Strip** — Edit 4 trust icons and copy
- **Brand Story** — Edit copy, upload image, edit quote
- **Collections** — Add/remove collection tiles, upload images
- **Featured Products** — Connect any collection, set product count
- **Showrooms** — Add/remove locations with full detail
- **Reviews** — Add/remove review cards
- **Journal** — Connect blog posts
- **Footer** — Set social links, about text

## Recommended Shopify Apps

| App | Purpose |
|---|---|
| Klaviyo | Email marketing + newsletter flows |
| Judge.me | Product reviews |
| Search & Discovery | Enhanced collection filtering |
| Rebuy / Fast Bundle | Upsells and bundle builder |
| Loox | Photo reviews |
| Back In Stock | Restock notifications |

## Theme Settings

Go to **Customize → Theme Settings** to configure:
- Brand colors
- Free shipping threshold ($99 default)
- Free gift threshold ($199 default)
- Bundle discount (15% off 2+ items)
- Social media links
- Cart type (drawer or page)
- Animation toggles
