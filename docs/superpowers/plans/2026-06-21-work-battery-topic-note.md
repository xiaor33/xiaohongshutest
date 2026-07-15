# Work Battery Topic Note Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce four publication-ready Xiaohongshu image cards and a complete manual publishing package for the topic “工作在耗你什么”.

**Architecture:** Keep source copy and generation prompts in a focused `image-cards/work-battery-test/` folder, place final PNG assets in the existing app worktree’s `public/assets/`, and place copyable publishing metadata in `publish/note-02/`. Extend the existing asset manifest and verifier so all final images receive the same dimensional and format checks as the current campaign assets.

**Tech Stack:** Markdown source files, OpenAI image generation, PNG assets, Node.js, Sharp, Vitest/Vite verification.

---

## File map

- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/outline.md`
  - Canonical five-question copy, option meanings, card order, title, and tags.
- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/prompts/01-cover-q1.md`
- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/prompts/02-q2-q3.md`
- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/prompts/03-q4-q5.md`
- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/prompts/04-submit.md`
  - Exact image-generation instructions, using the approved minimal native-note structure.
- Create: `.worktrees/resign-or-stay-mvp/public/assets/note-02-battery-q1.png`
- Create: `.worktrees/resign-or-stay-mvp/public/assets/note-02-battery-q2-q3.png`
- Create: `.worktrees/resign-or-stay-mvp/public/assets/note-02-battery-q4-q5.png`
- Create: `.worktrees/resign-or-stay-mvp/public/assets/note-02-battery-submit.png`
  - Final 3:4 publication images.
- Create: `.worktrees/resign-or-stay-mvp/publish/note-02/title.txt`
- Create: `.worktrees/resign-or-stay-mvp/publish/note-02/tags.txt`
- Create: `.worktrees/resign-or-stay-mvp/publish/note-02/README.md`
  - Copyable title/tags, upload order, and manual publication checklist.
- Modify: `.worktrees/resign-or-stay-mvp/content/asset-copy.json`
  - Register the four new final assets.
- Modify: `.worktrees/resign-or-stay-mvp/scripts/verify-marketing-assets.mjs`
  - Raise the expected asset count from 7 to 11.
- Modify: `.worktrees/resign-or-stay-mvp/README.md`
  - List the four new generated assets and update the documented count.

### Task 1: Consolidate the approved source package

**Files:**
- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/outline.md`
- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/prompts/01-cover-q1.md`
- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/prompts/02-q2-q3.md`
- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/prompts/03-q4-q5.md`
- Create: `.worktrees/resign-or-stay-mvp/image-cards/work-battery-test/prompts/04-submit.md`

- [ ] **Step 1: Copy the approved outline and four prompts into the feature worktree**

Use the existing UTF-8 source files under:

```text
image-cards/work-battery-test/outline.md
image-cards/work-battery-test/prompts/01-cover-q1.md
image-cards/work-battery-test/prompts/02-q2-q3.md
image-cards/work-battery-test/prompts/03-q4-q5.md
image-cards/work-battery-test/prompts/04-submit.md
```

Preserve the exact five questions and A–D options. Adjust only these visual instructions before generation:

```text
Background: pure white or #F7F7F5.
Text: near-black Chinese system sans-serif.
Accent: one muted blue-gray.
Look: native document/test card with generous whitespace.
Do not use electric lime, a dark final page, literal battery UI, thick framing,
paper texture, retro styling, illustrations, logos, watermarks, or extra copy.
```

- [ ] **Step 2: Check source-copy consistency**

Run:

```powershell
rg -n "Q[1-5]|^[-“]?[ABCD] |ADCEB|@问一问|electric lime|near-black background" `
  image-cards/work-battery-test `
  .worktrees/resign-or-stay-mvp/image-cards/work-battery-test
