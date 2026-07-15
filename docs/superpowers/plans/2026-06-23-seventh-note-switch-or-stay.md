# Seventh Workplace Test Note Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create and save a five-card Xiaohongshu draft titled “5道题，看你该跳槽还是留下”.

**Architecture:** Generate deterministic SVG-based cards through Sharp so all Chinese copy is exact and mobile-readable. Keep publishing files separate from visual generation, then use the Xiaohongshu CLI to fill and save the draft without publishing.

**Tech Stack:** Node.js, Sharp, Xiaohongshu CLI

---

### Task 1: Create publishing copy

**Files:**
- Create: `publish/note-07/title.txt`
- Create: `publish/note-07/content.txt`
- Create: `publish/note-07/README.md`

- [ ] Write the approved title, product-introduction body, image order and manual product-link reminder.
- [ ] Verify the title is within Xiaohongshu’s 20-unit limit.

### Task 2: Generate five cards

**Files:**
- Create: `scripts/generate-note-07-cards.mjs`
- Create: `public/assets/note-07-switch-stay-q1.png`
- Create: `public/assets/note-07-switch-stay-q2.png`
- Create: `public/assets/note-07-switch-stay-q3.png`
- Create: `public/assets/note-07-switch-stay-q4-q5.png`
- Create: `public/assets/note-07-switch-stay-report.png`

- [ ] Render all five cards at exactly 1086×1448.
- [ ] Generate a contact sheet and visually verify text placement.
- [ ] Inspect image metadata and confirm all dimensions.

### Task 3: Save the Xiaohongshu draft

- [ ] Check login with `python scripts/cli.py check-login`.
- [ ] Fill the form using absolute title, body and image paths.
- [ ] Save with `python scripts/cli.py save-draft`.
- [ ] Confirm no publish action was performed.

### Task 4: Version the production package

- [ ] Stage only note-07 files.
- [ ] Commit with `feat: add seventh workplace test note`.
