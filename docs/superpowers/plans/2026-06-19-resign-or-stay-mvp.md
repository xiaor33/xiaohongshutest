# 「你该辞职，还是再坚持一下？」MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and publish a mobile-first, paid-delivery career self-check webpage plus the Xiaohongshu product copy and three launch notes needed to test a 3.99 RMB sales loop.

**Architecture:** Use a small Vite application with plain JavaScript modules. Keep question data, result reports, scoring, and page state separate so the test shell can later be reused. All answers remain in browser memory; the build produces static files suitable for any HTTPS static host.

**Tech Stack:** Node.js 22, Vite 7, vanilla JavaScript, Vitest, jsdom, Playwright, SVG/CSS assets, Markdown.

---

## File map

Create:

```text
package.json
package-lock.json
index.html
src/
  main.js                 # App startup and screen transitions
  styles.css              # Mobile-first visual system
  data/
    questions.js          # Twelve questions and weighted options
    results.js            # Four complete result reports
  domain/
    scoring.js            # Pure scoring and tie-breaking
    validation.js         # Question/result data validation
  ui/
    render.js             # Screen markup functions
tests/
  scoring.test.js
  validation.test.js
  app.test.js
  e2e/
    journey.spec.js
scripts/
  render-marketing-assets.mjs
content/
  product-listing.md
  auto-reply.md
  launch-notes.md
  asset-copy.json
public/
  assets/
    product-cover.svg
    note-01-cover.svg
    note-02-cover.svg
    note-03-cover.svg
README.md
vercel.json
```

Modify:

```text
.gitignore
```

## Task 1: Bootstrap the tested static application

**Files:**

- Create: `package.json`
- Create: `index.html`
- Create: `src/main.js`
- Create: `src/styles.css`
- Create: `tests/app.test.js`
- Create: `.gitignore`

- [ ] **Step 1: Create the package manifest**

Use:

```json
{
  "name": "resign-or-stay-test",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test",
    "assets": "node scripts/render-marketing-assets.mjs"
  },
  "devDependencies": {
    "@playwright/test": "^1.53.1",
    "jsdom": "^26.1.0",
    "sharp": "^0.34.2",
    "vite": "^7.0.0",
    "vitest": "^3.2.4"
  },
  "vitest": {
    "environment": "jsdom"
  }
}
```

- [ ] **Step 2: Install dependencies**

Run:

```powershell
npm.cmd install
npx.cmd playwright install chromium
```

Expected: `package-lock.json` exists and both commands exit with code 0.

- [ ] **Step 3: Write the failing startup test**

Create `tests/app.test.js`:

```js
import { beforeEach, describe, expect, it } from "vitest";
import { startApp } from "../src/main.js";

describe("application startup", () => {
  beforeEach(() => {
    document.body.innerHTML = '<main id="app"></main>';
  });

  it("renders the paid test welcome screen", () => {
    startApp(document.querySelector("#app"));

    expect(document.querySelector("h1").textContent).toContain(
      "你该辞职，还是再坚持一下？",
    );
    expect(document.body.textContent).toContain("约 2 分钟");
    expect(document.querySelector('[data-action="start"]')).not.toBeNull();
  });
});
```

- [ ] **Step 4: Run the test and verify failure**

Run:

```powershell
npm.cmd test -- tests/app.test.js
```

Expected: FAIL because `src/main.js` does not exist.

- [ ] **Step 5: Add the minimal shell**

Create `index.html`:

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta
      name="description"
      content="用 12 道职场情境题，整理你当前真正需要解决的问题。"
    />
    <title>你该辞职，还是再坚持一下？</title>
  </head>
  <body>
    <main id="app"></main>
    <script type="module" src="/src/main.js"></script>
  </body>
</html>
```

Create `src/main.js`:

```js
import "./styles.css";

export function startApp(root) {
  if (!root) throw new Error("Missing #app root");

  root.innerHTML = `
    <section class="screen welcome">
      <p class="eyebrow">职场状态自我检查</p>
      <h1>你该辞职，还是再坚持一下？</h1>
      <p class="intro">12 道职场情境题，约 2 分钟完成。</p>
      <button class="primary" data-action="start" type="button">开始测试</button>
      <p class="disclaimer">本测试仅用于自我探索，不替代职业咨询，也不替你作出离职决定。</p>
    </section>
  `;
}

if (typeof document !== "undefined") {
  const root = document.querySelector("#app");
  if (root) startApp(root);
}
```

Create `src/styles.css`:

```css
:root {
  font-family: Inter, "PingFang SC", "Microsoft YaHei", sans-serif;
  color: #231f1b;
  background: #f4efe7;
  font-synthesis: none;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;
  background:
    radial-gradient(circle at top right, rgba(220, 105, 78, 0.18), transparent 34%),
    #f4efe7;
}

button {
  font: inherit;
}

#app {
  width: min(100%, 520px);
  min-height: 100vh;
  margin: 0 auto;
  padding: 24px 20px 40px;
}

