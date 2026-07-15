# Third Note First Sales Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce a four-card third Xiaohongshu note that preserves the interactive quiz format while introducing the existing 3.99 yuan 12-question product for the first time.

**Architecture:** Store canonical copy and generation prompts together under a new third-note source folder, generate four 3:4 PNG cards into the existing asset directory, and create one publishing text file that combines title and tags. Reuse the current product listing, product cover, deployed test site, and automatic-reply copy; only add a pre-publish checklist for the manual Xiaohongshu product association and order-flow validation.

**Tech Stack:** Markdown source files, OpenAI image generation, PNG assets, Node.js, Sharp, Vitest, Vite, PowerShell, HTTPS endpoint checks.

---

## File map

- Create: `image-cards/quit-readiness-test/outline.md`
  - Canonical five-question copy, card structure, final CTA, title, and tags.
- Create: `image-cards/quit-readiness-test/prompts/01-title-q1.md`
- Create: `image-cards/quit-readiness-test/prompts/02-q2-q3.md`
- Create: `image-cards/quit-readiness-test/prompts/03-q4-q5.md`
- Create: `image-cards/quit-readiness-test/prompts/04-submit-product.md`
  - Exact image-generation instructions for the four cards.
- Create: `public/assets/note-03-readiness-q1.png`
- Create: `public/assets/note-03-readiness-q2-q3.png`
- Create: `public/assets/note-03-readiness-q4-q5.png`
- Create: `public/assets/note-03-readiness-submit.png`
  - Final third-note image series.
- Create: `publish/note-03/publish.txt`
  - Combined title and ten tags.
- Create: `publish/note-03/README.md`
  - Upload order, product-association instructions, and manual closure checklist.
- Modify: `content/asset-copy.json`
  - Add four new asset records.
- Modify: `scripts/verify-marketing-assets.mjs`
  - Raise expected final asset count from 11 to 15.
- Modify: `README.md`
  - Document fifteen assets, new source folder, publishing package, and clarify that the upcoming third note is the first note linked to the product.

### Task 1: Create the canonical third-note source package

**Files:**
- Create: `image-cards/quit-readiness-test/outline.md`
- Create: `image-cards/quit-readiness-test/prompts/01-title-q1.md`
- Create: `image-cards/quit-readiness-test/prompts/02-q2-q3.md`
- Create: `image-cards/quit-readiness-test/prompts/03-q4-q5.md`
- Create: `image-cards/quit-readiness-test/prompts/04-submit-product.md`

- [ ] **Step 1: Write `outline.md` with exact canonical copy**

Include this title:

```text
5道题，看看你适不适合现在辞职
```

Include these exact questions and options:

```text
Q1 你认真想辞职，持续多久了？
A 这几天突然冒出来的
B 一两个月，时好时坏
C 半年以上，反复出现
D 已经很久，而且越来越确定

Q2 如果只换主管、团队或职责，你会怎样？
A 大概率就不想辞了
B 可能会好很多
C 只能改善一小部分
D 核心问题完全不会改变

Q3 现在这份工作，还在给你积累什么？
A 能力、资源和机会都很明确
B 还有一些值得留下的东西
C 主要只剩一份工资
D 不仅没积累，还在持续消耗

Q4 如果下个月离职，你目前准备得怎样？
A 资金和下一步都准备好了
B 有一点缓冲，也有大致方向
C 只有想法，现实准备很少
D 什么都没准备，只想马上逃开

Q5 如果再留三个月，你最可能怎样？
A 能解决关键问题，继续积累
B 可以观察，但要设明确期限
C 状态大概不会有明显变化
D 只会越来越累，更难行动
```

Include this final interaction copy:

```text
把 5 位答案按顺序连起来
例如：CBDCD
评论：CBDCD @问一问
想看完整判断和 7 天行动清单
可做下方 12 题完整版
```

- [ ] **Step 2: Write four generation prompts**

All prompts must lock this visual system:

```text
Canvas: strict 3:4 portrait.
Background: #F7F7F5.
Text: near-black Chinese system sans-serif.
Accent: muted blue-gray #73869A only.
Layout: left aligned, generous safe margins, spacious vertical rhythm.
Decoration: one thin neutral-gray divider where needed.
```

