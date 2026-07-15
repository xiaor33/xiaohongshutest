import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  base: "./",
  publicDir: false,
  test: {
    environment: "jsdom",
    exclude: [
      ...configDefaults.exclude,
      "tests/e2e/**",
      ".worktrees/**",
    ],
  },
});