.screen {
  min-height: calc(100vh - 64px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.eyebrow {
  color: #a44735;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

h1 {
  margin: 10px 0 16px;
  font-family: Georgia, "Songti SC", serif;
  font-size: clamp(36px, 10vw, 54px);
  line-height: 1.08;
}

.intro,
.disclaimer {
  color: #625a52;
  line-height: 1.7;
}

.primary {
  width: 100%;
  margin-top: 28px;
  padding: 16px 20px;
  border: 0;
  border-radius: 999px;
  color: #fffaf3;
  background: #a44735;
  box-shadow: 0 12px 30px rgba(98, 48, 36, 0.22);
  cursor: pointer;
}

.disclaimer {
  margin-top: 20px;
  font-size: 12px;
}
```

Create `.gitignore`:

```gitignore
node_modules/
dist/
playwright-report/
test-results/
.vercel/
```

- [ ] **Step 6: Run the test**

Run:

```powershell
npm.cmd test -- tests/app.test.js
```

Expected: 1 test passes.

- [ ] **Step 7: Commit**

```powershell
git add package.json package-lock.json index.html src tests/app.test.js .gitignore
git commit -m "chore: bootstrap career test app"
```

## Task 2: Define and validate the twelve-question product

**Files:**

- Create: `src/data/questions.js`
- Create: `src/data/results.js`
- Create: `src/domain/validation.js`
- Create: `tests/validation.test.js`

- [ ] **Step 1: Write validation tests**

Create `tests/validation.test.js`:

```js
import { describe, expect, it } from "vitest";
import { questions } from "../src/data/questions.js";
import { results } from "../src/data/results.js";
import { validateQuestions, validateResults } from "../src/domain/validation.js";

describe("product data", () => {
  it("contains twelve four-option questions", () => {
    expect(validateQuestions(questions)).toEqual([]);
    expect(questions).toHaveLength(12);
  });

  it("contains the four approved result types", () => {
    expect(validateResults(results)).toEqual([]);
    expect(Object.keys(results)).toEqual(["leave", "transfer", "rest", "stay"]);
  });
});
```

- [ ] **Step 2: Run tests and verify failure**

Run:

```powershell
npm.cmd test -- tests/validation.test.js
```

Expected: FAIL because product data modules do not exist.

- [ ] **Step 3: Implement validation**

Create `src/domain/validation.js`:

```js
const RESULT_KEYS = ["leave", "transfer", "rest", "stay"];

export function validateQuestions(questions) {
  const errors = [];
  if (!Array.isArray(questions) || questions.length !== 12) {
    errors.push("Questions must contain exactly 12 items");
    return errors;
  }

  questions.forEach((question, index) => {
    if (!question.id || !question.prompt) {
      errors.push(`Question ${index + 1} requires id and prompt`);
    }
    if (!Array.isArray(question.options) || question.options.length !== 4) {
      errors.push(`Question ${index + 1} requires four options`);
      return;
    }
    question.options.forEach((option, optionIndex) => {
      if (!option.label || !option.weights) {
        errors.push(`Question ${index + 1}, option ${optionIndex + 1} is incomplete`);
      }
      RESULT_KEYS.forEach((key) => {
        if (!Number.isFinite(option.weights?.[key])) {
          errors.push(`Question ${index + 1}, option ${optionIndex + 1} lacks ${key}`);
        }
      });
    });
  });
  return errors;
}

export function validateResults(results) {
  return RESULT_KEYS.flatMap((key) => {
    const result = results[key];
    if (!result) return [`Missing result ${key}`];
    const required = ["title", "summary", "signals", "warning", "actions"];
    return required
      .filter((field) => !result[field] || result[field].length === 0)
      .map((field) => `${key} lacks ${field}`);
  });
}
```

- [ ] **Step 4: Add the complete question data**

Create `src/data/questions.js`. Use the exact four keys for every option:

```js
const w = (leave, transfer, rest, stay) => ({ leave, transfer, rest, stay });

export const questions = [
  {
    id: "monday",
    prompt: "想到下周一要上班时，你最接近哪种状态？",
    options: [
      { label: "强烈抗拒，已经持续很久", weights: w(3, 1, 2, 0) },
      { label: "主要抗拒某位主管、同事或具体职责", weights: w(1, 3, 1, 0) },
      { label: "最近特别累，休息好时没这么难受", weights: w(0, 1, 3, 1) },
      { label: "有压力，但仍知道自己为什么在做", weights: w(0, 0, 1, 3) },
    ],
  },
  {
    id: "duration",
    prompt: "这种想离开的念头持续多久了？",
    options: [
      { label: "半年以上，而且越来越明确", weights: w(3, 1, 0, 0) },
      { label: "几个月，通常在特定协作中出现", weights: w(1, 3, 0, 0) },
      { label: "最近几周，刚好碰上高压阶段", weights: w(0, 0, 3, 1) },
      { label: "偶尔闪过，并不影响整体投入", weights: w(0, 0, 1, 3) },
    ],
  },
  {
    id: "health",
    prompt: "工作对你的身体和情绪造成了什么影响？",
    options: [
      { label: "长期失眠、焦虑或明显影响生活", weights: w(3, 0, 2, 0) },
      { label: "只要离开某个团队或任务就缓解", weights: w(1, 3, 1, 0) },
      { label: "整体像电量耗尽，需要先恢复", weights: w(0, 0, 3, 1) },
      { label: "有波动，但仍在可承受范围", weights: w(0, 0, 1, 3) },
    ],
  },
  {
    id: "repair",
    prompt: "如果可以调整一件事，情况最可能改善吗？",
    options: [
      { label: "很难，问题来自公司方向或价值观", weights: w(3, 0, 0, 0) },
      { label: "能，换主管、团队、岗位或职责就好", weights: w(0, 3, 0, 1) },
      { label: "暂时说不清，我现在太疲惫", weights: w(0, 0, 3, 0) },
      { label: "能，通过沟通和边界调整可以解决", weights: w(0, 1, 0, 3) },
    ],
  },
  {
    id: "conversation",
    prompt: "你是否认真尝试过沟通或调整？",
    options: [
      { label: "试过多次，核心问题仍没有变化", weights: w(3, 1, 0, 0) },
      { label: "还没有，但知道应该找谁谈什么", weights: w(0, 3, 0, 1) },
      { label: "没有精力处理，只想先停下来", weights: w(0, 0, 3, 0) },
      { label: "试过后已有改善", weights: w(0, 0, 0, 3) },
    ],
  },
  {
    id: "growth",
    prompt: "这份工作还在给你带来什么积累？",
    options: [
      { label: "几乎没有，甚至正在消耗已有优势", weights: w(3, 1, 0, 0) },
      { label: "公司有资源，但当前岗位用不上", weights: w(0, 3, 0, 1) },
      { label: "有积累，只是我现在吸收不动", weights: w(0, 0, 3, 1) },
      { label: "能力、作品或人脉仍在清晰增长", weights: w(0, 0, 0, 3) },
    ],
  },
  {
    id: "values",
    prompt: "工作内容与你重视的东西有多匹配？",
    options: [
      { label: "长期违背我的底线或核心价值", weights: w(3, 0, 0, 0) },
      { label: "方向没错，但当前职责很不适合", weights: w(0, 3, 0, 1) },
      { label: "以前匹配，现在累到感受不到", weights: w(0, 0, 3, 1) },
      { label: "总体匹配，问题主要是阶段性的", weights: w(0, 0, 0, 3) },
    ],
  },
  {
    id: "future",
    prompt: "想到继续做一年，你最担心什么？",
    options: [
      { label: "浪费时间，并错过真正想走的方向", weights: w(3, 0, 0, 0) },
      { label: "继续被困在不适合的岗位或关系里", weights: w(1, 3, 0, 0) },
      { label: "身体和情绪先撑不住", weights: w(1, 0, 3, 0) },
      { label: "担心有，但一年后会获得重要积累", weights: w(0, 0, 0, 3) },
    ],
  },
  {
    id: "offer",
    prompt: "如果今天收到一份薪资相近的新机会，你会怎样？",
    options: [
      { label: "只要基本可靠，我会认真准备离开", weights: w(3, 1, 0, 0) },
      { label: "要看岗位和团队，换对位置最重要", weights: w(1, 3, 0, 0) },
      { label: "没力气判断，只想先休息", weights: w(0, 0, 3, 0) },
      { label: "会比较，但现在的工作仍有吸引力", weights: w(0, 0, 0, 3) },
    ],
  },
  {
    id: "buffer",
    prompt: "如果决定离开，你的现实准备如何？",
    options: [
      { label: "已有储备、方向或正在面试", weights: w(3, 0, 0, 1) },
      { label: "能内部转岗，或有可尝试的团队", weights: w(0, 3, 0, 1) },
      { label: "没有准备，当前状态也不适合硬扛", weights: w(0, 0, 3, 0) },
      { label: "暂时没有离开的必要", weights: w(0, 0, 0, 3) },
    ],
  },
  {
    id: "weekend",
    prompt: "周末或假期结束后，你通常恢复得怎么样？",
    options: [
      { label: "恢复后仍然明确不想回去", weights: w(3, 1, 0, 0) },
      { label: "想到某个人或某项工作才难受", weights: w(1, 3, 0, 0) },
      { label: "休息时间根本不够恢复", weights: w(0, 0, 3, 0) },
      { label: "基本能恢复，也能重新进入状态", weights: w(0, 0, 1, 3) },
    ],
  },
  {
    id: "next_step",
    prompt: "此刻哪一步最让你感到踏实？",
    options: [
      { label: "开始整理简历和离职条件", weights: w(3, 0, 0, 0) },
      { label: "先谈一次转岗、职责或团队调整", weights: w(0, 3, 0, 0) },
      { label: "先请假、减负或恢复睡眠", weights: w(0, 0, 3, 0) },
      { label: "设定观察期，把当前机会做扎实", weights: w(0, 0, 0, 3) },
    ],
  },
];
```

- [ ] **Step 5: Add complete result reports**

Create `src/data/results.js`:

```js
export const results = {
  leave: {
    title: "开始准备离职，比继续硬扛更重要",
    summary: "你的答案显示，问题更像长期结构性错配，而不只是短期情绪。",
    signals: ["核心问题持续较久", "调整空间有限", "继续投入的积累感偏弱"],
    warning: "这不等于立刻裸辞。先把现金缓冲、下一步方向和离职节奏准备好。",
    actions: [
      "写下继续留下与离开的各三项真实成本",
      "更新一版只突出成果的简历",
      "确认可承受的空窗期和最低收入线",
      "联系两位可信同行了解外部机会",
      "投递三个与你方向匹配的岗位",
      "整理需要带走的作品与经验",
      "在准备充分后再确定离职时间",
    ],
  },
  transfer: {
    title: "先换岗位或团队，不必急着换掉整个职业",
    summary: "你的不适更集中在具体职责、协作关系或管理环境，仍可能通过内部变化修复。",
    signals: ["行业或公司并非完全不合适", "问题集中且可描述", "换位置可能比直接离职成本更低"],
    warning: "不要只期待环境自己改变。给调整设置明确条件和期限。",
    actions: [
      "列出最消耗你的三项具体情境",
      "写下理想职责与不可接受事项",
      "了解内部岗位或其他团队机会",
      "准备一次聚焦事实的主管沟通",
      "提出一个可在两周内验证的调整方案",
      "同步观察外部岗位作为备选",
      "设定四周后的去留复盘日期",
    ],
  },
  rest: {
    title: "先恢复判断力，再决定去留",
    summary: "你现在最突出的信号是能量透支。疲惫状态下，任何选择都容易显得非黑即白。",
    signals: ["近期压力明显", "休息后判断可能变化", "当前缺少处理重大变动的余量"],
    warning: "如果持续失眠、焦虑或身体不适，请优先寻求专业支持，而不是依赖本测试。",
    actions: [
      "暂停在极度疲惫时作重大决定",
      "争取一个完整休息日或可行的请假",
      "减少一项非必要工作承诺",
      "连续三天记录睡眠和情绪变化",
      "与可信的人讲清楚当前负荷",
      "恢复后重新区分工作问题与疲惫问题",
      "一周后再完成一次去留评估",
    ],
  },
  stay: {
    title: "当前值得继续，但要带着条件坚持",
    summary: "这份工作仍在提供与你方向一致的积累，主要问题更像阶段性挑战。",
    signals: ["核心方向仍匹配", "问题存在修复空间", "继续投入仍有明确回报"],
    warning: "坚持不是无限期忍耐。为改善设定指标和复盘日期。",
    actions: [
      "写下未来三个月最值得获得的成果",
      "确定当前最影响体验的一个问题",
      "提出一个具体的资源或协作请求",
      "减少一项低价值消耗",
      "记录本周新增的能力或作品",
      "与主管对齐一次成长预期",
      "设定四周后的继续或离开判断点",
    ],
  },
};
```

- [ ] **Step 6: Run validation tests**

Run:

```powershell
npm.cmd test -- tests/validation.test.js
```

Expected: 2 tests pass.

- [ ] **Step 7: Commit**

```powershell
git add src/data src/domain/validation.js tests/validation.test.js
git commit -m "feat: define career test content"
```

## Task 3: Implement conservative scoring

**Files:**

- Create: `src/domain/scoring.js`
- Create: `tests/scoring.test.js`

- [ ] **Step 1: Write scoring tests**

Create `tests/scoring.test.js`:

```js
import { describe, expect, it } from "vitest";
import { calculateResult } from "../src/domain/scoring.js";

describe("calculateResult", () => {
  it("sums all option weights", () => {
    const answers = [
      { weights: { leave: 3, transfer: 0, rest: 0, stay: 0 } },
      { weights: { leave: 2, transfer: 1, rest: 0, stay: 0 } },
    ];
    expect(calculateResult(answers).key).toBe("leave");
  });

  it("uses the conservative tie order rest, transfer, stay, leave", () => {
    const answers = [
      { weights: { leave: 3, transfer: 3, rest: 3, stay: 3 } },
    ];
    expect(calculateResult(answers).key).toBe("rest");
  });

  it("rejects an incomplete answer set when expected count is supplied", () => {
    expect(() => calculateResult([], 12)).toThrow("Complete all 12 questions");
  });
});
```

- [ ] **Step 2: Run tests and verify failure**

Run:

```powershell
npm.cmd test -- tests/scoring.test.js
```

Expected: FAIL because `calculateResult` does not exist.

- [ ] **Step 3: Implement scoring**

Create `src/domain/scoring.js`:

```js
const KEYS = ["leave", "transfer", "rest", "stay"];
const CONSERVATIVE_TIE_ORDER = ["rest", "transfer", "stay", "leave"];

export function calculateResult(answers, expectedCount = answers.length) {
  if (answers.length !== expectedCount) {
    throw new Error(`Complete all ${expectedCount} questions`);
  }

  const scores = Object.fromEntries(KEYS.map((key) => [key, 0]));
  answers.forEach(({ weights }) => {
    KEYS.forEach((key) => {
      scores[key] += weights[key];
    });
  });

  const highest = Math.max(...Object.values(scores));
  const key = CONSERVATIVE_TIE_ORDER.find((candidate) => scores[candidate] === highest);
  return { key, scores };
}
```

- [ ] **Step 4: Run scoring tests**

Run:

```powershell
npm.cmd test -- tests/scoring.test.js
```

Expected: 3 tests pass.

- [ ] **Step 5: Commit**

```powershell
git add src/domain/scoring.js tests/scoring.test.js
git commit -m "feat: add conservative result scoring"
```

## Task 4: Build the complete mobile testing journey

**Files:**

- Create: `src/ui/render.js`
- Modify: `src/main.js`
- Modify: `src/styles.css`
- Modify: `tests/app.test.js`

- [ ] **Step 1: Add failing interaction tests**

Append to `tests/app.test.js`:

```js
it("moves through questions, supports back, and shows a report", () => {
  startApp(document.querySelector("#app"));
  document.querySelector('[data-action="start"]').click();

  expect(document.body.textContent).toContain("1 / 12");
  document.querySelector('[data-option-index="0"]').click();
  expect(document.body.textContent).toContain("2 / 12");

  document.querySelector('[data-action="back"]').click();
  expect(document.body.textContent).toContain("1 / 12");
  expect(document.querySelector('[aria-checked="true"]')).not.toBeNull();

  for (let index = 0; index < 12; index += 1) {
    document.querySelector('[data-option-index="0"]').click();
  }

  expect(document.body.textContent).toContain("开始准备离职");
  expect(document.body.textContent).toContain("7 天行动清单");
  expect(document.querySelector('[data-action="restart"]')).not.toBeNull();
});
```

- [ ] **Step 2: Run the test and verify failure**

Run:

```powershell
npm.cmd test -- tests/app.test.js
```

Expected: FAIL because the start button has no interaction.

- [ ] **Step 3: Add rendering functions**

Create `src/ui/render.js`:

```js
export function renderWelcome() {
  return `
    <section class="screen welcome">
      <p class="eyebrow">职场状态自我检查</p>
      <h1>你该辞职，还是再坚持一下？</h1>
      <p class="intro">12 道职场情境题，约 2 分钟完成。答案只在当前浏览器中计算。</p>
      <button class="primary" data-action="start" type="button">开始测试</button>
      <p class="disclaimer">本测试仅用于自我探索，不替代职业咨询，也不替你作出离职决定。</p>
    </section>
  `;
}

export function renderQuestion(question, index, total, selectedIndex) {
  const options = question.options
    .map(
      (option, optionIndex) => `
        <button
          class="option ${selectedIndex === optionIndex ? "selected" : ""}"
          data-option-index="${optionIndex}"
          role="radio"
          aria-checked="${selectedIndex === optionIndex}"
          type="button"
        >
          <span>${String.fromCharCode(65 + optionIndex)}</span>
          ${option.label}
        </button>
      `,
    )
    .join("");

  return `
    <section class="screen question-screen">
      <header class="progress-row">
        <button class="text-button" data-action="back" type="button" ${index === 0 ? "disabled" : ""}>返回</button>
        <strong>${index + 1} / ${total}</strong>
      </header>
      <div class="progress"><span style="width:${((index + 1) / total) * 100}%"></span></div>
      <p class="eyebrow">按真实感受选择</p>
      <h2>${question.prompt}</h2>
      <div class="options" role="radiogroup">${options}</div>
    </section>
  `;
}

export function renderResult(result) {
  return `
    <section class="screen result-screen">
      <p class="eyebrow">你的当前建议</p>
      <h1>${result.title}</h1>
      <p class="result-summary">${result.summary}</p>
      <article class="report-card">
        <h2>为什么会得到这个结果</h2>
        <ul>${result.signals.map((item) => `<li>${item}</li>`).join("")}</ul>
      </article>
      <article class="warning"><strong>请留意</strong><p>${result.warning}</p></article>
      <article class="report-card">
        <h2>未来 7 天行动清单</h2>
        <ol>${result.actions.map((item) => `<li>${item}</li>`).join("")}</ol>
      </article>
      <button class="secondary" data-action="restart" type="button">重新测试</button>
      <p class="disclaimer">测试结果仅供自我探索。若工作已明显影响身心健康，请优先寻求可信的人或专业支持。</p>
    </section>
  `;
}
```

- [ ] **Step 4: Wire state and interactions**

Replace `src/main.js` with:

```js
import "./styles.css";
import { questions } from "./data/questions.js";
import { results } from "./data/results.js";
import { calculateResult } from "./domain/scoring.js";
import { renderQuestion, renderResult, renderWelcome } from "./ui/render.js";

export function startApp(root) {
  if (!root) throw new Error("Missing #app root");

  const state = {
    screen: "welcome",
    current: 0,
    answers: Array(questions.length).fill(null),
  };

  const render = () => {
    if (state.screen === "welcome") {
      root.innerHTML = renderWelcome();
    } else if (state.screen === "question") {
      root.innerHTML = renderQuestion(
        questions[state.current],
        state.current,
        questions.length,
        state.answers[state.current]?.optionIndex,
      );
    } else {
      const outcome = calculateResult(state.answers, questions.length);
      root.innerHTML = renderResult(results[outcome.key]);
    }
  };

  root.addEventListener("click", (event) => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    const option = event.target.closest("[data-option-index]");

    if (action === "start") {
      state.screen = "question";
      render();
      return;
    }
    if (action === "back" && state.current > 0) {
      state.current -= 1;
      render();
      return;
    }
    if (action === "restart") {
      state.screen = "welcome";
      state.current = 0;
      state.answers.fill(null);
      render();
      return;
    }
    if (option) {
      const optionIndex = Number(option.dataset.optionIndex);
      state.answers[state.current] = {
        optionIndex,
        weights: questions[state.current].options[optionIndex].weights,
      };
      if (state.current === questions.length - 1) {
        state.screen = "result";
      } else {
        state.current += 1;
      }
      render();
    }
  });

  render();
}

if (typeof document !== "undefined") {
  const root = document.querySelector("#app");
  if (root) startApp(root);
}
```

- [ ] **Step 5: Complete the mobile visual system**

Extend `src/styles.css` with:

```css
h2 {
  margin: 18px 0 24px;
  font-family: Georgia, "Songti SC", serif;
  font-size: 28px;
  line-height: 1.35;
}

.progress-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}

.progress {
  height: 6px;
  margin-bottom: 36px;
  overflow: hidden;
  border-radius: 999px;
  background: #ded5c9;
}

.progress span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: #a44735;
}

