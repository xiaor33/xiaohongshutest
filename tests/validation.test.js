import { describe, expect, it } from "vitest";
import { workDiagnosticProduct } from "../src/products/work-diagnostic.js";
import { relationshipPatternProduct } from "../src/products/relationship-pattern.js";
import { validateProduct } from "../src/domain/validation.js";

const cloneProduct = (product) => ({
  ...structuredClone({ ...product, scoring: undefined }),
  scoring: product.scoring,
});

describe("work diagnostic product", () => {
  it("contains a valid reusable product configuration", () => {
    expect(validateProduct(workDiagnosticProduct)).toEqual([]);
    expect(workDiagnosticProduct.questions).toHaveLength(28);
    expect(workDiagnosticProduct.dimensions).toHaveLength(4);
    expect(workDiagnosticProduct.outcomes.map(({ key }) => key)).toEqual([
      "leave",
      "transfer",
      "rest",
      "stay",
    ]);
  });

  it("contains seven four-option questions for each dimension", () => {
    for (const dimension of workDiagnosticProduct.dimensions) {
      const questions = workDiagnosticProduct.questions.filter(
        (question) => question.dimension === dimension.key,
      );
      expect(questions).toHaveLength(7);
      expect(questions.every((question) => question.options.length === 4)).toBe(
        true,
      );
      expect(
        questions.every((question) =>
          question.options.every(
            (option) =>
              Number.isInteger(option.score) &&
              option.score >= 0 &&
              option.score <= 3,
          ),
        ),
      ).toBe(true);
    }
  });

  it("requires every outcome to provide all report sections", () => {
    for (const outcome of workDiagnosticProduct.outcomes) {
      expect(outcome.title).toBeTruthy();
      expect(outcome.summary).toBeTruthy();
      expect(outcome.whyNot).toHaveLength(3);
      expect(outcome.warning).toBeTruthy();
      expect(outcome.route).toHaveLength(4);
      expect(outcome.route.every((phase) => phase.actions.length >= 2)).toBe(
        true,
      );
      expect(outcome.reevaluateSignals.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("is positioned as a workplace environment fit test", () => {
    expect(workDiagnosticProduct.meta.title).toBe(
      "你到底适合什么工作环境？｜28题职场适配测试",
    );
    expect(workDiagnosticProduct.meta.intro).toContain("大厂");
    expect(workDiagnosticProduct.meta.intro).toContain("小团队");
    expect(workDiagnosticProduct.copy.reportName).toBe(
      "你的工作环境适配报告",
    );
    expect(workDiagnosticProduct.copy.primaryHeading).toBe(
      "真正卡住你的地方",
    );
    expect(workDiagnosticProduct.copy.routeHeading).toBe("未来 30 天验证路线");
    expect(workDiagnosticProduct.dimensions.map(({ label }) => label)).toEqual([
      "当前消耗感",
      "环境适配度",
      "成长匹配度",
      "变动准备度",
    ]);
  });

  it("uses environment-fit outcome titles", () => {
    expect(workDiagnosticProduct.outcomes.map(({ key, title }) => [key, title])).toEqual([
      ["leave", "准备换环境型"],
      ["transfer", "换位置修复型"],
      ["rest", "先恢复判断型"],
      ["stay", "稳定积累型"],
    ]);
    for (const outcome of workDiagnosticProduct.outcomes) {
      expect(outcome.summary).toMatch(/适合|环境|位置|状态/);
    }
  });

  it.each([
    ["missing product metadata", (product) => (product.meta = null)],
    ["wrong question count", (product) => product.questions.pop()],
    [
      "unknown question dimension",
      (product) => (product.questions[0].dimension = "unknown"),
    ],
    [
      "invalid option score",
      (product) => (product.questions[0].options[0].score = 4),
    ],
    ["missing outcome route", (product) => (product.outcomes[0].route = [])],
    ["missing question legend", (product) => (product.copy.questionLegend = "")],
    ["missing scoring function", (product) => (product.scoring.classify = null)],
  ])("rejects %s", (_name, mutate) => {
    const invalid = cloneProduct(workDiagnosticProduct);
    mutate(invalid);
    expect(validateProduct(invalid).length).toBeGreaterThan(0);
  });
});

describe("relationship pattern product", () => {
  it("contains a valid 28-question relationship configuration", () => {
    expect(validateProduct(relationshipPatternProduct)).toEqual([]);
    expect(relationshipPatternProduct.questions).toHaveLength(28);
    expect(relationshipPatternProduct.dimensions.map(({ key }) => key)).toEqual([
      "safety",
      "balance",
      "repair",
      "growth",
    ]);
    expect(relationshipPatternProduct.outcomes.map(({ key }) => key)).toEqual([
      "nourishing",
      "push-pull",
      "imbalanced",
      "consuming",
    ]);
    expect(relationshipPatternProduct.safetyOutcome.key).toBe("safety-first");
  });

  it("marks at least one answer as a safety override", () => {
    expect(
      relationshipPatternProduct.questions.some((question) =>
        question.options.some((option) => option.safety === true),
      ),
    ).toBe(true);
  });

  it("provides relationship-specific guide sections for every outcome", () => {
    for (const outcome of [
      ...relationshipPatternProduct.outcomes,
      relationshipPatternProduct.safetyOutcome,
    ]) {
      expect(outcome.guide.situation).toBeTruthy();
      expect(outcome.guide.loop.steps.length).toBeGreaterThanOrEqual(4);
      expect(outcome.guide.focus.title).toBeTruthy();
      expect(outcome.guide.talkScripts.length).toBeGreaterThanOrEqual(2);
      expect(outcome.guide.decision.continue.length).toBeGreaterThanOrEqual(2);
      expect(outcome.guide.decision.pause.length).toBeGreaterThanOrEqual(2);
      expect(outcome.guide.decision.safety.length).toBeGreaterThanOrEqual(2);
      expect(outcome.guide.observation).toBeTruthy();
    }
  });
});
