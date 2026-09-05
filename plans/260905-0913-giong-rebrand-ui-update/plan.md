---
title: "GIÓNG Food & Beverage rebrand – homepage UI update"
description: "Apply every change request in 'CẬP NHẬT GIAO DIỆN WEBSITE GIÓNG.docx': new logo/tagline/hotlines, new menu, new hero banner, new category tiles, drop promo + news sections, three-office footer."
status: in-progress
priority: P1
effort: "4h"
tags: [rebrand, static-site, ui]
created: 2026-09-05
---

# GIÓNG Food & Beverage rebrand – homepage UI update

## Overview

Source: `assets/source/change-request.docx` (text + 12 embedded images) plus the logo JPG supplied by the user (`assets/source/logo-giong.jpg`, 680×848, gold pegasus + "GIÓNG Food & Beverage" on black).

The site rebrands from MEGA DUNK to **GIÓNG Food & Beverage** and the homepage loses two sections. Everything is plain HTML/CSS/JS with no bundler. Both pages (`index.html`, `product.html`) share header/nav/footer markup by copy, so every chrome edit is applied twice.

### Change requests (docx intent → implementation)

| # | Request (docx) | Implementation |
|---|----------------|----------------|
| 1 | Thay logo MEGA DUNK bằng logo GIÓNG Food & Beverage – "Khởi đầu bằng tiếng GIÓNG – Kiến tạo niềm tin" – Since 2002 | New `assets/images/logo.jpg`; header text block: **GIÓNG Food & Beverage** / tagline / SINCE 2002. New favicon SVG (gold G on black). |
| 2 | Hotline 1: 0937.094.333, Hotline 2: 0966.462.110 | Header shows two hotline blocks (like live site); topbar, floaters, product-page CTA buttons, `tel:` hrefs all updated. |
| 3 | Menu: QUÀ TẶNG TẾT – BIA NHẬP KHẨU – RƯỢU MẠNH – RƯỢU VANG – SẢN PHẨM KHÁC – KHUYẾN MẠI – KIẾN THỨC – SỰ KIỆN (bỏ NHÀ HÀNG) | Rewrite `.nav__list` on both pages in that order; drop Bistro item. |
| 4 | Banner: slogan → "KHỞI ĐẦU BẰNG TIẾNG GIÓNG – KIẾN TẠO NIỀM TIN", "Mua ngay 0937.094.333", badge "QUÀ TẶNG BIA NHẬP KHẨU – Rượu, bia nhập khẩu chính hãng giá tốt", ảnh hộp rượu tết | Replace 3-slide hero slider with one static banner (`assets/images/sections/hero-hop-ruou-tet.jpg`), badge left, slogan + CTA centre. Remove slider JS/CSS. |
| 5 | Danh mục: QUÀ TẶNG TẾT – BIA NHẬP KHẨU – RƯỢU MẠNH – RƯỢU VANG – BIA HOA QUẢ – SẢN PHẨM KHÁC + 6 ảnh | Replace `CATEGORIES` in `data.js`; 6 new `cat-*.jpg` files; delete obsolete ones. |
| 6 | Bỏ CHƯƠNG TRÌNH KHUYẾN MÃI và TIN TỨC – SỰ KIỆN; giữ KIẾN THỨC SẢN PHẨM | Remove `#khuyen-mai` + `#tin-tuc` sections, `PROMOS`/`NEWS` data, render code, CSS, images. Keep `#kien-thuc`; scrub "MEGA DUNK"/"Bistro" from article titles. |
| 7 | Footer: TRỤ SỞ HÀ NỘI (SKY CENTRAL – 176 Định Công, Hoàng Mai; 0937.094.333), HẢI PHÒNG (55 Đinh Tiên Hoàng, Tân Hưng; 0973.092.803), THÁI NGUYÊN (45 Phủ Liễn, Phan Đình Phùng; 0966.462.110); "GIÓNG Food & Beverage" | 6-cell footer grid: 3 offices + CẢNH BÁO + THEO DÕI + TỪ KHOÁ; copyright → GIÓNG Food & Beverage; drop MEGA DUNK website list. |
| 8 | (implied) | Replace every remaining "MEGA DUNK" string: `<title>`, meta, alt, aria-label, `product-page.js` description/title, README, CLAUDE.md. |

## Goals