```

Expected:

- Q1 through Q5 occur in order.
- Every question has exactly A, B, C, and D.
- The submit prompt contains `ADCEB @问一问`.
- The worktree prompts do not request electric lime or a dark final page.

- [ ] **Step 3: Commit the source package**

```powershell
git -C .worktrees/resign-or-stay-mvp add image-cards/work-battery-test
git -C .worktrees/resign-or-stay-mvp commit -m "docs: add work battery image source"
```

### Task 2: Generate and visually validate four cards

**Files:**
- Create: `.worktrees/resign-or-stay-mvp/public/assets/note-02-battery-q1.png`
- Create: `.worktrees/resign-or-stay-mvp/public/assets/note-02-battery-q2-q3.png`
- Create: `.worktrees/resign-or-stay-mvp/public/assets/note-02-battery-q4-q5.png`
- Create: `.worktrees/resign-or-stay-mvp/public/assets/note-02-battery-submit.png`

- [ ] **Step 1: Generate the Q1 card**

Use `prompts/01-cover-q1.md` through the image-generation skill. Save the final selected 3:4 PNG as:

```text
public/assets/note-02-battery-q1.png
```

- [ ] **Step 2: Generate the Q2–Q3 card**

Use `prompts/02-q2-q3.md`, retaining the same background, font character, margins, spacing, and blue-gray accent as the Q1 card. Save as:

```text
public/assets/note-02-battery-q2-q3.png
```

- [ ] **Step 3: Generate the Q4–Q5 card**

Use `prompts/03-q4-q5.md` with the same visual system. Save as:

```text
public/assets/note-02-battery-q4-q5.png
```

- [ ] **Step 4: Generate the submit card**

Use `prompts/04-submit.md`, keeping the page light rather than switching to a dark result screen. Make these two lines the dominant content:

```text
把 5 位答案按顺序连起来
评论：ADCEB @问一问
```

Save as:

```text
public/assets/note-02-battery-submit.png
```

- [ ] **Step 5: Visually inspect all four cards**

Open every PNG and verify:

- No missing, duplicated, or visibly malformed Chinese text.
- Q1–Q5 and A–D are complete and ordered.
- No text touches the image edge.
- The first card immediately presents Q1.
- The submit instruction is readable at phone-preview size.
- All four images look like one series.

If a card fails any item, regenerate that card instead of accepting a near miss.

- [ ] **Step 6: Verify image metadata**

Run:

```powershell
@'
import sharp from "sharp";
const files = [
  "note-02-battery-q1.png",
  "note-02-battery-q2-q3.png",
  "note-02-battery-q4-q5.png",
  "note-02-battery-submit.png",
];
for (const file of files) {
  const meta = await sharp(`public/assets/${file}`).metadata();
  console.log(`${file}: ${meta.format} ${meta.width}x${meta.height}`);
}
'@ | node
```

Expected: each line reports `png` and dimensions of at least 1000×1300 with a width/height ratio between 0.74 and 0.76.

### Task 3: Register the final assets

**Files:**
- Modify: `.worktrees/resign-or-stay-mvp/content/asset-copy.json`
- Modify: `.worktrees/resign-or-stay-mvp/scripts/verify-marketing-assets.mjs`
- Modify: `.worktrees/resign-or-stay-mvp/README.md`

- [ ] **Step 1: Add four manifest entries**

Append these objects to `content/asset-copy.json`:

```json
{
  "file": "note-02-battery-q1.png",
  "kicker": "凭第一感觉选，记下字母",
  "title": "工作在耗你什么 Q1",
  "footer": "5道题，找出主要消耗来源"
},
{
  "file": "note-02-battery-q2-q3.png",
  "kicker": "继续检测",
  "title": "工作在耗你什么 Q2-Q3",
  "footer": "按顺序记下字母"
},
{
  "file": "note-02-battery-q4-q5.png",
  "kicker": "快完成了",
  "title": "工作在耗你什么 Q4-Q5",
  "footer": "按顺序记下字母"
},
{
  "file": "note-02-battery-submit.png",
  "kicker": "检测完成",
  "title": "把5位答案连起来",
  "footer": "评论答案串并@问一问"
}
```

- [ ] **Step 2: Update the expected count**

Change:

```js
const EXPECTED_ASSET_COUNT = 7;
```

to:

```js
const EXPECTED_ASSET_COUNT = 11;
```

- [ ] **Step 3: Update the asset documentation**

Change the README sentence from “七张美术图” to “十一张美术图” and add the four new paths under the generated-asset list.

- [ ] **Step 4: Run asset verification**

Run:

```powershell
npm.cmd run assets
```

Expected:

```text
Verifying 11 generated marketing assets...
✓ All generated marketing assets passed verification.
```

- [ ] **Step 5: Commit the cards and manifest**

```powershell
git -C .worktrees/resign-or-stay-mvp add public/assets content/asset-copy.json scripts/verify-marketing-assets.mjs README.md
git -C .worktrees/resign-or-stay-mvp commit -m "feat: add work battery topic cards"
```

### Task 4: Assemble the manual publishing package

**Files:**
- Create: `.worktrees/resign-or-stay-mvp/publish/note-02/title.txt`
- Create: `.worktrees/resign-or-stay-mvp/publish/note-02/tags.txt`
- Create: `.worktrees/resign-or-stay-mvp/publish/note-02/README.md`

- [ ] **Step 1: Write the title**

`title.txt` must contain exactly:

```text
5道题，测出工作在耗你什么
```

- [ ] **Step 2: Write the tags**

`tags.txt` must contain exactly:

```text
#职场 #工作内耗 #职场测试 #上班 #打工人 #工作焦虑 #职业规划 #情绪消耗 #自我探索 #职场成长
```

- [ ] **Step 3: Write the upload checklist**

`README.md` must specify this order:

```text
1. ../../public/assets/note-02-battery-q1.png
2. ../../public/assets/note-02-battery-q2-q3.png
3. ../../public/assets/note-02-battery-q4-q5.png
4. ../../public/assets/note-02-battery-submit.png
```

It must also state:

- Do not add a long body.
- Do not add a product CTA for this theme test.
- Preview all cards on a phone before publishing.
- Final publication remains a manual user action.

- [ ] **Step 4: Check the package**

Run:

```powershell
$title = Get-Content -Raw -Encoding UTF8 publish/note-02/title.txt
$tags = Get-Content -Raw -Encoding UTF8 publish/note-02/tags.txt
"title_chars=$($title.Trim().Length)"
"tag_count=$(([regex]::Matches($tags, '#')).Count)"
```

Expected:

```text
title_chars=13
tag_count=10
```

- [ ] **Step 5: Commit the publishing package**

```powershell
git -C .worktrees/resign-or-stay-mvp add publish/note-02
git -C .worktrees/resign-or-stay-mvp commit -m "content: add work battery publishing package"
```

### Task 5: Run final verification

**Files:**
- Verify all files changed in Tasks 1–4.

- [ ] **Step 1: Run generated-asset checks**

```powershell
npm.cmd run assets
```

Expected: all 11 assets pass.

- [ ] **Step 2: Run the test suite**

```powershell
npm.cmd test
```

Expected: all tests pass.

- [ ] **Step 3: Run the production build**

```powershell
npm.cmd run build
```

Expected: Vite build completes successfully.

- [ ] **Step 4: Check whitespace and working tree**

```powershell
git diff --check
git status --short
```

Expected:

- `git diff --check` prints no errors.
- No required files remain untracked.
- Unrelated user changes, if any, remain untouched.

- [ ] **Step 5: Report the handoff**

Provide clickable paths to the four images and `publish/note-02/README.md`. State that image dimensions, tests, and build passed. Do not publish the note or post any comments automatically.
