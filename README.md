# douongnhapkhau-clone

From-scratch static clone of the homepage of [douongnhapkhau.com](https://douongnhapkhau.com/), rebranded to **GIÓNG Food & Beverage** (imported beer, wine and spirits distributor; offices in Hà Nội, Hải Phòng, Thái Nguyên). No frameworks, no bundler — plain HTML/CSS/JS.

## Run

Open `index.html` directly, or serve locally:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Structure

```
index.html               homepage (all sections)
product.html             product detail template, driven by ?p=<slug>
assets/css/style.css     full stylesheet (brand: navy #020a3d, red #b41220, gold #d4a24c)
assets/js/data.js        catalog data: categories, products, articles, keywords
assets/js/shared.js      helpers shared by both pages: product card, carousel, slugs, nav
assets/js/main.js        homepage rendering: categories, carousels, articles
assets/js/product-page.js detail rendering: specs parsed from product names, related items
assets/images/           logo.jpg, sections/ (hero + category tiles), products/ (mirrored from the live site)
assets/favicon.svg       site icon
```

Product URLs use the original site's slugs (taken from the image filenames), e.g.
`product.html?p=bia-pauwel-kwak-330ml`.

## Notes

- Product imagery is mirrored from the live site (`assets/images/products/`, filenames follow product slugs); logo, hero and category tiles come from the client's change-request document. Any catalog entry without an `img` falls back to generated inline SVG art (`productArt()` in `shared.js`).
- Catalog entries (names/prices) were sampled from the live site's homepage; two prices not visible in the snapshot are estimates, and "Liên hệ" items have `price: null`.
- Informational site only — no cart/checkout, matching the original (it explicitly states it has no online ordering).
