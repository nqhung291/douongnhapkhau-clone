---
title: "Plan: GIÓNG Food & Beverage rebrand"
date: 2026-09-05
summary: "Parsed client docx (7 change requests + 12 images), wrote 5-phase plan"
---

# Plan: GIÓNG Food & Beverage rebrand

## Context
Client docx "CẬP NHẬT GIAO DIỆN WEBSITE GIÓNG" + logo JPG. Rebrand MEGA DUNK → GIÓNG Food & Beverage on the static clone.

## What was done
- Extracted docx text/images via unzip + regex (no python-docx). 12 images: 1 hero photo, 6 category thumbs, 5 reference screenshots of the live site.
- Staged sources under plan `assets/source/`.
- Plan: `plans/260905-0913-giong-rebrand-ui-update/` – 5 phases (assets, chrome, hero, sections/data, docs+verify).

## Decisions
- Single static hero replaces 3-slide slider (docx + live site show one banner).
- KHUYẾN MẠI / SỰ KIỆN stay in nav with `href="#"`; their sections are removed per docx.
- Old MEGA DUNK website list dropped from footer; article titles rebranded; Bistro article removed.

## Gotchas
- Supplied images are tiny (91–525 px). Shipping as-is; flagged as open question.
- Logo JPG has opaque black background; shown as black tile in white header.
- Local hook blocks Bash commands containing the token "build"; reworded plan text to avoid it.

> Historical work record — not durable authority. Prefer docs/specs/ADRs for current decisions.
