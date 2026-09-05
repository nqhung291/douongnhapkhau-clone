---
phase: 2
title: "Site chrome – header, nav, footer"
status: completed
priority: P1
effort: "1h15m"
dependencies: [1]
---

# Phase 2: Site chrome – header, nav, footer

## Overview
Rebrand the shared chrome that appears on both pages: topbar, header (logo + tagline + two hotlines), main nav (8 items), footer (3 offices), floating call button, page titles/meta, and the product-page brand strings.

## Requirements
- Functional: identical markup on `index.html` and `product.html` except anchor prefixes (`#x` vs `index.html#x`); all `tel:` links dial the new numbers; no MEGA DUNK strings anywhere in the two HTML files or `product-page.js`.
- Non-functional: mobile nav toggle (`shared.js`) keeps working; header wraps sanely at 768px; footer grid collapses to 2 cols at 1024px, 1 col at 520px.

## Architecture

**Phone constants.** Display with dots as in the docx; `href` digits only.

| Label | Display | href |
|---|---|---|
| Hotline 1 (Hà Nội) | 0937.094.333 | `tel:0937094333` |
| Hotline 2 (Thái Nguyên) | 0966.462.110 | `tel:0966462110` |
| Hải Phòng (footer only) | 0973.092.803 | `tel:0973092803` |

**Topbar** (`.topbar`): slogan → `Rượu, bia nhập khẩu chính hãng giá tốt` (docx badge copy). Contacts → the two hotlines.

**Header** (`.header__inner`):
```html
<a class="logo" href="index.html" aria-label="GIÓNG Food & Beverage">
  <img class="logo__mark" src="assets/images/logo.jpg" alt="GIÓNG Food & Beverage" width="58" height="72" />
  <span class="logo__text">
    <strong>GIÓNG <em>Food &amp; Beverage</em></strong>
    <span class="logo__tagline">Khởi đầu bằng tiếng GIÓNG – Kiến tạo niềm tin</span>
    <small>Since 2022</small>
  </span>
</a>
<form class="search">…unchanged…</form>
<div class="header__hotlines">
  <a class="header__hotline" href="tel:0937094333">[phone svg]<span><small>Hotline tư vấn 1</small><strong>0937.094.333</strong></span></a>
  <a class="header__hotline" href="tel:0966462110">[phone svg]<span><small>Hotline tư vấn 2</small><strong>0966.462.110</strong></span></a>
</div>
<button class="nav-toggle">…unchanged…</button>
```
CSS: `.logo__mark { width:58px; height:72px; object-fit:cover; border-radius:6px; }` (portrait logo, black tile). `.logo__text strong` 22px navy, `em` normal-weight 15px; `.logo__tagline` 12px navy italic; `.logo__text small` uses new token `--gold: #d4a24c`, letter-spacing 2px, uppercase via CSS. `.header__hotlines { display:flex; gap:18px; margin-left:auto; }`; existing `.header__hotline` rule adapted (it is now an `<a>` with nested `<span>`); at ≤1024px hide `.header__hotlines` (replaces current `.header__hotline { display:none }`).

**Nav** (`.nav__list`, same on both pages; product page prefixes `index.html`):

| Item | href | Sub-menu |
|---|---|---|
| QUÀ TẶNG TẾT (`nav__item--hot`) | `#qua-tet` | Hộp quà bia nhập khẩu / Hộp quà rượu vang / Hộp quà tổng hợp (keep) |
| BIA NHẬP KHẨU | `#bia-bi` | Bia Đức→`#bia-duc`, Bia Bỉ, Hà Lan, Tiệp, Pháp, Mỹ, Nga (keep) |
| RƯỢU MẠNH | `#danh-muc` | none |
| RƯỢU VANG | `#vang-noi-bat` | Vang Pháp … Vang nước khác (keep) |
| SẢN PHẨM KHÁC | `#danh-muc` | Trà nhập khẩu / Nước hoa quả (drop "Rượu mạnh", now top-level) |
| KHUYẾN MẠI | `#` | none (section removed; open question 1) |
| KIẾN THỨC | `#kien-thuc` | Kiến thức bia / Kiến thức vang (keep) |
| SỰ KIỆN | `#` | none |

Remove NHÀ HÀNG BISTRO.

