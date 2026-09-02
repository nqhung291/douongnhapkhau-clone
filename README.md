# douongnhapkhau-clone

From-scratch static rebuild of the homepage of [douongnhapkhau.com](https://douongnhapkhau.com/) (MEGA DUNK – imported beer & wine distributor, Hanoi). No frameworks, no build step, no binary assets — plain HTML/CSS/JS.

## Run

Open `index.html` directly, or serve locally:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Structure

```
index.html            homepage (all sections)
assets/css/style.css  full stylesheet (brand: navy #020a3d, red #b41220)
assets/js/data.js     catalog data: categories, products, promos, news, articles
assets/js/main.js     rendering, carousels, hero slider, mobile nav
assets/favicon.svg    site icon
```

## Notes

- Product imagery is generated as inline SVG placeholders (`productArt()` in `main.js`); swap in real product photos by replacing the `.product__img` markup.
- Catalog entries (names/prices) were sampled from the live site's homepage; two prices not visible in the snapshot are estimates, and "Liên hệ" items have `price: null`.
- Informational site only — no cart/checkout, matching the original (it explicitly states it has no online ordering).
