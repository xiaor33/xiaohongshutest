// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { startApp } from "../src/main.js";
import { relationshipPatternProduct } from "../src/products/relationship-pattern.js";
import { workDiagnosticProduct } from "../src/products/work-diagnostic.js";

const completeTest = (optionIndex = 0) => {
  for (let index = 0; index < 28; index += 1) {
    document.querySelector(`[data-option-index="${optionIndex}"]`).click();
  }
};

describe("configurable diagnostic application", () => {
  beforeEach(() => {
    document.body.innerHTML = '<main id="app"></main>';
  });

  it("renders product metadata from configuration", () => {
    startApp(document.querySelector("#app"), { scrollToTop: () => {} });

    expect(document.querySelector("h1").textContent).toContain(
      "你到底适合什么工作环境？｜28题职场适配测试",
    );
    expect(document.body.textContent).toContain("大厂");
    expect(document.body.textContent).toContain("小团队");
    expect(document.body.textContent).toContain("28 道");
    expect(document.body.textContent).toContain("约 5 分钟");
  });

  it("supports an injected product configuration", () => {
    const custom = {
      ...workDiagnosticProduct,
      meta: { ...workDiagnosticProduct.meta, title: "另一款测试" },
    };

    startApp(document.querySelector("#app"), {
      product: custom,
      scrollToTop: () => {},
    });

    expect(document.querySelector("h1").textContent).toBe("另一款测试");
  });

  it("renders relationship-specific labels instead of workplace copy", () => {
    const root = document.querySelector("#app");
    startApp(root, {
      product: relationshipPatternProduct,
      scrollToTop: () => {},
    });

    root.querySelector('[data-action="start"]').click();
    expect(root.querySelector("legend").textContent).toContain("最近三个月");
    expect(root.querySelector("legend").textContent).not.toContain("最近一个月");
    startApp(root, {
      product: relationshipPatternProduct,
      preview: true,
      scrollToTop: () => {},
    });
    expect(document.body.textContent).toContain("你的关系处理报告");
    expect(document.body.textContent).toContain("四维关系画像");
    expect(document.body.textContent).not.toContain("职场");
    expect(document.body.textContent).not.toContain("工作感受");
  });

  it("renders relationship results as a practical relationship guide", () => {
    const root = document.querySelector("#app");
    startApp(root, {
      product: relationshipPatternProduct,
      schedule: (callback) => callback(),
      scrollToTop: () => {},
    });

    root.querySelector('[data-action="start"]').click();
    completeTest(2);

    expect(document.body.textContent).toContain("你们的互动循环");
    expect(document.body.textContent).toContain("可以怎么跟对方说");
    expect(document.body.textContent).toContain("继续观察，如果");
    expect(document.body.textContent).toContain("需要暂停投入，如果");
    expect(document.body.textContent).toContain("接下来只观察一件事");
    expect(document.body.textContent).not.toContain("为什么不是另外三种关系类型");
  });

  it("applies the selected product theme to the app root", () => {
    const root = document.querySelector("#app");
    startApp(root, {
      product: relationshipPatternProduct,
      scrollToTop: () => {},
    });

    expect(root.style.getPropertyValue("--accent")).toBe(
      relationshipPatternProduct.theme.accent,
    );
    expect(root.style.getPropertyValue("--paper")).toBe(
      relationshipPatternProduct.theme.paper,
    );
  });

  it("shows progress, supports back navigation, and renders the full report", () => {
    startApp(document.querySelector("#app"), {
      schedule: (callback) => callback(),
      scrollToTop: () => {},
    });
    document.querySelector('[data-action="start"]').click();

    expect(document.body.textContent).toContain("1 / 28");
    document.querySelector('[data-option-index="0"]').click();
    expect(document.body.textContent).toContain("2 / 28");
    document.querySelector('[data-action="back"]').click();
    expect(document.body.textContent).toContain("1 / 28");
    expect(
      document.querySelector('[data-option-index="0"]').getAttribute(
        "aria-pressed",
      ),
    ).toBe("true");

    document.querySelector('[data-option-index="0"]').click();
    for (let index = 1; index < 28; index += 1) {
      document.querySelector('[data-option-index="0"]').click();
    }

    expect(document.querySelectorAll("[data-report-section]")).toHaveLength(7);
    expect(document.querySelectorAll(".dimension-row")).toHaveLength(4);
    expect(document.querySelectorAll(".route-phase")).toHaveLength(4);
    expect(document.body.textContent).toContain("30 天验证路线");
  });

  it("shows a calculating state before revealing the report", () => {
    let reveal;
    startApp(document.querySelector("#app"), {
      schedule: (callback) => {
        reveal = callback;
      },
      scrollToTop: () => {},
    });
    document.querySelector('[data-action="start"]').click();
    completeTest();

    expect(document.body.textContent).toContain("正在生成你的工作环境适配报告");
    expect(document.querySelector("[data-report-section]")).toBeNull();

    reveal();
    expect(document.querySelectorAll("[data-report-section]")).toHaveLength(7);
  });

  it("restarts with no retained answers", () => {
    startApp(document.querySelector("#app"), {
      schedule: (callback) => callback(),
      scrollToTop: () => {},
    });
    document.querySelector('[data-action="start"]').click();
    completeTest();
    document.querySelector('[data-action="restart"]').click();
    document.querySelector('[data-action="start"]').click();

    expect(document.body.textContent).toContain("1 / 28");
    expect(document.querySelector('[aria-pressed="true"]')).toBeNull();
  });

  it("does not place real result values in preview mode", () => {
    startApp(document.querySelector("#app"), {
      preview: true,
      scrollToTop: () => {},
    });

    expect(document.body.textContent).not.toContain(
      "先换位置，不必急着换掉整条职业路径",
    );
    expect(document.body.textContent).toContain("你的主结论将在完成后生成");
    expect(
      [...document.querySelectorAll(".dimension-score")].every(
        (element) => element.textContent === "—",
      ),
    ).toBe(true);
  });

  it("provides a Chinese noscript fallback and updated page title", () => {
    const html = readFileSync(resolve("index.html"), "utf8");
    expect(html).toContain("<title>你到底适合什么工作环境？｜28题职场适配测试</title>");
    expect(html).toMatch(/<noscript>[\s\S]*启用 JavaScript[\s\S]*<\/noscript>/);
  });
});
