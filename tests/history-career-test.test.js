import { describe, expect, it } from "vitest";
import {
  historyCareerArchetypes,
  historyCareerQuestions,
  scoreHistoryCareerTest,
} from "../src/products/history-career-test.js";

const answers = (optionIds) =>
  Object.fromEntries(
    historyCareerQuestions.map((question, index) => [question.id, optionIds[index]]),
  );

describe("history career test configuration", () => {
  it("contains the frozen ten questions and four scored options per question", () => {
    expect(historyCareerQuestions.map(({ id }) => id)).toEqual([
      "Q01",
      "Q02",
      "Q03",
      "Q04",
      "Q05",
      "Q06",
      "Q07",
      "Q08",
      "Q09",
      "Q10",
    ]);
    expect(historyCareerQuestions.every(({ options }) => options.length === 4)).toBe(true);
    expect(
      historyCareerQuestions.every(({ options }) =>
        options.every(({ scores }) =>
          scores[0].points === 2 && scores[1].points === 1,
        ),
      ),
    ).toBe(true);
    expect(historyCareerArchetypes).toHaveLength(6);
  });
});

describe("scoreHistoryCareerTest", () => {
  it("scores all six dimensions and returns primary and secondary archetypes", () => {
    const result = scoreHistoryCareerTest(
      answers(["A", "B", "C", "C", "D", "C", "B", "B", "B", "B"]),
    );

    expect(result.dimensionDetails).toEqual({
      全局规划: { rawScore: 20, maximumScore: 20, score: 100 },
      决策推动: { rawScore: 4, maximumScore: 18, score: 22 },
      攻坚突破: { rawScore: 3, maximumScore: 18, score: 17 },
      成长反思: { rawScore: 3, maximumScore: 9, score: 33 },
      创造表达: { rawScore: 0, maximumScore: 6, score: 0 },
      协作影响: { rawScore: 0, maximumScore: 14, score: 0 },
    });
    expect(result.primaryArchetype.name).toBe("诸葛亮型");
    expect(result.secondaryArchetype.name).toBeTruthy();
    expect(result.matching.rankings).toHaveLength(6);
    expect(result.matchDescription).toContain("诸葛亮型");
  });

  it("accepts answer arrays from a form adapter", () => {
    const result = scoreHistoryCareerTest(
      historyCareerQuestions.map(({ id }) => ({ questionId: id, optionId: "D" })),
    );

    expect(Object.keys(result.dimensionScores)).toHaveLength(6);
  });

  it("marks close top results as a mixed tendency", () => {
    const result = scoreHistoryCareerTest(
      answers(["B", "A", "A", "B", "A", "A", "A", "A", "A", "A"]),
    );

    expect(result.matching.gap).toBeGreaterThan(0);
    expect(result.matching.gap).toBeLessThanOrEqual(4);
    expect(result.matching.mixedTendency).toBe(true);
  });

  it("uses stable tie-breaking when match scores are equal", () => {
    const input = answers(["C", "A", "A", "B", "A", "A", "A", "A", "A", "A"]);
    const first = scoreHistoryCareerTest(input);
    const second = scoreHistoryCareerTest(input);

    expect(first.matching.exactTie).toBe(true);
    expect(second.primaryArchetype).toEqual(first.primaryArchetype);
    expect(second.secondaryArchetype).toEqual(first.secondaryArchetype);
  });

  it("rejects incomplete or invalid answers", () => {
    expect(() => scoreHistoryCareerTest({ Q01: "A" })).toThrow("请完整回答 Q01-Q10");
    expect(() =>
      scoreHistoryCareerTest({ ...answers(Array(10).fill("A")), Q10: "X" }),
    ).toThrow("题目 Q10 缺少答案或选项无效");
  });
});
