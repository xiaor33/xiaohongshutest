import { describe, expect, it } from "vitest";
import {
  buildReport,
  calculateProfile,
  classifyProfile,
  findPrimaryIssue,
} from "../src/domain/scoring.js";
import { relationshipPatternProduct } from "../src/products/relationship-pattern.js";

const dimensions = [
  { key: "depletion", direction: "high" },
  { key: "repairability", direction: "high" },
  { key: "growth", direction: "high" },
  { key: "readiness", direction: "high" },
];

const answersFor = (scores) =>
  Object.entries(scores).flatMap(([dimension, score]) =>
    Array.from({ length: 7 }, () => ({ dimension, score })),
  );

describe("calculateProfile", () => {
  it("normalizes seven 0-3 answers per dimension to 0-100", () => {
    const answers = [
      ...answersFor({ depletion: 3 }),
      ...answersFor({ repairability: 2 }),
      ...answersFor({ growth: 1 }),
      ...answersFor({ readiness: 0 }),
    ];

    expect(calculateProfile(answers, dimensions)).toEqual({
      depletion: 100,
      repairability: 67,
      growth: 33,
      readiness: 0,
    });
  });

  it("requires every configured dimension to contain seven answers", () => {
    expect(() =>
      calculateProfile(answersFor({ depletion: 3 }), dimensions),
    ).toThrow("Complete all 28 questions");
  });
});

describe("classifyProfile", () => {
  it.each([
    [
      "leave",
      { depletion: 81, repairability: 24, growth: 29, readiness: 76 },
    ],
    [
      "transfer",
      { depletion: 57, repairability: 71, growth: 43, readiness: 52 },
    ],
    [
      "rest",
      { depletion: 86, repairability: 62, growth: 58, readiness: 38 },
    ],
    [
      "stay",
      { depletion: 33, repairability: 67, growth: 76, readiness: 48 },
    ],
  ])("maps the canonical profile to %s", (expected, profile) => {
    expect(classifyProfile(profile)).toBe(expected);
  });
});

describe("findPrimaryIssue", () => {
  it("treats low repairability and growth as concern scores", () => {
    expect(
      findPrimaryIssue({
        depletion: 58,
        repairability: 21,
        growth: 72,
        readiness: 64,
      }),
    ).toEqual({ key: "repairability", concern: 79 });
  });
});

describe("configurable product scoring", () => {
  it.each([
    ["nourishing", { safety: 3, balance: 3, repair: 3, growth: 3 }],
    ["push-pull", { safety: 1, balance: 3, repair: 2, growth: 3 }],
    ["imbalanced", { safety: 3, balance: 1, repair: 2, growth: 2 }],
    ["consuming", { safety: 1, balance: 2, repair: 1, growth: 1 }],
  ])("classifies the canonical relationship profile as %s", (expected, scores) => {
    const report = buildReport(
      relationshipPatternProduct,
      answersFor(scores),
    );

    expect(report.outcome.key).toBe(expected);
  });

  it("uses the safety outcome when any selected option carries a safety flag", () => {
    const answers = answersFor({
      safety: 3,
      balance: 3,
      repair: 3,
      growth: 3,
    });
    answers[0].safety = true;

    const report = buildReport(relationshipPatternProduct, answers);

    expect(report.outcome.key).toBe("safety-first");
    expect(report.safetyTriggered).toBe(true);
  });
});
