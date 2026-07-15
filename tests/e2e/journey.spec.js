import { expect, test } from "@playwright/test";

const expectNoHorizontalOverflow = async (page) => {
  await expect
    .poll(() =>
      page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    )
    .toBe(true);
};

const completeWith = async (page, chooseOption, startLabel = "开始测试") => {
  await page.getByRole("button", { name: startLabel }).click();
  for (let index = 0; index < 28; index += 1) {
    await expect(page.getByText(`${index + 1} / 28`, { exact: true })).toBeVisible();
    await page.locator(`[data-option-index="${chooseOption(index)}"]`).click();
  }
};

test("completes the 28-question mobile journey and renders seven report sections", async ({
  page,
}) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "你到底适合什么工作环境？｜28题职场适配测试",
    }),
  ).toBeVisible();
  await expectNoHorizontalOverflow(page);

  await page.getByRole("button", { name: "开始测试" }).click();
  await page.locator('[data-option-index="0"]').click();
  await page.getByRole("button", { name: "返回" }).click();
  await expect(page.locator('[data-option-index="0"]')).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.locator('[data-option-index="0"]').click();

  for (let index = 1; index < 28; index += 1) {
    await page.locator('[data-option-index="0"]').click();
  }

  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "先恢复判断型",
    }),
  ).toBeVisible();
  await expect(page.locator("[data-report-section]")).toHaveCount(7);
  await expect(page.locator(".dimension-row")).toHaveCount(4);
  await expect(page.locator(".route-phase")).toHaveCount(4);
  await expectNoHorizontalOverflow(page);

  await page.getByRole("button", { name: "重新测试" }).click();
  await expect(page.getByRole("button", { name: "开始测试" })).toBeVisible();
});

const fixedPaths = [
  {
    name: "leave",
    title: "准备换环境型",
    choose: (index) => (index < 21 ? 0 : 3),
  },
  {
    name: "transfer",
    title: "换位置修复型",
    choose: (index) => {
      if (index < 7) return 1;
      if (index < 14) return 3;
      if (index < 21) return 1;
      return 2;
    },
  },
  {
    name: "rest",
    title: "先恢复判断型",
    choose: () => 0,
  },
  {
    name: "stay",
    title: "稳定积累型",
    choose: () => 3,
  },
];

for (const fixture of fixedPaths) {
  test(`fixed answer path reaches ${fixture.name}`, async ({ page }) => {
    await page.goto("/");
    await completeWith(page, fixture.choose);
    await expect(
      page.getByRole("heading", { level: 1, name: fixture.title }),
    ).toBeVisible();
  });
}

test("preview mode uses a real report with protected values", async ({ page }) => {
  await page.goto("/?preview=report");
  await expect(page.locator(".preview-report")).toBeVisible();
  await expect(page.locator(".dimension-row")).toHaveCount(4);
  await expect(page.locator(".masked-value")).toHaveCount(4);
  await expect(page.getByText("完成 28 题后生成完整工作环境适配报告")).toBeVisible();
});

test("relationship product renders its own journey and nourishing result", async ({
  page,
}) => {
  await page.goto("/?product=relationship-pattern");
  await expect(
    page.getByRole("heading", { level: 1, name: "你们是哪一种恋爱关系？" }),
  ).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await completeWith(page, () => 0, "开始测试");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "你们更接近稳定滋养型关系",
    }),
  ).toBeVisible();
  await expect(page.getByText("四维关系画像")).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test("relationship safety answers override the ordinary relationship type", async ({
  page,
}) => {
  await page.goto("/?product=relationship-pattern");
  await completeWith(page, (index) => (index === 0 ? 3 : 0), "开始测试");
  await expect(
    page.getByRole("heading", {
      level: 1,
      name: "请先把安全放在关系判断之前",
    }),
  ).toBeVisible();
});

test("relationship preview protects values and uses relationship copy", async ({
  page,
}) => {
  await page.goto("/?product=relationship-pattern&preview=report");
  await expect(page.locator(".preview-report")).toBeVisible();
  await expect(page.locator(".eyebrow").getByText("你的关系处理报告", { exact: true })).toBeVisible();
  await expect(page.getByText("四维关系画像")).toBeVisible();
  await expect(page.locator(".masked-value")).toHaveCount(4);
});