**Footer** (`.footer__grid`, 6 cells, order):
1. TRỤ SỞ HÀ NỘI — `SKY CENTRAL – 176 Định Công, Hoàng Mai, TP Hà Nội`, Hotline 0937.094.333
2. TRỤ SỞ HẢI PHÒNG — `55 Đinh Tiên Hoàng, Tân Hưng, TP Hải Phòng`, Hotline 0973.092.803
3. TRỤ SỞ THÁI NGUYÊN — `45 Phủ Liễn, Phan Đình Phùng, TP Thái Nguyên`, Hotline 0966.462.110
4. CẢNH BÁO — unchanged copy
5. THEO DÕI CHÚNG TÔI — unchanged icons + `.footer__note`
6. TỪ KHOÁ TÌM KIẾM — `#footer-tags` (unchanged)

Drop the "Websites:" block (open question 4). CSS: `.footer__grid { grid-template-columns: repeat(3, 1fr); }` → 2 rows of 3; keep the 1024px rule (`1fr 1fr`), add `@media (max-width:520px) .footer__grid { grid-template-columns: 1fr }`. `.footer__bottom` → `Copyright © <span id="year"></span> GIÓNG Food &amp; Beverage`.

**Floaters**: `.floater--call` href → `tel:0937094333`.

**Titles / meta**
- `index.html`: `<title>GIÓNG Food &amp; Beverage – Quà tặng Tết, Bia nhập khẩu, Rượu mạnh, Rượu vang chính hãng</title>`; description: `GIÓNG Food & Beverage – Khởi đầu bằng tiếng GIÓNG, kiến tạo niềm tin. Quà tặng Tết, bia nhập khẩu, rượu mạnh, rượu vang chính hãng giá tốt tại Hà Nội, Hải Phòng, Thái Nguyên.`
- `product.html`: `<title>Sản phẩm – GIÓNG Food &amp; Beverage</title>`; description: `Chi tiết sản phẩm bia nhập khẩu, rượu vang và hộp quà tại GIÓNG Food & Beverage.`
- `product-page.js:40` → `… do GIÓNG Food & Beverage phân phối.`; `:70` → `${p.name} – GIÓNG Food & Beverage`; `:94-95` → the two hotline buttons with new numbers (dot format).

## Related Code Files
- Modify: `index.html`, `product.html`, `assets/js/product-page.js`, `assets/css/style.css` (tokens, `.logo*`, `.header__hotline*`, `.footer__grid`, responsive block)

## Implementation Steps
1. Add `--gold: #d4a24c;` to `:root` in `style.css`.
2. Edit `index.html` topbar, header, nav, footer, floaters, `<title>`/meta per Architecture.
3. Mirror the same edits into `product.html` with `index.html#…` hrefs (product page's nav already uses that prefix; keep).
4. Update `product-page.js` lines 40, 70, 94–95.
5. Update CSS: `.logo__mark`, `.logo__text`, new `.logo__tagline`, `.header__hotlines`, `.header__hotline`, `.footer__grid`, responsive rules (`1024px`: hide `.header__hotlines`, footer 2 cols; `520px`: footer 1 col).
6. `diff <(sed -n '/<header/,/<\/nav>/p' index.html) <(sed -n '/<header/,/<\/nav>/p' product.html)` — only `index.html#` prefixes should differ. Same for the footer block.

## Success Criteria
- [x] `grep -n "MEGA\|0936\|0379\|Bistro\|SINCE 2010\|thinhvang\|megadunk" index.html product.html assets/js/product-page.js` → empty.
- [x] 8 `.nav__item` on each page, in docx order.
- [x] Header shows two hotline blocks ≥1025px; hidden below; hamburger still opens nav at ≤768px.
- [x] Footer renders 6 cells; 3 office headings with the exact addresses.
- [x] Product page title updates to `<name> – GIÓNG Food & Beverage`.

## Risk Assessment
- **Black logo tile on white header looks heavy.** Signal: user feedback. Response: swap for transparent PNG when supplied (open question 3); no code change beyond `src`.
- **Two HTML files drift.** Signal: step-6 diff shows non-prefix differences. Response: fix before moving on.
- **Placeholder `href="#"` scrolls to top.** Accepted; documented in open question 1.
