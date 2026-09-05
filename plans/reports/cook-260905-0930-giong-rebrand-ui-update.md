# Cook report – GIÓNG Food & Beverage rebrand

Plan: `plans/260905-0913-giong-rebrand-ui-update/` · Date: 2026-09-05 · Branch: main

## Delivered
All 7 change requests from `CẬP NHẬT GIAO DIỆN WEBSITE GIÓNG.docx` + implied brand-string cleanup.

| Area | Change |
|---|---|
| Assets | `logo.jpg`, `sections/hero-hop-ruou-tet.jpg`, 6 `sections/cat-*.jpg` (byte-identical to docx embeds); 15 MEGA DUNK-era images removed; favicon → gold G on black |
| Header/topbar | GIÓNG logo, tagline, SINCE 2022, hotlines 0937.094.333 / 0966.462.110 (both pages) |
| Nav | 8 items in docx order; Nhà hàng Bistro removed; KHUYẾN MẠI / SỰ KIỆN are `href="#"` placeholders |
| Hero | Static banner replaces slider: gift-box photo, slogan, Mua ngay + phone, "Quà tặng bia nhập khẩu" badge |
| Sections | 6 new categories; promo + news sections removed end-to-end (HTML/data/JS/CSS/images); 11 articles kept, rebranded |
| Footer | 3 offices (HN/HP/TN) + warning + social + keywords; copyright GIÓNG; old website list dropped |
| Docs | README, CLAUDE.md updated |

Files: `index.html`, `product.html`, `assets/css/style.css`, `assets/js/{data,main,product-page}.js`, `assets/favicon.svg`, `README.md`, `CLAUDE.md`, images.

## Verification
- Grep gates: 0 hits for old brand/phones/removed ids/consts; 0 missing or orphan images.
- Headless browser (agent-browser), 1280 + 375 px: 0 console errors, 0 page errors, 0 broken images (63/63 product images HTTP 200); 6 cats, 11 articles, 4 carousels (57 products), 6 footer h4s, hamburger opens nav, all `tel:` ∈ {0937094333, 0966462110, 0973092803}; product page title/desc/CTA rebranded; not-found slug renders empty block.
- Tester agent: 14/16 pass; 2 reported fails were measurement artefacts (lazy-loaded images not yet fetched; `textContent` across `<br>`), re-verified false.
- Code-reviewer agent: chrome parity, script chain, PRODUCTS byte-identical, CSS balanced, copy verified against docx. Fixed from its findings: dead `.btn--light`, "SINCE 2022" contrast (now `--gold-dark #8a6520`, AA), CLAUDE.md sentence, `&amp;` consistency.

## Not changed (needs client decision)
1. KHUYẾN MẠI / SỰ KIỆN targets (placeholders).
2. Image resolution: docx tiles are 91–233 px, hero 525×221; `cat-bia-nhap-khau` and `cat-ruou-vang` replaced 1920 px mirrors. Same-name drop-in fixes it.
3. Logo has opaque black background (shown as tile).
4. Old MEGA DUNK website links dropped; article titles rebranded; `KEYWORDS` still has "Khuyến mãi".
5. Favicon uses `<text>`; a `<path>` glyph would be more deterministic.
