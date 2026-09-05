---
phase: 4
title: "Homepage sections & catalog data"
status: completed
priority: P1
effort: "1h"
dependencies: [1]
---

# Phase 4: Homepage sections & catalog data

## Overview
Swap the category grid to the six docx categories, remove the promo and news sections end-to-end (HTML, data, render code, CSS), keep the knowledge section and scrub old-brand wording from its titles.

## Requirements
- Functional: `#cat-grid` renders 6 tiles in docx order with the new images; `#promo-grid`, `#news-grid`, `PROMOS`, `NEWS`, `PROMO_ICON`, `NEWS_ICON` no longer exist; `#kien-thuc` unchanged in behaviour.
- Non-functional: `main.js` has no `getElementById` on a removed node (would throw and stop the rest of the script); no dead CSS for `.promo-*`/`.news-*`.

## Architecture

`data.js` — `CATEGORIES` becomes:
```js
const CATEGORIES = [
  { name: "Quà tặng Tết",   icon: "gift",   img: "assets/images/sections/cat-qua-tang-tet.jpg",   note: "Hộp quà bia, rượu, tổng hợp" },
  { name: "Bia nhập khẩu",  icon: "beer",   img: "assets/images/sections/cat-bia-nhap-khau.jpg",  note: "Bỉ, Đức, Hà Lan, Tiệp…" },
  { name: "Rượu mạnh",      icon: "spirit", img: "assets/images/sections/cat-ruou-manh.jpg",      note: "Whisky, Cognac…" },
  { name: "Rượu vang",      icon: "wine",   img: "assets/images/sections/cat-ruou-vang.jpg",      note: "Pháp, Ý, Chile, Mỹ, Úc…" },
  { name: "Bia hoa quả",    icon: "beer",   img: "assets/images/sections/cat-bia-hoa-qua.jpg",    note: "Bia vị trái cây nhập khẩu" },
  { name: "Sản phẩm khác",  icon: "juice",  img: "assets/images/sections/cat-san-pham-khac.jpg",  note: "Trà, nước ép, phụ kiện" },
];
```
`icon` keys stay valid for the SVG fallback (`CAT_ICONS` in `main.js`); `accessory` icon becomes unused → delete it from `CAT_ICONS`.

Delete `PROMOS` and `NEWS` consts entirely. Update the header comment in `data.js` (drop "MEGA DUNK", mention `CATEGORIES/PRODUCTS/ARTICLES/KEYWORDS`).

`ARTICLES` — keep list, edit:
- "Top 10 loại bia liên doanh ngon nhất tại MEGA DUNK" → "… tại GIÓNG"
- remove "Top 10 loại bia nhập khẩu nhất định phải thử khi đến Nhà hàng MEGA DUNK Bistro"
- "Top 10 bia nhập khẩu dành cho phái nữ tại MEGA DUNK" → "… tại GIÓNG"
- "Top 5 loại bia IPA nhập khẩu ngon nhất tại MEGA DUNK" → "… tại GIÓNG"
Result: 11 articles.

`index.html` — delete `<section id="khuyen-mai">` and `<section id="tin-tuc">`. Re-alternate `section--tinted` so backgrounds still alternate: danh-muc (plain) → qua-tet (tinted) → bia-bi (plain) → bia-duc (tinted) → vang-noi-bat (plain) → kien-thuc (tinted).

`main.js` — delete `PROMO_ICON`, `NEWS_ICON`, the Promos block and the News block. Keep Categories, carousels, Knowledge.

`style.css` — delete `/* Promo grid */` and `/* News grid */` blocks and their lines in the three media queries. `.cat-card__img` aspect-ratio stays `16/10`; the small square-ish images are `object-fit: cover`, accepted.

## Related Code Files
- Modify: `assets/js/data.js`, `assets/js/main.js`, `index.html`, `assets/css/style.css`

## Implementation Steps
1. Edit `CATEGORIES`; delete `PROMOS`, `NEWS`; edit `ARTICLES`; fix header comment.
2. Delete the two sections from `index.html`; re-balance `section--tinted`.
3. Delete promo/news code + `accessory` icon from `main.js`.
4. Delete promo/news CSS (main block + responsive).
5. `grep -rn "PROMOS\|NEWS\|promo\|news\|khuyen-mai\|tin-tuc" index.html product.html assets/js assets/css` → only the nav label `KHUYẾN MẠI` text may remain (no ids/classes).

## Success Criteria
- [x] 6 category tiles, docx order, correct images.
- [x] Homepage order: hero, DANH MỤC SẢN PHẨM, SẢN PHẨM NỔI BẬT, BIA BỈ, BIA ĐỨC, VANG NỔI BẬT, KIẾN THỨC SẢN PHẨM.
- [x] 11 articles, none containing "MEGA DUNK" or "Bistro".
- [x] No console error on load; all 4 carousels still render.

## Risk Assessment
- **Removing `#promo-grid` before its JS** throws `null.append` and aborts later rendering. Do steps 2 and 3 in one edit session; verify in browser.
- **Nav anchors `#khuyen-mai`/`#tin-tuc`** would dangle. Phase 2 already replaces them with `#`; Phase 5 grep confirms.
