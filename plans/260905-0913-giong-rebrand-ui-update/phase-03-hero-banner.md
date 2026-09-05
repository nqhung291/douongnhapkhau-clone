---
phase: 3
title: "Hero banner"
status: completed
priority: P1
effort: "45m"
dependencies: [1]
---

# Phase 3: Hero banner

## Overview
Replace the three-slide hero slider with one static banner matching the docx: Tết gift-box photo background, left badge "QUÀ TẶNG / BIA NHẬP KHẨU / Rượu, bia nhập khẩu chính hãng giá tốt", centred slogan "KHỞI ĐẦU BẰNG TIẾNG GIÓNG – KIẾN TẠO NIỀM TIN", "Mua ngay" button + 0937.094.333.

## Requirements
- Functional: banner is the first element after `<nav>` on `index.html` only; slogan text exact; CTA and phone both dial `tel:0937094333`.
- Non-functional: readable over the photo (dark overlay); height 420px desktop / auto on mobile; badge stacks above slogan at ≤768px; no slider JS left in `main.js`.

## Architecture
```html
<section class="hero" aria-label="GIÓNG Food & Beverage – Quà tặng bia nhập khẩu">
  <div class="container hero__inner">
    <div class="hero__badge">
      <span class="hero__badge-top">QUÀ TẶNG</span>
      <strong>BIA NHẬP KHẨU</strong>
      <small>Rượu, bia nhập khẩu chính hãng giá tốt</small>
    </div>
    <div class="hero__content">
      <h1>KHỞI ĐẦU BẰNG TIẾNG GIÓNG<br />KIẾN TẠO NIỀM TIN</h1>
      <div class="hero__cta">
        <a class="btn btn--red" href="tel:0937094333">Mua ngay</a>
        <a class="hero__phone" href="tel:0937094333">[phone svg] 0937.094.333</a>
      </div>
    </div>
  </div>
</section>
```
CSS (replace the whole `/* Hero slider */` block):
- `.hero { position:relative; height:420px; color:#fff; background: linear-gradient(90deg, rgba(2,10,61,.82) 0%, rgba(2,10,61,.55) 45%, rgba(2,10,61,.25) 100%), url("../images/sections/hero-hop-ruou-tet.jpg") center / cover no-repeat; }` — navy overlay keeps the brand palette and hides the photo's softness.
- `.hero__inner { display:flex; align-items:center; gap:40px; height:100%; }`
- `.hero__badge { flex:none; display:flex; flex-direction:column; gap:6px; padding:18px 22px; border:2px solid var(--gold); background:rgba(2,10,61,.7); text-align:center; }`; `-top` 16px letter-spaced, `strong` 26px, `small` 12px gold.
- `.hero__content h1 { font-size:38px; line-height:1.15; letter-spacing:.5px; color:var(--gold); text-shadow:0 2px 8px rgba(0,0,0,.4); }`
- `.hero__cta { display:flex; align-items:center; gap:18px; margin-top:20px; }`; `.hero__phone { font-size:22px; font-weight:700; display:flex; gap:8px; align-items:center; }`
- Delete: `.hero__slide*`, `.hero__kicker`, `.hero__desc`, `.hero__dots*`, `.hero__arrow*`. Responsive: `768px` → `.hero { height:auto; padding:32px 0 }`, `.hero__inner { flex-direction:column; align-items:flex-start; gap:20px }`, `h1 28px`; `520px` → `h1 22px`, `.hero__phone 18px`; remove old `.hero__desc` rule there.
- `.btn--red` already exists (product page); reuse.

JS: delete the `initHero` IIFE from `main.js` (lines 78–110). Nothing else references slides.

## Related Code Files
- Modify: `index.html` (hero section), `assets/css/style.css` (hero block + responsive), `assets/js/main.js` (remove slider)

## Implementation Steps
1. Replace `<section class="hero">…</section>` in `index.html` with the markup above.
2. Replace hero CSS block; prune hero rules in the three media queries.
3. Delete `initHero` from `main.js`.
4. Load `index.html`; confirm no console error (`.hero__dots` null would throw if step 3 is skipped).

## Success Criteria
- [x] Slogan, badge, CTA text exact as docx; `tel:0937094333` on both CTA links.
- [x] `grep -n "hero__slide\|hero__dots\|hero__arrow\|initHero" index.html assets/css/style.css assets/js/main.js` → empty.
- [x] Banner legible at 1200px and 375px widths.

## Risk Assessment
- **525×221 photo stretched to ~1400px wide is blurry.** Mitigation is the navy overlay; signal is visible pixelation in the Phase 5 check. Response: note in report; ask client for hi-res (open question 2). Do not swap in a different photo.
- **Removing the slider drops an interactive feature** the clone had. Docx describes a single banner, matching the live site; accepted.
