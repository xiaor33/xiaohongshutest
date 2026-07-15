// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from "vitest";
import { startApp } from "../src/main.js";
import { historyCareerProduct } from "../src/products/history-career-report.js";

describe("history career MVP application", () => {
  beforeEach(() => {
    document.body.innerHTML = '<main id="app"></main>';
  });

  it("does not carry an option's selected state into the next question", () => {
    const root = document.querySelector("#app");
    startApp(root, {
      product: historyCareerProduct,
      scrollToTop: () => {},
    });

    root.querySelector('[data-action="start"]').click();
    root.querySelector('[data-option-index="1"]').click();

    expect(document.body.textContent).toContain("2 / 10");
    expect(root.querySelector(".option.selected")).toBeNull();
    expect(root.querySelector('[aria-pressed="true"]')).toBeNull();

    root.querySelector('[data-action="back"]').click();
    expect(
      root
        .querySelector('[data-option-index="1"]')
        .classList.contains("selected"),
    ).toBe(true);
    expect(
      root.querySelector('[data-option-index="1"]').getAttribute(
        "aria-pressed",
      ),
    ).toBe("true");
  });

  it("completes ten questions and renders the MVP character report", () => {
    const root = document.querySelector("#app");
    startApp(root, {
      product: historyCareerProduct,
      schedule: (callback) => callback(),
      scrollToTop: () => {},
    });

    expect(document.body.textContent).toContain("10 道职场情境题");
    root.querySelector('[data-action="start"]').click();
    expect(document.body.textContent).toContain("1 / 10");

    for (let index = 0; index < 10; index += 1) {
      root.querySelector('[data-option-index="0"]').click();
    }

    expect(root.querySelectorAll("[data-report-section]")).toHaveLength(5);
    expect(root.querySelectorAll(".dimension-row")).toHaveLength(6);
    expect(document.body.textContent).toContain("你的职场历史人物");
    expect(document.body.textContent).toContain("辅助原型");
    expect(document.body.textContent).toContain("常见挑战与适合环境");
    expect(document.body.textContent).toContain("下一步成长建议");
  });
});
