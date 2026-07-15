import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { preview } from "vite";

const root = resolve(import.meta.dirname, "..");
const output = resolve(
  root,
  "public",
  "assets",
  "relationship-report-preview.png",
);
const server = await preview({
  root,
  preview: { host: "127.0.0.1", port: 4175, strictPort: true },
  logLevel: "silent",
});

let browser;
try {
  browser = await chromium.launch({
    channel: process.platform === "win32" ? "chrome" : undefined,
  });
  const page = await browser.newPage({
    viewport: { width: 1086, height: 1448 },
    deviceScaleFactor: 1,
  });
  await page.goto(
    "http://127.0.0.1:4175/?product=relationship-pattern&preview=report",
    { waitUntil: "networkidle" },
  );
  await page.locator(".preview-report").waitFor({ state: "visible" });
  const screenshot = await page.screenshot({ fullPage: false });
  await mkdir(resolve(root, "public", "assets"), { recursive: true });
  await sharp(screenshot)
    .resize(1086, 1448, { fit: "fill" })
    .png({ compressionLevel: 9 })
    .toFile(output);
  console.log(`Generated ${output}`);
} finally {
  await browser?.close();
  await server.close();
}
