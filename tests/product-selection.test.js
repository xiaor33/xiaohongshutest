import { describe, expect, it } from "vitest";
import { relationshipPatternProduct } from "../src/products/relationship-pattern.js";
import { historyCareerProduct } from "../src/products/history-career-report.js";
import { workDiagnosticProduct } from "../src/products/work-diagnostic.js";
import { productParamsFromLocation, selectProduct } from "../src/products/index.js";

describe("product selection", () => {
  it("keeps the workplace diagnostic as the default product", () => {
    expect(selectProduct(new URLSearchParams())).toBe(workDiagnosticProduct);
  });

  it("selects the relationship product from the query string", () => {
    expect(
      selectProduct(new URLSearchParams("product=relationship-pattern")),
    ).toBe(relationshipPatternProduct);
  });

  it("selects the relationship product from hash-style params", () => {
    const params = productParamsFromLocation("", "#product=relationship-pattern");

    expect(selectProduct(params)).toBe(relationshipPatternProduct);
  });

  it("selects the history career product from the query string", () => {
    expect(
      selectProduct(new URLSearchParams("product=history-career-test")),
    ).toBe(historyCareerProduct);
  });

  it("falls back to the workplace product for unknown ids", () => {
    expect(selectProduct(new URLSearchParams("product=unknown"))).toBe(
      workDiagnosticProduct,
    );
  });
});
