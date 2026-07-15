import { defineConfig, devices } from "@playwright/test";

// Prefer an explicit browser path; otherwise Windows uses installed Chrome.
const executablePath = process.env.PLAYWRIGHT_EXECUTABLE_PATH;
const channel = executablePath
  ? undefined
  : process.env.PLAYWRIGHT_CHANNEL ||
    (process.platform === "win32" ? "chrome" : undefined);

export default defineConfig({
  testDir: "./tests/e2e",
  projects: [
    {
      name: "Mobile Chrome",
      use: {
        ...devices["iPhone 13"],
        browserName: "chromium",
        channel,
        launchOptions: executablePath ? { executablePath } : undefined,
      },
    },
  ],
  use: {
    baseURL: "http://127.0.0.1:4173",
  },
  webServer: {
    command: "npm run build && npm run preview -- --host 127.0.0.1",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: process.env.PW_REUSE_SERVER === "1",
  },
});
