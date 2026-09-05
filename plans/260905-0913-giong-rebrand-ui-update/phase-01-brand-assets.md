---
phase: 1
title: "Brand assets"
status: completed
priority: P1
effort: "30m"
dependencies: []
---

# Phase 1: Brand assets

## Overview
Move the supplied logo, hero photo and six category images into `assets/images/`, remove the MEGA DUNK-era images they replace, and replace the favicon. Every later phase references these filenames.

## Requirements
- Functional: all new images present under `assets/images/`; obsolete promo/news/category/hero images deleted; favicon reflects GIÓNG.
- Non-functional: keep original pixel data (no upscaling/fabrication); kebab-case names; product images untouched.

## Architecture
Sources are staged in this plan dir at `assets/source/` (copied out of the docx + user upload). Copy, don't move, so the plan keeps its evidence.

| Source (plan `assets/source/`) | Destination | Size | Note |
|---|---|---|---|
| `logo-giong.jpg` | `assets/images/logo.jpg` | 680×848 | Portrait, black bg. Replaces `logo.png` (delete). |
| `hero-hop-ruou-tet.jpg` | `assets/images/sections/hero-hop-ruou-tet.jpg` | 525×221 | Low-res; used as `background-size: cover`. |
| `cat-qua-tang-tet.jpg` | `assets/images/sections/cat-qua-tang-tet.jpg` | 91×118 | |
| `cat-bia-nhap-khau.jpg` | `assets/images/sections/cat-bia-nhap-khau.jpg` | 138×95 | Overwrites existing file of same name. |
| `cat-ruou-manh.jpg` | `assets/images/sections/cat-ruou-manh.jpg` | 149×105 | Old file is `.jpeg` → delete it. |
| `cat-ruou-vang.jpg` | `assets/images/sections/cat-ruou-vang.jpg` | 127×127 | Overwrites existing. |
| `cat-bia-hoa-qua.jpg` | `assets/images/sections/cat-bia-hoa-qua.jpg` | 154×154 | |
| `cat-san-pham-khac.jpg` | `assets/images/sections/cat-san-pham-khac.jpg` | 233×187 | |

Delete (no longer referenced after phases 3–4): `logo.png`, `sections/cat-hop-qua-tet.jpg`, `sections/cat-nuoc-trai-cay.jpg`, `sections/cat-phu-kien.jpeg`, `sections/cat-ruou-manh.jpeg`, `sections/hero-qua-tet.jpg`, `sections/promo-*.{jpg,jpeg}` (4), `sections/news-*.jpg` (6).

Favicon `assets/favicon.svg` (text asset, hand-written): 48×48, `rx=10` black `#0b0b0b` square, gold `#d4a24c` bold "G" glyph (path or `<text font-family="Arial Black" font-weight="900">`), thin gold rule under it echoing the logo's underline.

## Related Code Files
- Create: `assets/images/logo.jpg`, `assets/images/sections/hero-hop-ruou-tet.jpg`, `assets/images/sections/cat-{qua-tang-tet,bia-nhap-khau,ruou-manh,ruou-vang,bia-hoa-qua,san-pham-khac}.jpg`
- Modify: `assets/favicon.svg`
- Delete: 15 files listed above

## Implementation Steps
1. `cp` each row of the table from `plans/260905-0913-giong-rebrand-ui-update/assets/source/` to its destination.
2. `git rm` the 15 obsolete files (they are tracked). Commit the whole rebrand once at the end of Phase 5 so HEAD never references a missing file.
3. Rewrite `assets/favicon.svg` as described.
4. `ls assets/images assets/images/sections` and compare with the expected set: `logo.jpg`, `products/`, `sections/{hero-hop-ruou-tet, cat-qua-tang-tet, cat-bia-nhap-khau, cat-ruou-manh, cat-ruou-vang, cat-bia-hoa-qua, cat-san-pham-khac}.jpg`.

## Success Criteria
- [x] 8 new images present with exact names above.
- [x] `assets/images/sections/` has exactly 7 files; `assets/images/logo.png` gone.
- [x] `favicon.svg` is valid SVG, gold on black.
- [x] No product image touched (`git status assets/images/products` clean).

## Risk Assessment
- **Low-res images look blurry** at tile/banner size. Signal: visibly soft tiles in the browser check (Phase 5). Response: ship as delivered, list in report; hi-res drop-in later keeps filenames.
- **Overwriting `cat-bia-nhap-khau.jpg` / `cat-ruou-vang.jpg`**: those are also used today by hero slides. Phase 3 removes the slides, so no dangling use. Signal: 404 in Phase 5. Response: fix reference.