.text-button {
  padding: 8px 0;
  border: 0;
  color: #625a52;
  background: transparent;
}

.text-button:disabled {
  opacity: 0;
}

.options {
  display: grid;
  gap: 12px;
}

.option {
  display: flex;
  gap: 14px;
  align-items: center;
  width: 100%;
  padding: 16px;
  border: 1px solid #d8cec1;
  border-radius: 18px;
  color: #231f1b;
  text-align: left;
  background: rgba(255, 252, 247, 0.82);
}

.option span {
  display: grid;
  flex: 0 0 30px;
  height: 30px;
  place-items: center;
  border-radius: 50%;
  color: #a44735;
  background: #f1ded7;
  font-weight: 700;
}

.option.selected {
  border-color: #a44735;
  box-shadow: 0 0 0 3px rgba(164, 71, 53, 0.1);
}

.result-screen {
  justify-content: flex-start;
}

.result-summary {
  color: #625a52;
  font-size: 18px;
  line-height: 1.7;
}

.report-card,
.warning {
  margin-top: 18px;
  padding: 20px;
  border-radius: 22px;
  background: rgba(255, 252, 247, 0.9);
  box-shadow: 0 12px 32px rgba(69, 55, 43, 0.08);
}

.report-card h2 {
  margin-top: 0;
  font-size: 21px;
}

