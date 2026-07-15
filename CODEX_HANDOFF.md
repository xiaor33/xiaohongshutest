# CODEX HANDOFF

更新时间：2026-07-15

## 当前项目

这是“小红书测试号 + 低价数字测试产品 + 网页交付”的需求验证项目。当前唯一核心链路仍是：

> 5 题免费内容 → 用户参与/评论 → 低价完整版测试 → 网页报告 → 数据与反馈

当前重点不是增加产品数量，而是验证主题是否能带来点击、购买和结果认可。

## 接手顺序

1. 阅读 `AGENTS.md`。
2. 阅读 `PROJECT_BRIEF.md`。
3. 阅读 `README.md`。
4. 运行 `git status --short`，不要覆盖或顺手提交无关文件。
5. 根据任务读取对应产品文件和研究资料。

## 当前产品状态

### 职场困境诊断

- 28 题、四维评分、七段报告。
- 默认入口 `/`。
- 已有商品和小红书发布素材。

### 恋爱关系模式测试

- 28 题、四维评分，包含安全优先结果。
- 入口 `/?product=relationship-pattern`。
- 当前仍处于主题验证阶段。

### 历史人物职场测试（Validation002）

- 10 题 MVP。
- 六维：全局规划、决策推动、攻坚突破、成长反思、创造表达、协作影响。
- 六人物：诸葛亮、曹操、韩信、王阳明、李白、刘邦。
- 已实现主原型、辅助原型、六维分数和 MVP 报告。
- 已修复手机浏览器选项 hover 状态残留。
- 入口 `/?product=history-career-test`。
- 生产地址：<https://resign-or-stay-mvp.vercel.app/?product=history-career-test>

在获得真实数据前，不扩展到 28 题，不增加人物、维度或复杂报告。

## 主要文件

- `src/products/history-career-test.js`：10 题配置和评分匹配。
- `src/products/history-career-report.js`：六人物报告数据和报告生成。
- `product/history-career-test/`：产品、模型、题库蓝图和题目审查。
- `research/validation002-mvp-launch.md`：最小发布与验证目标。
- `research/validation002-launch-checklist.md`：上线阻塞项。

## 验证命令

```powershell
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
```

## 执行边界

- 不把单篇数据当规律；使用 Evidence / Hypothesis / Open Questions。
- 不主动修改评分、题库、商业模式或产品定位。
- 不提交 `.tmp/`、浏览器 Profile、Cookies、Login Data、临时截图、`node_modules/`、`dist/` 或 `.vercel/`。
- 小红书最终发布、商品关联、验证码、订单和自动回复由用户人工确认。
- 外部部署、推送和平台写操作必须有明确任务授权。

## 当前下一步

完成 GitHub 协作交接后，Validation002 只推进第一次真实销售验证：确保商品入口和付款后交付路径可用，然后收集点击、购买和用户反馈。
