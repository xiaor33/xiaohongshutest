# Fourth Note Change Job or Life Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Produce a four-card Xiaohongshu quiz that helps users distinguish whether they need a different role, company, work-life boundary, or a period of recovery.

**Architecture:** Follow the established note-production template: canonical copy and image prompts live in one source folder, final 3:4 PNGs live in `public/assets/`, and one `publish.txt` combines title and tags. Reuse the current 3.99 yuan product listing, automatic reply, product cover, and deployed 12-question test; only the final card contains the product handoff.

**Tech Stack:** Markdown source files, OpenAI image generation, PNG, Node.js, Sharp, Vitest, Vite, PowerShell.

---

## File map

- Create: `image-cards/change-job-or-life-test/outline.md`
- Create: `image-cards/change-job-or-life-test/prompts/01-title-q1.md`
- Create: `image-cards/change-job-or-life-test/prompts/02-q2-q3.md`
- Create: `image-cards/change-job-or-life-test/prompts/03-q4-q5.md`
- Create: `image-cards/change-job-or-life-test/prompts/04-submit-product.md`
- Create: `public/assets/note-04-change-q1.png`
- Create: `public/assets/note-04-change-q2-q3.png`
- Create: `public/assets/note-04-change-q4-q5.png`
- Create: `public/assets/note-04-change-submit.png`
- Create: `publish/note-04/publish.txt`
- Create: `publish/note-04/README.md`
- Modify: `content/asset-copy.json`
- Modify: `scripts/verify-marketing-assets.mjs`
- Modify: `README.md`

### Task 1: Create the canonical source package

**Files:**
- Create: `image-cards/change-job-or-life-test/outline.md`
- Create: `image-cards/change-job-or-life-test/prompts/01-title-q1.md`
- Create: `image-cards/change-job-or-life-test/prompts/02-q2-q3.md`
- Create: `image-cards/change-job-or-life-test/prompts/03-q4-q5.md`
- Create: `image-cards/change-job-or-life-test/prompts/04-submit-product.md`

- [ ] **Step 1: Write the exact title and result mapping**

`outline.md` must contain:

```text
5道题，看你该换工作，还是换一种活法

A 岗位或工作内容不合适
B 公司、主管或团队不合适
C 工作边界与生活方式不合适
D 当前处于透支状态，需要先恢复
```

- [ ] **Step 2: Write the exact five questions**

```text
Q1 如果明天换了主管，但工作内容不变？
A 还是不想继续做这些事
B 大概会舒服很多
C 时间依然不属于自己
D 现在只想先好好休息

Q2 换一家公司，继续做同样的工作，你会？
A 不愿意，工作内容没变
B 愿意，环境才是主要问题
C 要看能不能正常上下班
D 暂时没力气重新开始

Q3 如果工作量突然减少一半？
A 还是觉得没有成长和意义
B 少些人际内耗就愿意留下
C 能自己掌控节奏就可以
D 状态应该会恢复很多

Q4 看到别人改变生活，你最羡慕哪一种？
A 转行做更适合自己的事
B 离开糟糕的公司或团队
C 有时间生活，工作不再侵入一切
D 停下来休息一段时间

Q5 你现在最想从工作里拿回什么？
A 成长感和方向感
B 尊重和简单的人际关系
C 时间与生活自主权
D 精力和稳定的情绪
```

- [ ] **Step 3: Write the final-card copy**

```text
把 5 位答案按顺序连起来
例如：ABCDA
评论：ABCDA @问一问
想看完整判断和 7 天行动清单
可做下方 12 题完整版
```

- [ ] **Step 4: Write four image-generation prompts**

All prompts must specify:

```text
Canvas: strict 3:4 portrait.
Background: #F7F7F5.
Text: near-black Chinese system sans-serif.
Accent: muted blue-gray #73869A only.
Layout: left aligned with generous safe margins and spacious vertical rhythm.
Decoration: at most one thin neutral-gray divider.
```

Card structure:

```text
01-title-q1.md: title + “凭第一感觉选，记下字母” + Q1
02-q2-q3.md: Q2 above Q3, no heading
03-q4-q5.md: Q4 above Q5, no heading
04-submit-product.md: comment action first; final two product lines smaller
```

Cards 2–4 must explicitly require the final selected card 1 as a visual reference. The reference is for background, accent, typography character, margins, hierarchy, and spacing only—not as a text source.

Every prompt must require original-resolution, line-by-line text inspection. Any wrong, malformed, missing, or approximate character requires regenerating the full card.

Every prompt must forbid:

```text
extra copy, independent poster cover, price, sales badge, product mockup,
dark background, electric lime, battery UI, illustration, photograph,
paper texture, retro styling, colored option boxes, 3D text, logo,
watermark, QR code, accuracy promise, diagnosis, or mandatory resignation advice
```