.report-card li,
.warning p {
  margin: 10px 0;
  line-height: 1.65;
}

.warning {
  color: #713828;
  background: #f4ded5;
}

.secondary {
  width: 100%;
  margin-top: 24px;
  padding: 15px 20px;
  border: 1px solid #a44735;
  border-radius: 999px;
  color: #a44735;
  background: transparent;
}

@media (min-width: 700px) {
  #app {
    padding-top: 48px;
  }
}
```

- [ ] **Step 6: Run unit tests and production build**

Run:

```powershell
npm.cmd test
npm.cmd run build
```

Expected: all tests pass; Vite creates `dist/`.

- [ ] **Step 7: Commit**

```powershell
git add src tests/app.test.js
git commit -m "feat: build complete mobile test journey"
```

## Task 5: Add browser-level journey verification

**Files:**

- Create: `playwright.config.js`
- Create: `tests/e2e/journey.spec.js`

- [ ] **Step 1: Add Playwright configuration**

Create `playwright.config.js`:

```js
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL: "http://127.0.0.1:4173",
    ...devices["iPhone 13"],
  },
  webServer: {
    command: "npm.cmd run build && npm.cmd run preview -- --host 127.0.0.1",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: true,
  },
});
```

- [ ] **Step 2: Write the end-to-end test**

Create `tests/e2e/journey.spec.js`:

```js
import { expect, test } from "@playwright/test";

