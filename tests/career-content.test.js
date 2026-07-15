import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path) => readFileSync(path, "utf8");

describe("career product handoff content", () => {
  it("aligns the product listing with the workplace environment fit positioning", () => {
    const listing = read("content/product-listing.md");

    expect(listing).toContain("你到底适合什么工作环境？｜28题职场适配测试");
    expect(listing).toContain("大厂");
    expect(listing).toContain("小团队");
    expect(listing).toContain("稳定平台");
    expect(listing).toContain("高成长环境");
    expect(listing).toContain("3.99");
  });

  it("aligns auto-reply copy with the 28-question workplace environment fit test", () => {
    const autoReply = read("content/auto-reply.md");

    expect(autoReply).toContain("28 题工作环境适配测试");
    expect(autoReply).toContain("工作环境适配报告");
    expect(autoReply).toContain("https://obvtm5i7wo.aiforce.cloud/app/app_178pdg0nrkq");
  });

  it("updates the career product cover copy", () => {
    const assetCopy = JSON.parse(read("content/asset-copy.json"));
    const productCover = assetCopy.find(({ file }) => file === "product-cover.png");

    expect(productCover).toMatchObject({
      kicker: "28题工作环境适配测试",
      title: "你到底适合什么工作环境？",
      footer: "大厂/小团队 · 稳定/成长 · 30天验证路线",
    });
  });
});