Card-specific structure:

```text
01-title-q1.md: title + “凭第一感觉选，记下字母” + Q1
02-q2-q3.md: Q2 above Q3, one thin divider, no heading
03-q4-q5.md: Q4 above Q5, one thin divider, no heading
04-submit-product.md: comment action first; the two product lines smaller and visually secondary
```

Every prompt must explicitly forbid:

```text
extra copy, separate poster cover, sales badge, price, product mockup,
electric lime, dark background, battery UI, retro styling, paper texture,
illustrations, photographs, colored option boxes, 3D text, logo, watermark,
QR code, medical or psychological claims
```

- [ ] **Step 3: Run source-copy checks**

Run:

```powershell
$root = "image-cards/quit-readiness-test"
$text = Get-Content -Raw -Encoding UTF8 "$root/outline.md"
"questions=$(([regex]::Matches($text, '(?m)^Q[1-5] ')).Count)"
"options=$(([regex]::Matches($text, '(?m)^[ABCD] ')).Count)"
"has_example=$($text.Contains('CBDCD'))"
"has_mention=$($text.Contains('@问一问'))"
"has_product_cta=$($text.Contains('下方 12 题完整版'))"
```

Expected:

```text
questions=5
options=20
has_example=True
has_mention=True
has_product_cta=True
```

- [ ] **Step 4: Confirm product copy is isolated**

Run:

```powershell
rg -n "12 题完整版|7 天行动清单|商品|3.99" `
  image-cards/quit-readiness-test/prompts
```

Expected:

- Product CTA appears only in `04-submit-product.md`.
- The prompts do not contain `3.99`, a price badge, or direct purchase pressure.

- [ ] **Step 5: Commit the source package**

```powershell
git add image-cards/quit-readiness-test
git commit -m "docs: add third note image source"
```

### Task 2: Generate and validate the four third-note cards

**Files:**
- Create: `public/assets/note-03-readiness-q1.png`
- Create: `public/assets/note-03-readiness-q2-q3.png`
- Create: `public/assets/note-03-readiness-q4-q5.png`
- Create: `public/assets/note-03-readiness-submit.png`

- [ ] **Step 1: Generate the first card**

Generate from `prompts/01-title-q1.md` using the built-in image-generation tool. Save the selected output as:

```text
public/assets/note-03-readiness-q1.png
```

Use the existing `public/assets/note-02-battery-q1.png` as a visual reference for typography character, background, blue-gray accent, margins, and native-document feel.

- [ ] **Step 2: Generate the Q2–Q3 card**

Generate from `prompts/02-q2-q3.md`, using the selected first card as the visual reference. Save as:

```text
public/assets/note-03-readiness-q2-q3.png
```

- [ ] **Step 3: Generate the Q4–Q5 card**

Generate from `prompts/03-q4-q5.md`, using the selected first card as the visual reference. Save as:

```text
public/assets/note-03-readiness-q4-q5.png
```

- [ ] **Step 4: Generate the submit/product card**

Generate from `prompts/04-submit-product.md`, matching the same series. Save as:

```text
public/assets/note-03-readiness-submit.png
```

The visual hierarchy must be:

1. Comment action.
2. Example answer string.
3. Smaller product handoff.

Do not display the price on the image.

- [ ] **Step 5: Visually inspect all four cards**

Verify:

- Title, Q1–Q5, A–D options, `CBDCD`, and `@问一问` are exact.
- No text is clipped or placed too close to the edge.
- The first three cards contain no product CTA.
- The final card presents the comment action before the product handoff.
- All four cards use one coherent visual system.

Regenerate any card containing a typo, malformed Chinese character, missing option, or inconsistent hierarchy.

- [ ] **Step 6: Normalize and verify metadata**

If the built-in generator returns a non-3:4 canvas, add only matching `#F7F7F5` side padding and resize the complete canvas to 1086×1448. Do not crop text or redraw content.

Run:

```powershell
@'
import sharp from "sharp";
const files = [
  "note-03-readiness-q1.png",
  "note-03-readiness-q2-q3.png",
  "note-03-readiness-q4-q5.png",
  "note-03-readiness-submit.png",
];
for (const file of files) {
  const meta = await sharp(`public/assets/${file}`).metadata();
  console.log(`${file}: ${meta.format} ${meta.width}x${meta.height} ratio=${(meta.width / meta.height).toFixed(3)}`);
}
'@ | node
```

Expected: all four lines report `png 1086x1448 ratio=0.750`.

- [ ] **Step 7: Commit the final cards**

```powershell
git add public/assets/note-03-readiness-*.png
git commit -m "feat: add third note readiness cards"
```

### Task 3: Register the third-note assets

**Files:**
- Modify: `content/asset-copy.json`
- Modify: `scripts/verify-marketing-assets.mjs`
- Modify: `README.md`

- [ ] **Step 1: Append four manifest records**

Append:

```json
{
  "file": "note-03-readiness-q1.png",
  "kicker": "凭第一感觉选，记下字母",
  "title": "适不适合现在辞职 Q1",
  "footer": "先看清状态，再决定下一步"
},
{
  "file": "note-03-readiness-q2-q3.png",
  "kicker": "继续作答",
  "title": "适不适合现在辞职 Q2-Q3",
  "footer": "按顺序记下字母"
},
{
  "file": "note-03-readiness-q4-q5.png",
  "kicker": "快完成了",
  "title": "适不适合现在辞职 Q4-Q5",
  "footer": "按顺序记下字母"
},
{
  "file": "note-03-readiness-submit.png",
  "kicker": "完成作答",
  "title": "评论5位答案串",
  "footer": "下方可做12题完整版"
}
```

- [ ] **Step 2: Raise the expected asset count**

Change:

```js
const EXPECTED_ASSET_COUNT = 11;
```

to:

```js
const EXPECTED_ASSET_COUNT = 15;
```

- [ ] **Step 3: Update asset documentation**

In `README.md`:

- Change “十一张美术图” to “十五张美术图”.
- Change “十一张最终 PNG” to “十五张最终 PNG”.
- Add the four new third-note asset paths.
- Add `image-cards/quit-readiness-test/` to the source-folder list.
- Add `publish/note-03/` to the publishing-material list.
- Change the launch checklist wording so it says the third note is the first product-linked note, not the first published note.

- [ ] **Step 4: Run asset verification**

Run:

```powershell
npm.cmd run assets
```

Expected:

```text
Verifying 15 generated marketing assets...
✓ All generated marketing assets passed verification.
```

- [ ] **Step 5: Commit the registration**

```powershell
git add content/asset-copy.json scripts/verify-marketing-assets.mjs README.md
git commit -m "chore: register third note assets"
```

### Task 4: Assemble the combined publishing package

**Files:**
- Create: `publish/note-03/publish.txt`
- Create: `publish/note-03/README.md`

- [ ] **Step 1: Write the combined publication text**

`publish/note-03/publish.txt` must contain exactly:

```text
5道题，看看你适不适合现在辞职

#职场 #辞职 #职场测试 #离职 #工作内耗 #职业规划 #辞职准备 #工作焦虑 #打工人 #自我探索
```

- [ ] **Step 2: Write the image and product checklist**

`publish/note-03/README.md` must specify this upload order:

```text
1. ../../public/assets/note-03-readiness-q1.png
2. ../../public/assets/note-03-readiness-q2-q3.png
3. ../../public/assets/note-03-readiness-q4-q5.png
4. ../../public/assets/note-03-readiness-submit.png
```

It must also state:

- Do not add a long body.
- Create or verify the 3.99 yuan personal-sale product from `../../content/product-listing.md`.
- Configure the paid automatic reply from `../../content/auto-reply.md`.
- Manually associate the product before publication.
- Preview all four cards on a phone.
- Final product creation, product association, login verification, and publication remain manual user actions.

- [ ] **Step 3: Validate the combined text**

Run:

```powershell
$content = Get-Content -Raw -Encoding UTF8 publish/note-03/publish.txt
$parts = $content.TrimEnd() -split "\r?\n\r?\n"
"section_count=$($parts.Count)"
"title_chars=$($parts[0].Length)"
"tag_count=$(([regex]::Matches($parts[1], '#')).Count)"
```

Expected:

```text
section_count=2
title_chars=15
tag_count=10
```

- [ ] **Step 4: Commit the publishing package**

```powershell
git add publish/note-03
git commit -m "content: add third note publishing package"
```

### Task 5: Verify the existing product handoff

**Files:**
- Verify: `content/product-listing.md`
- Verify: `content/auto-reply.md`
- Verify: `public/assets/product-cover.png`
- Verify: deployed site `https://resign-or-stay-mvp.vercel.app`
- Document manual status in: `publish/note-03/README.md`

- [ ] **Step 1: Check product copy**

Run:

```powershell
rg -n "3.99 元|12 道|7 天行动清单|数字内容|不构成心理诊断" `
  content/product-listing.md
```

Expected: every phrase is present.

- [ ] **Step 2: Check automatic-reply content**

Run:

```powershell
rg -n "https://resign-or-stay-mvp.vercel.app|手机浏览器|12 道题|7 天行动清单" `
  content/auto-reply.md
```

Expected: every handoff element is present.

- [ ] **Step 3: Verify the production endpoint**

Run:

```powershell
$response = Invoke-WebRequest `
  -UseBasicParsing `
  -Uri "https://resign-or-stay-mvp.vercel.app" `
  -Method Head
"status=$($response.StatusCode)"
```

Expected:

```text
status=200
```

- [ ] **Step 4: Verify the product cover**

Run:

```powershell
@'
import sharp from "sharp";
const meta = await sharp("public/assets/product-cover.png").metadata();
console.log(`${meta.format} ${meta.width}x${meta.height}`);
'@ | node
```

Expected: a nonempty PNG at least 1000×1300.

- [ ] **Step 5: Record the remaining manual checks**

Ensure `publish/note-03/README.md` contains unchecked manual checklist items for:

```text
[ ] Personal-sale product is created, visible, and priced at 3.99 yuan.
[ ] Paid automatic reply is enabled with the production URL.
[ ] A real or test order receives the reply.
[ ] The received link opens and completes all 12 questions.
[ ] The result page and 7-day action list display correctly.
[ ] The product is manually associated with the third note.
```

Do not mark these items complete without evidence from the user’s Xiaohongshu account.

### Task 6: Run final verification

**Files:**
- Verify all files changed in Tasks 1–5.

- [ ] **Step 1: Run asset checks**

```powershell
npm.cmd run assets
```

Expected: all 15 assets pass.

- [ ] **Step 2: Run unit tests while excluding residual worktree directories**

```powershell
npx.cmd vitest run --exclude ".worktrees/**"
```

Expected: 42 tests pass.

- [ ] **Step 3: Run the production build**

```powershell
npm.cmd run build
```

Expected: Vite build completes successfully.

- [ ] **Step 4: Run endpoint and package checks**

```powershell
$response = Invoke-WebRequest -UseBasicParsing -Uri "https://resign-or-stay-mvp.vercel.app" -Method Head
$publish = Get-Content -Raw -Encoding UTF8 publish/note-03/publish.txt
"endpoint=$($response.StatusCode)"
"tags=$(([regex]::Matches($publish, '#')).Count)"
```

Expected:

```text
endpoint=200
tags=10
```

- [ ] **Step 5: Check whitespace and working tree**

```powershell
git diff --check
git status --short
```

Expected:

- `git diff --check` prints no errors.
- Third-note files are committed.
- The existing untracked `research/` folder remains untouched unless the user separately asks to commit it.

- [ ] **Step 6: Report the handoff**

Provide clickable links to:

- Four new PNG cards.
- `publish/note-03/publish.txt`.
- `publish/note-03/README.md`.
- `content/product-listing.md`.
- `content/auto-reply.md`.

State which automated checks passed and clearly list the unchecked Xiaohongshu-side manual steps. Do not create the product, associate it, place an order, or publish automatically.