| # | Goal | Priority |
|---|------|----------|
| 1 | Zero "MEGA DUNK" / old phone number strings remain in `index.html`, `product.html`, `assets/js/*`, README, CLAUDE.md | P1 |
| 2 | Homepage sections in order: hero → danh mục → sản phẩm nổi bật → bia Bỉ → bia Đức → vang → kiến thức → footer | P1 |
| 3 | Both pages render without console errors or 404s; product URLs unchanged | P1 |
| 4 | No orphaned image files or dead CSS for removed sections | P2 |

## Non-goals

- No new product data, no rượu mạnh / bia hoa quả catalog entries (doc supplies none).
- No colour-palette redesign (navy/red tokens stay; only a `--gold` accent added for the tagline). Doc asks for logo swap, not a restyle.
- No sub-pages for KHUYẾN MẠI / SỰ KIỆN menu items (see open questions).
- No change to `product.html?p=<slug>` routing or product images.

## Constraints

- Script order `data.js → shared.js → page script` unchanged (CLAUDE.md).
- Slug = image filename rule: product images untouched; only `sections/` and logo change.
- Images from the docx are low-resolution (see Phase 1 table). Use as delivered; do not fabricate replacements.
- `visual` hint stays on every product entry (unchanged).

## Phases

| # | Phase | Status |
|---|-------|--------|
| 1 | [Phase 1: Brand assets](./phase-01-brand-assets.md) | Completed |
| 2 | [Phase 2: Site chrome – header, nav, footer](./phase-02-site-chrome-header-nav-footer.md) | Completed |
| 3 | [Phase 3: Hero banner](./phase-03-hero-banner.md) | Completed |
| 4 | [Phase 4: Homepage sections & catalog data](./phase-04-homepage-sections-catalog.md) | Completed |
| 5 | [Phase 5: Docs & verification](./phase-05-docs-verification.md) | In progress |

Dependencies: 2, 3, 4 depend on 1 (asset filenames). 5 depends on 2–4. Phases 2–4 all touch `style.css` and `index.html`, so run them sequentially, not in parallel.

## Success Criteria

- [x] `grep -rn "MEGA DUNK\|0936 388 831\|0379 640 680\|0936388831\|0379640680\|Bistro\|SINCE 2010" index.html product.html assets/js README.md CLAUDE.md` returns nothing.
- [x] Header on both pages: GIÓNG logo, brand text, tagline, SINCE 2002, two hotlines 0937.094.333 / 0966.462.110.
- [x] Nav has exactly 8 items in docx order; no NHÀ HÀNG BISTRO.
- [x] Hero: gift-box photo, slogan "KHỞI ĐẦU BẰNG TIẾNG GIÓNG – KIẾN TẠO NIỀM TIN", "Mua ngay" + 0937.094.333, badge "QUÀ TẶNG BIA NHẬP KHẨU".
- [x] Category grid shows 6 tiles in docx order with the 6 supplied images.
- [x] No `#khuyen-mai`, `#tin-tuc`, `PROMOS`, `NEWS`, `.promo-`, `.news-` in code; KIẾN THỨC section still renders 11 articles.
- [x] Footer shows 3 offices with correct addresses/hotlines; copyright "GIÓNG Food & Beverage".
- [x] `python3 -m http.server` → `index.html` and `product.html?p=bia-pauwel-kwak-330ml` load with 0 console errors, 0 404s.
- [x] `assets/images/sections/` contains only files referenced from code.

## Open Questions

1. **KHUYẾN MẠI / SỰ KIỆN menu items** keep their place in the menu but their homepage sections are removed. Plan uses `href="#"` placeholders. Confirm, or supply target URLs.
2. **Image resolution.** Category images are 91–233 px wide, hero photo is 525×221. They will look soft at card/banner size. Plan ships them as delivered; hi-res originals from the client would be a drop-in replacement (same filenames).
3. **Logo background.** Supplied logo is a JPG with solid black background. Plan shows it as a black tile in the white header (no transparency). If a PNG/SVG with transparency exists, drop it in as `assets/images/logo.png` and update the two `<img>` tags.
4. **MEGA DUNK websites** (douongnhapkhau.com, thinhvang.com, megadunk.vn) in the footer: plan removes them as old-brand properties. Confirm.
5. **Article titles** mentioning MEGA DUNK: plan rewrites "tại MEGA DUNK" → "tại GIÓNG" and drops the "Nhà hàng MEGA DUNK Bistro" article. Confirm.

<!-- slug: giong-rebrand-ui-update -->
