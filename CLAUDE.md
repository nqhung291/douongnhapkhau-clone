# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

From-scratch static clone of the douongnhapkhau.com homepage, rebranded to GIÓNG Food & Beverage (imported beer/wine/spirits distributor; Hà Nội, Hải Phòng, Thái Nguyên). Plain HTML/CSS/JS, Vietnamese UI copy. No framework, no bundler, no package.json, no tests, no lint. Client change requests live in `plans/`. Informational site only: no cart/checkout, matching the original.

## Run

```bash
python3 -m http.server 8000   # http://localhost:8000
```

Or open `index.html` directly. There is no build step; edits are live on reload. Verify changes by loading both `index.html` and a product URL such as `product.html?p=bia-pauwel-kwak-330ml` in a browser.

## Architecture

Two pages share one stylesheet. Header, nav and footer are duplicated by copy in both HTML files (product page uses `index.html#…` anchors); edit both. Both pages also share a fixed script chain. Scripts are classic globals (no modules), so **load order matters**: `data.js` → `shared.js` → page script. Both HTML files end with that exact `<script>` sequence; keep it if you add files.

- `assets/js/data.js` — the entire catalog as global consts: `CATEGORIES`, `PRODUCTS` (object keyed by group: `featured`, `biaBi`, `biaDuc`, `vang`), `ARTICLES`, `KEYWORDS`. Prices in VND; `price: null` renders "Liên hệ".
- `assets/js/shared.js` — helpers used by both pages: `fmtPrice`, `el` (HTML string → element), `productSlug`, `findProductBySlug`, `productArt` (SVG fallback), `productImage`, `productCard`, `buildCarousel`. Also self-runs footer tags/year and mobile nav toggle.
- `assets/js/main.js` — homepage: renders categories and articles into `#cat-grid` and `#articles`; one carousel per `.carousel[data-products="<group>"]`. The hero is static HTML/CSS.
- `assets/js/product-page.js` — detail page: reads `?p=<slug>`, renders breadcrumb/specs/description, related carousel from the same `PRODUCTS` group. Unknown slug shows a not-found block.
- `assets/css/style.css` — single stylesheet; brand tokens in `:root` (`--navy #020a3d`, `--red #b41220`, `--gold #d4a24c`). BEM-ish class names (`product__img`, `carousel__btn--prev`). Responsive breakpoints at 1024/768/520px.

### Key conventions that span files

- **Slug = image filename.** `productSlug()` derives the URL slug from the `img` path's basename (mirrors the original site's URLs). An entry without `img` falls back to a slugified name. So renaming an image in `assets/images/products/` changes that product's URL. Slugs must be unique across all groups; `findProductBySlug` returns the first match.
- **Specs are parsed from the product name, not stored.** `productSpecs()` in `product-page.js` regex-extracts country (via `cat` "Bia Bỉ"/"Bia Đức" or the trailing "– <Country>" segment), ABV (`8,5%`), pack ("thùng 24 lon"), unit ("chai"/"lon"), volume ("330ml"). New catalog entries should follow the pattern `"<Name> <ABV>% <Country> – <thùng N lon|chai> <NNN>ml"` or the detail page will show fewer specs.
- **Carousel sections are declared in HTML.** Adding a product group means adding the key to `PRODUCTS` in `data.js` and a `<div class="carousel" data-products="<key>">` in `index.html`; `main.js` picks it up automatically.
- **Image fallback.** Entries without `img` render inline SVG from `visual: { kind: bottle|can|case|wine|gift, hue }`. Keep `visual` on every entry even when `img` is set.
- **No binary assets are generated here.** Product images are mirrored from the live site and named after the original slugs; don't rename them casually (see slug rule above). Logo, hero and category tiles are client-supplied (low-res originals; same-name drop-in replacements are expected).