test("customer completes the paid test on a phone viewport", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("你该辞职");
  await page.getByRole("button", { name: "开始测试" }).click();

  for (let index = 0; index < 12; index += 1) {
    await page.locator('[data-option-index="0"]').click();
  }

  await expect(page.getByRole("heading", { level: 1 })).toContainText("准备离职");
  await expect(page.getByText("未来 7 天行动清单")).toBeVisible();
  await expect(page.getByRole("button", { name: "重新测试" })).toBeVisible();
});
```

- [ ] **Step 3: Run browser verification**

Run:

```powershell
npm.cmd run test:e2e
```

Expected: 1 Playwright test passes on the iPhone 13 viewport.

- [ ] **Step 4: Commit**

```powershell
git add playwright.config.js tests/e2e
git commit -m "test: verify mobile customer journey"
```

## Task 6: Produce the Xiaohongshu sales and launch package

**Files:**

- Create: `content/product-listing.md`
- Create: `content/auto-reply.md`
- Create: `content/launch-notes.md`
- Create: `content/asset-copy.json`
- Create: `scripts/render-marketing-assets.mjs`
- Create: `public/assets/*.svg`

- [ ] **Step 1: Write the product listing**

Create `content/product-listing.md` with:

```markdown
# 商品标题

你该辞职还是再坚持一下｜12题职场状态测试

# 售价

3.99 元

# 一句话卖点

用 2 分钟分清：你需要的是准备离职、换岗位团队、先休息，还是带着条件继续。

# 商品详情

最近总在想辞职，却又怕自己只是累了？

这份测试用 12 道具体职场情境题，帮你从持续消耗、环境可修复性、成长价值和现实准备四个方面，整理当前状态。

完成后会获得：

- 一项当前优先建议
- 造成纠结的主要信号
- 需要避免的风险
- 一份未来 7 天行动清单

全程约 2 分钟，付款后自动发送测试链接，手机浏览器直接打开。

说明：本产品为数字内容和自我探索工具，不是心理诊断或职业咨询，不替你作出离职决定。
```

- [ ] **Step 2: Write automatic delivery copy**

Create `content/auto-reply.md`:

```markdown
感谢购买《你该辞职，还是再坚持一下？》

测试链接：
{{TEST_URL}}

使用方式：
1. 用手机浏览器打开链接；
2. 根据最近一个月的真实状态完成 12 道题；
3. 完成后立即查看完整结果和 7 天行动清单。

如果链接无法打开，请通过订单消息联系我，我会补发可用链接。

提示：测试仅用于自我探索，不替代职业咨询或心理支持。
```

- [ ] **Step 3: Write three differentiated launch notes**

Create `content/launch-notes.md` containing exactly three sections:

```markdown
# 笔记一：情绪钩子

## 标题
每天都想辞职的人，先别急着交申请

## 正文
想辞职，不一定真的该辞职。

有时候是公司和价值观根本不合；
有时候只是岗位、主管或团队不合；
还有时候，是人已经累到看什么都像死路。

我把这种纠结整理成了 12 道具体情境题。
不会直接命令你辞或不辞，而是帮你分清，现在最该优先处理的是什么。

测试大约 2 分钟，结果里还有一份 7 天行动清单。

#职场 #辞职 #工作内耗 #职业规划 #打工人

# 笔记二：结果预览

## 标题
想辞职的人，大致逃不过这 4 种状态

## 正文
我原本以为，纠结辞职只有两个答案：走，或者留。

整理完才发现，更接近真实情况的是四种：

1. 核心问题长期无法修复，应该开始准备离开；
2. 行业没错，只是岗位或团队错配；
3. 人已经耗尽，需要先恢复判断力；
4. 方向仍然匹配，值得带着条件继续。

同样一句“我不想上班了”，背后的解法完全不同。

所以我做了一份 12 题的小测试，帮你找到当前最接近的一类，并给出未来 7 天能做的具体动作。

#职场测试 #离职 #工作焦虑 #职场成长 #上班

# 笔记三：行动价值

## 标题
别在最累的时候，替未来的自己决定辞职

## 正文
真正危险的不是辞职，而是在判断力最低的时候作出不可逆的决定。

如果你最近反复想走，可以先回答四件事：

- 这种痛苦持续多久了？
- 换主管、团队或职责会不会改善？
- 这份工作还在积累什么？
- 真离开的话，你准备好了吗？

我把这四件事拆成了 12 道题。
结果不灌鸡汤，会告诉你当前优先建议、风险提醒，以及接下来 7 天怎么验证自己的判断。

#裸辞 #职场困惑 #工作压力 #自我成长 #辞职准备
```

- [ ] **Step 4: Define asset copy**

Create `content/asset-copy.json`:

```json
[
  {
    "file": "product-cover.svg",
    "kicker": "2分钟职场状态测试",
    "title": "你该辞职，还是再坚持一下？",
    "footer": "12道情境题 · 4种建议 · 7天行动清单"
  },
  {
    "file": "note-01-cover.svg",
    "kicker": "先别急着交申请",
    "title": "每天都想辞职的人",
    "footer": "先分清：该走，还是只是太累"
  },
  {
    "file": "note-02-cover.svg",
    "kicker": "不是只有走或留",
    "title": "想辞职的人，大致有4种状态",
    "footer": "你的问题，可能根本不在公司"
  },
  {
    "file": "note-03-cover.svg",
    "kicker": "给纠结中的你",
    "title": "别在最累的时候决定辞职",
    "footer": "先恢复判断力，再决定去留"
  }
]
```

- [ ] **Step 5: Render original SVG marketing assets**

Create `scripts/render-marketing-assets.mjs`:

```js
import fs from "node:fs/promises";
import path from "node:path";

const items = JSON.parse(await fs.readFile("content/asset-copy.json", "utf8"));
const output = path.resolve("public/assets");
await fs.mkdir(output, { recursive: true });

const escapeXml = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

for (const item of items) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1242" height="1660" viewBox="0 0 1242 1660">
    <defs>
      <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f8f1e7"/>
        <stop offset="1" stop-color="#ead9ca"/>
      </linearGradient>
    </defs>
    <rect width="1242" height="1660" fill="url(#paper)"/>
    <circle cx="1070" cy="170" r="260" fill="#c7664f" opacity=".18"/>
    <circle cx="160" cy="1510" r="300" fill="#d5a252" opacity=".14"/>
    <rect x="90" y="100" width="1062" height="1460" rx="52" fill="#fffaf3" opacity=".78"/>
    <text x="150" y="270" fill="#a44735" font-size="42" font-weight="700" font-family="Microsoft YaHei">${escapeXml(item.kicker)}</text>
    <text x="150" y="480" fill="#231f1b" font-size="92" font-weight="700" font-family="Microsoft YaHei">
      ${item.title.split(/[，？]/).map((line, index) => `<tspan x="150" dy="${index === 0 ? 0 : 130}">${escapeXml(line)}</tspan>`).join("")}
    </text>
    <line x1="150" y1="1110" x2="1090" y2="1110" stroke="#cfbcae" stroke-width="3"/>
    <text x="150" y="1235" fill="#625a52" font-size="42" font-family="Microsoft YaHei">${escapeXml(item.footer)}</text>
    <text x="150" y="1450" fill="#a44735" font-size="34" font-weight="700" font-family="Microsoft YaHei">向内看一眼，再决定下一步</text>
  </svg>`;
  await fs.writeFile(path.join(output, item.file), svg);
}
```

- [ ] **Step 6: Generate assets and inspect file set**

Run:

```powershell
npm.cmd run assets
Get-ChildItem public\assets
```

Expected: four non-empty SVG files.

- [ ] **Step 7: Commit**

```powershell
git add content scripts public/assets
git commit -m "feat: add Xiaohongshu launch package"
```

## Task 7: Add deployment configuration and operator instructions

**Files:**

- Create: `vercel.json`
- Create: `README.md`

- [ ] **Step 1: Add static deployment configuration**

Create `vercel.json`:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist"
}
```

- [ ] **Step 2: Write exact operator instructions**

Create `README.md`:

```markdown
# 你该辞职，还是再坚持一下？

## Local verification

```powershell
npm.cmd install
npm.cmd test
npm.cmd run test:e2e
npm.cmd run build
```

## Local preview

```powershell
npm.cmd run dev
```

## Deploy

The site is a Vite static build. Preferred first deployment is Vercel:

```powershell
npx.cmd vercel
npx.cmd vercel --prod
```

If Vercel authentication is unavailable, upload the contents of `dist/` to another HTTPS static host without changing the application.

After deployment:

1. Open the production URL on a phone.
2. Complete all 12 questions.
3. Replace `{{TEST_URL}}` in `content/auto-reply.md`.
4. Create the 3.99 RMB Xiaohongshu product using `content/product-listing.md`.
5. Place the final link in the product's automatic reply.
6. Run one real or test order before publishing launch notes.

## Product boundaries

- No answers or personal information are uploaded.
- The result is self-exploration content, not professional career or mental-health advice.
- Xiaohongshu product attachment and final publication remain manual.
```

- [ ] **Step 3: Run complete verification**

Run:

```powershell
npm.cmd test
npm.cmd run test:e2e
npm.cmd run build
git status --short
```

Expected:

- Vitest: all tests pass.
- Playwright: journey test passes.
- Vite: build succeeds.
- Git status shows only the two new documentation/config files.

- [ ] **Step 4: Commit**

```powershell
git add README.md vercel.json
git commit -m "docs: add deployment and launch runbook"
```

## Task 8: Deploy and verify the real paid-delivery link

**Files:**

- Modify: `content/auto-reply.md`

- [ ] **Step 1: Deploy a preview**

Run:

```powershell
npx.cmd vercel
```

Expected: Vercel returns an HTTPS preview URL. If authentication is required, complete the one-time browser login and rerun the same command.

- [ ] **Step 2: Inspect the preview on desktop and mobile**

Verify:

- Welcome screen has no horizontal scrolling.
- All four options fit and are readable at 390 × 844.
- Back navigation preserves the selected option.
- All 12 questions complete successfully.
- The result report and disclaimer are visible.
- Restart returns to a fresh welcome screen.

- [ ] **Step 3: Deploy production**

Run:

```powershell
npx.cmd vercel --prod
```

Expected: Vercel returns the stable HTTPS production URL.

- [ ] **Step 4: Insert the production URL**

Replace:

```text
{{TEST_URL}}
```

in `content/auto-reply.md` with the exact production URL.

- [ ] **Step 5: Re-run production smoke test**

Open the production link in a phone browser and complete one full journey. Expected: no console errors, no broken layout, and the expected result appears.

- [ ] **Step 6: Commit the final delivery link**

```powershell
git add content/auto-reply.md
git commit -m "chore: add production test link"
```

## Task 9: Final closed-loop acceptance

**Files:** No code changes expected.

- [ ] **Step 1: User creates the 3.99 RMB product**

Use `content/product-listing.md` and `public/assets/product-cover.svg`.

- [ ] **Step 2: User configures automatic delivery**

Copy the finalized `content/auto-reply.md` into the Xiaohongshu automatic reply.

- [ ] **Step 3: Run one test or real order**

Verify the exact chain:

```text
付款 → 收到自动回复 → 打开生产链接 → 完成 12 题 → 查看结果和 7 天清单
```

- [ ] **Step 4: Publish the first launch note manually**

Use the first section of `content/launch-notes.md` and `public/assets/note-01-cover.svg`. Final product attachment and publish confirmation remain with the user.

- [ ] **Step 5: Record baseline metrics**

Create a simple note containing:

```text
发布日期：
笔记曝光：
点赞：
收藏：
评论：
商品访问：
订单：
退款：
用户反馈：
```

Observe for at least 24 hours before changing the theme, price, or all three notes at once.