- [ ] **Step 5: Verify source consistency**

Run:

```powershell
$text = Get-Content -Raw -Encoding UTF8 image-cards/change-job-or-life-test/outline.md
"questions=$(([regex]::Matches($text, '(?m)^Q[1-5] ')).Count)"
"options=$(([regex]::Matches($text, '(?m)^[ABCD] ')).Count)"
"example=$($text.Contains('ABCDA'))"
"mention=$($text.Contains('@问一问'))"
```

Expected:

```text
questions=5
options=24
example=True
mention=True
```

The 24 option lines comprise four mapping lines plus 20 question options.

- [ ] **Step 6: Confirm product copy isolation**

Run:

```powershell
rg -n "12 题完整版|7 天行动清单|3.99|商品" image-cards/change-job-or-life-test/prompts
```

Expected:

- The complete-test CTA occurs only in `04-submit-product.md`.
- `3.99` and direct purchase language do not appear in any image prompt.

- [ ] **Step 7: Commit the source package**

```powershell
git add image-cards/change-job-or-life-test
git commit -m "docs: add fourth note image source"
```

### Task 2: Generate and validate four cards

**Files:**
- Create: `public/assets/note-04-change-q1.png`
- Create: `public/assets/note-04-change-q2-q3.png`
- Create: `public/assets/note-04-change-q4-q5.png`
- Create: `public/assets/note-04-change-submit.png`

- [ ] **Step 1: Generate card 1**

Use the built-in image-generation tool with `prompts/01-title-q1.md`. Use `public/assets/note-03-readiness-q1.png` as a visual reference only. Save the selected output as:

```text
public/assets/note-04-change-q1.png
```

- [ ] **Step 2: Generate card 2**

Generate from `prompts/02-q2-q3.md`, supplying the final card 1 as the visual reference. Save as:

```text
public/assets/note-04-change-q2-q3.png
```

- [ ] **Step 3: Generate card 3**

Generate from `prompts/03-q4-q5.md`, supplying the final card 1 as the visual reference. Save as:

```text
public/assets/note-04-change-q4-q5.png
```

- [ ] **Step 4: Generate card 4**

Generate from `prompts/04-submit-product.md`, supplying the final card 1 as the visual reference. Save as:

```text
public/assets/note-04-change-submit.png
```

The comment action must visually precede and outweigh the two smaller product-handoff lines. Do not show a price.

- [ ] **Step 5: Inspect every card at original resolution**

Check:

- Exact title, Q1–Q5, A–D options, `ABCDA`, and `@问一问`.
- No missing or malformed Chinese characters.
- A–D retain the same meaning in all five questions.
- No text touches an edge or is clipped.
- Cards 1–3 contain no product CTA.
- Card 4 presents comment action before product handoff.

Regenerate a whole card if any check fails.

- [ ] **Step 6: Normalize dimensions without cropping**

If needed, resize with `fit: contain` and `#F7F7F5` padding to exactly 1086×1448. Never crop or stretch text.

Run:

```powershell
@'
import sharp from "sharp";
const files = [
  "note-04-change-q1.png",
  "note-04-change-q2-q3.png",
  "note-04-change-q4-q5.png",
  "note-04-change-submit.png",
];
for (const file of files) {
  const m = await sharp(`public/assets/${file}`).metadata();
  console.log(`${file}: ${m.format} ${m.width}x${m.height} ratio=${(m.width / m.height).toFixed(3)}`);
}
'@ | node
```

Expected: all four report `png 1086x1448 ratio=0.750`.

- [ ] **Step 7: Commit the cards**

```powershell
git add public/assets/note-04-change-*.png
git commit -m "feat: add fourth note topic cards"
```

### Task 3: Register the new assets

**Files:**
- Modify: `content/asset-copy.json`
- Modify: `scripts/verify-marketing-assets.mjs`
- Modify: `README.md`

- [ ] **Step 1: Append four manifest records**

```json
{
  "file": "note-04-change-q1.png",
  "kicker": "凭第一感觉选，记下字母",
  "title": "换工作还是换活法 Q1",
  "footer": "看看问题到底来自哪里"
},
{
  "file": "note-04-change-q2-q3.png",
  "kicker": "继续作答",
  "title": "换工作还是换活法 Q2-Q3",
  "footer": "按顺序记下字母"
},
{
  "file": "note-04-change-q4-q5.png",
  "kicker": "快完成了",
  "title": "换工作还是换活法 Q4-Q5",
  "footer": "按顺序记下字母"
},
{
  "file": "note-04-change-submit.png",
  "kicker": "完成作答",
  "title": "评论5位答案串",
  "footer": "下方可做12题完整版"
}
```

- [ ] **Step 2: Raise the expected asset count**

Change:

```js
const EXPECTED_ASSET_COUNT = 15;
```

to:

```js
const EXPECTED_ASSET_COUNT = 19;
```

- [ ] **Step 3: Update root documentation**

In `README.md`:

- Change “十五张美术图” to “十九张美术图”.
- Change “十五张最终 PNG” to “十九张最终 PNG”.
- List the four new asset files.
- List `image-cards/change-job-or-life-test/`.
- List `publish/note-04/`.
- Preserve the manual product-association and final-publication boundary.

- [ ] **Step 4: Verify all assets**

Run:

```powershell
npm.cmd run assets
```

Expected:

```text
Verifying 19 generated marketing assets...
✓ All generated marketing assets passed verification.
```

- [ ] **Step 5: Commit registration**

```powershell
git add content/asset-copy.json scripts/verify-marketing-assets.mjs README.md
git commit -m "chore: register fourth note assets"
```

### Task 4: Create the publishing package

**Files:**
- Create: `publish/note-04/publish.txt`
- Create: `publish/note-04/README.md`

- [ ] **Step 1: Write the combined publication text**

`publish/note-04/publish.txt` must contain exactly:

```text
5道题，看你该换工作，还是换一种活法

#职场 #换工作 #职场测试 #工作内耗 #职业规划 #工作焦虑 #打工人 #职场成长 #生活方式 #自我探索
```

- [ ] **Step 2: Write upload order and manual checklist**

The upload order is:

```text
1. ../../public/assets/note-04-change-q1.png
2. ../../public/assets/note-04-change-q2-q3.png
3. ../../public/assets/note-04-change-q4-q5.png
4. ../../public/assets/note-04-change-submit.png
```

`README.md` must also state:

- Do not add a long body.
- Reuse and verify the existing 3.99 yuan personal-sale product.
- Verify the paid automatic reply still uses the production URL.
- Manually associate the product with note 4.
- Preview all cards on a phone.
- Product changes, product association, login verification, and final publication remain manual user actions.

Include these unchecked items:

```text
- [ ] 3.99 元个人售卖商品仍然可见
- [ ] 付款后自动回复已启用并包含正式地址
- [ ] 测试订单能够收到自动回复
- [ ] 收到的链接可以完成 12 道题
- [ ] 结果页和 7 天行动清单正常显示
- [ ] 商品已手动关联到第四篇笔记
```

- [ ] **Step 3: Validate the combined text**

Run:

```powershell
$content = Get-Content -Raw -Encoding UTF8 publish/note-04/publish.txt
$parts = $content.TrimEnd() -split "\r?\n\r?\n"
"sections=$($parts.Count)"
"title_chars=$($parts[0].Length)"
"tags=$(([regex]::Matches($parts[1], '#')).Count)"
```

Expected:

```text
sections=2
title_chars=18
tags=10
```

- [ ] **Step 4: Commit the package**

```powershell
git add publish/note-04
git commit -m "content: add fourth note publishing package"
```

### Task 5: Verify product handoff and project health

**Files:**
- Verify: `content/product-listing.md`
- Verify: `content/auto-reply.md`
- Verify: `public/assets/product-cover.png`
- Verify: `publish/note-04/README.md`

- [ ] **Step 1: Verify product and reply copy**

Run:

```powershell
rg -n "3.99 元|12 道|7 天行动清单|数字内容|不构成心理诊断" content/product-listing.md
rg -n "https://resign-or-stay-mvp.vercel.app|手机浏览器|12 道题|7 天行动清单" content/auto-reply.md
```

Expected: every required phrase is present.

- [ ] **Step 2: Verify the production endpoint**

Run:

```powershell
$response = Invoke-WebRequest -UseBasicParsing -Uri "https://resign-or-stay-mvp.vercel.app" -Method Head
"status=$($response.StatusCode)"
```

Expected: `status=200`.

- [ ] **Step 3: Run asset verification**

```powershell
npm.cmd run assets
```

Expected: all 19 assets pass.

- [ ] **Step 4: Run unit tests**

```powershell
npx.cmd vitest run --exclude ".worktrees/**"
```

Expected: 42 tests pass.

- [ ] **Step 5: Run the production build**

```powershell
npm.cmd run build
```

Expected: Vite build succeeds.

- [ ] **Step 6: Check package and repository state**

```powershell
$publish = Get-Content -Raw -Encoding UTF8 publish/note-04/publish.txt
"tags=$(([regex]::Matches($publish, '#')).Count)"
git diff --check
git status --short
```

Expected:

- `tags=10`.
- No whitespace errors.
- All fourth-note files are committed.
- Existing untracked `research/` remains untouched.

- [ ] **Step 7: Report the handoff**

Link the four PNGs, `publish.txt`, and the publishing checklist. Report automated verification results and clearly separate the still-unchecked Xiaohongshu-side manual actions. Do not modify the product, place an order, associate the product, or publish automatically.
