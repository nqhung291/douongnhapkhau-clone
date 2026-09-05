---
phase: 5
title: "Docs & verification"
status: completed
priority: P2
effort: "30m"
dependencies: [2, 3, 4]
---

# Phase 5: Docs & verification

## Overview
Bring README and CLAUDE.md in line with the rebrand and the removed data groups, then verify both pages in a browser and with greps before committing.

## Requirements
- Functional: docs describe the site as GIÓNG Food & Beverage; `data.js` const list in docs matches code; run/verify instructions unchanged.
- Non-functional: no new markdown outside `plans/` or `docs/`; one focused conventional commit.

## Architecture
Doc edits (minimal, evergreen surfaces only):
- `README.md`: title line → static clone of the douongnhapkhau.com homepage, now branded GIÓNG Food & Beverage (offices Hà Nội / Hải Phòng / Thái Nguyên); structure table `data.js` → "categories, products, articles, keywords"; `assets/images/` line → "logo.jpg, sections/, products/"; drop "hero slider" from the `main.js` line.
- `CLAUDE.md`: "What this is" → GIÓNG Food & Beverage rebrand; `data.js` bullet → remove `PROMOS`, `NEWS`; `main.js` bullet → remove promos/news/hero slider mentions; keep all convention sections (slug rule, specs regex, carousel declaration) verbatim.
- `docs/` does not exist; do not create it for this change.

Verification checklist (run from repo root):
```bash
grep -rn "MEGA DUNK\|0936 388 831\|0379 640 680\|0936388831\|0379640680\|Bistro\|SINCE 2010\|thinhvang\|megadunk" index.html product.html assets README.md CLAUDE.md
grep -rn "PROMOS\|NEWS\|promo-\|news-\|hero__slide\|khuyen-mai\|tin-tuc" index.html product.html assets
for f in $(grep -oh "assets/images/[a-zA-Z0-9/_.-]*" index.html product.html assets/js/*.js | sort -u); do [ -f "$f" ] || echo "MISSING $f"; done
for f in assets/images/sections/*; do grep -q "$(basename $f)" index.html assets/js/*.js assets/css/style.css || echo "ORPHAN $f"; done
python3 -m http.server 8000   # then open both URLs
```
Browser: `http://localhost:8000/` and `http://localhost:8000/product.html?p=bia-pauwel-kwak-330ml` at 1280px and 375px; DevTools console 0 errors, Network 0 404s; hamburger opens nav on mobile width; all `tel:` links carry the new numbers. Stop the server afterwards (`lsof -i :8000`).

## Related Code Files
- Modify: `README.md`, `CLAUDE.md`

## Implementation Steps
1. Edit README.md and CLAUDE.md per Architecture.
2. Run the four grep/loop checks; all must print nothing.
3. Serve, open both pages at both widths, check console/network, click 3 nav items and 1 category tile, open 1 product card.
4. Kill the http.server.
5. Commit everything from phases 1–5 as one commit: `feat: rebrand homepage to GIÓNG Food & Beverage` (CLAUDE.md is currently untracked; include it).

## Success Criteria
- [x] All grep checks empty; no MISSING/ORPHAN lines.
- [x] Both pages: 0 console errors, 0 404s, at 1280px and 375px.
- [x] README/CLAUDE.md contain no MEGA DUNK, PROMOS, NEWS, hero slider references.
- [x] Single commit on `main` with conventional message.

## Risk Assessment
- **Fonts CDN blocked offline** produces console warnings, not errors; ignore.
- **Grep for `MEGA`** could match product names. None exist in the catalog today. Signal: unexpected hit → inspect before editing.
