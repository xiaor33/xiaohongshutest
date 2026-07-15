import { describe, expect, it } from "vitest";
import {
  generateHistoryCareerReport,
  historyCareerProfiles,
} from "../src/products/history-career-report.js";
import {
  historyCareerQuestions,
  scoreHistoryCareerTest,
} from "../src/products/history-career-test.js";

const dimensionScores = {
  全局规划: 70,
  决策推动: 60,
  攻坚突破: 50,
  成长反思: 40,
  创造表达: 30,
  协作影响: 20,
};

const resultFor = (primaryKey, secondaryKey = "zhuge-liang") => ({
  primaryArchetype: { key: primaryKey, name: "主原型", matchScore: 80 },
  secondaryArchetype: { key: secondaryKey, name: "辅助原型", matchScore: 70 },
  dimensionScores,
  matching: { gap: 10, mixedTendency: false },
  matchDescription: "匹配说明",
});

describe("history career report profiles", () => {
  it("contains complete MVP content for all six archetypes", () => {
    expect(historyCareerProfiles.map(({ id }) => id)).toEqual([
      "zhuge-liang",
      "cao-cao",
      "han-xin",
      "wang-yangming",
      "li-bai",
      "liu-bang",
    ]);
    for (const item of historyCareerProfiles) {
      expect(item.name).toBeTruthy();
      expect(item.careerArchetype).toBeTruthy();
      expect(item.positioning).toBeTruthy();
      expect(item.keywords.length).toBeGreaterThan(0);
      expect(item.strengths.length).toBeGreaterThan(0);
      expect(item.challenges.length).toBeGreaterThan(0);
      expect(item.suitableEnvironment).toBeTruthy();
      expect(item.growthAdvice.length).toBeGreaterThan(0);
    }
  });

  it.each([
    "zhuge-liang",
    "cao-cao",
    "han-xin",
    "wang-yangming",
    "li-bai",
    "liu-bang",
  ])("returns the configured report for %s", (id) => {
    const secondary = id === "zhuge-liang" ? "cao-cao" : "zhuge-liang";
    const report = generateHistoryCareerReport(resultFor(id, secondary));

    expect(report.primaryProfile.id).toBe(id);
    expect(report.secondaryProfile.id).toBe(secondary);
    expect(report.dimensionSummary).toHaveLength(6);
    expect(report.reportVersion).toBe("0.1");
  });

  it("maps a real scoring result to its report profile", () => {
    const scoringResult = scoreHistoryCareerTest(
      Object.fromEntries(historyCareerQuestions.map(({ id }) => [id, "A"])),
    );
    const report = generateHistoryCareerReport(scoringResult);

    expect(report.primaryProfile.id).toBe(scoringResult.primaryArchetype.key);
    expect(report.primaryProfile.matchScore).toBe(
      scoringResult.primaryArchetype.matchScore,
    );
  });

  it("throws a clear error when an archetype profile is missing", () => {
    expect(() =>
      generateHistoryCareerReport(resultFor("missing-profile")),
    ).toThrow("缺少人物报告配置: missing-profile");
  });
});
