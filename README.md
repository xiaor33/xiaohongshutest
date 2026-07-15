# 小红书低价测试产品验证项目

这是一个“小红书测试内容 + 低价数字测试产品 + 网页交付”的需求验证项目。目标不是堆积测试题，而是验证哪些主题能带来点击、作答、购买和结果认可，并沉淀可复用的方法。

## 当前网页产品

| 产品 | 状态 | 本地/线上入口 |
|---|---|---|
| 职场困境诊断 | 28 题，四维评分，七段报告 | `/` |
| 恋爱关系模式测试 | 28 题，四维评分，含安全优先结果 | `/?product=relationship-pattern` |
| 历史人物职场测试 | Validation002 MVP，10 题、六维评分、六人物匹配、主/辅助原型报告 | `/?product=history-career-test` |

当前公开部署：

- 主站：<https://resign-or-stay-mvp.vercel.app/>
- 历史职场测试：<https://resign-or-stay-mvp.vercel.app/?product=history-career-test>

所有答案均在浏览器本地计算，不要求登录，也不上传用户答案。

## 快速开始

环境要求：Node.js 22 或兼容版本。

```powershell
npm.cmd install
npm.cmd run dev
```

验证命令：

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```

## 代码结构

```text
src/main.js                         通用答题流程与产品切换
src/ui/render.js                    通用页面和结果渲染
src/domain/                         通用评分与校验
src/products/work-diagnostic.js     职场困境诊断
src/products/relationship-pattern.js 恋爱关系测试
src/products/history-career-test.js 历史职场题目与评分引擎
src/products/history-career-report.js 历史职场报告配置与生成
tests/                              单元测试和应用测试
tests/e2e/                          移动端端到端测试
```

## 历史职场测试资料

核心资料位于 `product/history-career-test/`：

- `PRODUCT_SPEC.md`：产品定位和交付规格
- `scoring-model-v0.1.md`：六维模型、人物向量和匹配规则
- `question-blueprint-v0.1.md`：28 题结构蓝图
- `questions-v0.2.md`：当前 MVP 正式题目
- `question-review-q01-q05.md`：首批题目盲审记录

Validation002 当前采用 10 题 MVP，不在首次市场验证前扩展到 28 题，也不增加人物、维度或复杂报告。

## 项目文档

- `PROJECT_BRIEF.md`：项目定位、阶段、能力和风险
- `CODEX_HANDOFF.md`：当前执行现场和接手顺序
- `research/validation002-mvp-launch.md`：最小上线与验证目标
- `research/validation002-launch-checklist.md`：上线准备清单
- `AGENTS.md`：项目学习与复盘规则

## 协作约定

1. 修改前先阅读 `AGENTS.md`、`PROJECT_BRIEF.md` 和本文件。
2. 不把单篇笔记的数据直接升级为规律，研究结论区分 Evidence、Hypothesis 和 Open Questions。
3. 产品逻辑、题库和评分变更必须带测试；提交前至少运行 `npm.cmd test` 和 `npm.cmd run build`。
4. 不提交 `.tmp/`、浏览器 Profile、登录数据、根目录临时截图、`node_modules/`、`dist/` 或 `.vercel/`。
5. 小红书最终发布、商品关联、订单和自动回复仍由人工确认。

## 部署

项目已绑定 Vercel，配置见 `vercel.json`。生产构建命令为：

```powershell
npm.cmd run build
```

除非明确执行发布任务，不要修改生产部署、商品链接或外部平台状态。
