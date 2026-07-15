import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("mobile-safe option styling", () => {
  it("only uses persisted selection state for option highlighting", () => {
    const styles = readFileSync(resolve("src/styles.css"), "utf8");

    expect(styles).not.toMatch(/\.option:hover/);
    expect(styles).toMatch(/\.option\.selected\s*\{/);
    expect(styles).toMatch(/-webkit-tap-highlight-color:\s*transparent/);
  });
});
