# Fifth Note Publishing Package Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce a complete five-image Xiaohongshu publishing package for “5道题，看你是真的想辞职，还是只想被好好对待”.

**Architecture:** Keep the note independent from the paid web product. Store reproducible source, analysis, outline and prompts under one topic folder; place final publish-ready images and copy under `publish/note-05/`; reuse the existing protected report-preview image on the final card.

**Tech Stack:** Markdown, JSON, PNG raster generation, Sharp-based dimension verification.

---

### Task 1: Content source and image outline

**Files:**
- Create: `image-cards/quit-or-respect-test/source.md`
- Create: `image-cards/quit-or-respect-test/analysis.md`
- Create: `image-cards/quit-or-respect-test/outline.md`

- [ ] Save the approved title, five questions, option meanings, body copy and tags.
- [ ] Record the five-card swipe flow and fixed minimal visual system.
- [ ] Confirm that only the last card contains product information.

### Task 2: Reproducible image prompts

**Files:**
- Create: `image-cards/quit-or-respect-test/prompts/01-title-q1.md`
- Create: `image-cards/quit-or-respect-test/prompts/02-q2.md`
- Create: `image-cards/quit-or-respect-test/prompts/03-q3.md`
- Create: `image-cards/quit-or-respect-test/prompts/04-q4-q5.md`
- Create: `image-cards/quit-or-respect-test/prompts/05-submit-report.md`

- [ ] Write exact Chinese copy into each prompt.
- [ ] Lock canvas to 1086×1448, near-white background, near-black system sans-serif and muted dark-red accents.
- [ ] Require exact A–D lettering and prohibit extra copy, price, logo, QR code and diagnostic promises.

### Task 3: Generate and inspect five PNG cards

**Files:**
- Create: `public/assets/note-05-quit-respect-q1.png`
- Create: `public/assets/note-05-quit-respect-q2.png`
- Create: `public/assets/note-05-quit-respect-q3.png`
- Create: `public/assets/note-05-quit-respect-q4-q5.png`
- Create: `public/assets/note-05-quit-respect-report.png`

- [ ] Generate card 1 from its saved prompt.
- [ ] Generate cards 2–5 using card 1 as the visual anchor.
- [ ] Inspect every image at original resolution for exact text, hierarchy and safe margins.
- [ ] Regenerate any card containing malformed or missing Chinese text.

### Task 4: Publishing package

**Files:**
- Create: `publish/note-05/publish.txt`
- Create: `publish/note-05/README.md`

- [ ] Save the approved title, body and ten tags in `publish.txt`.
- [ ] List the exact five-image order.
- [ ] Remind the operator to manually attach the existing 3.99 yuan product and stop before final publish.

### Task 5: Verification

- [ ] Verify that all five PNGs are exactly 1086×1448.
- [ ] Verify that the first four cards contain no product or price copy.
- [ ] Verify that the last card mentions the 28-question full version and 30-day action route.
- [ ] Run `git diff --check` and inspect the final package.
