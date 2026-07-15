import { readFile, stat } from "node:fs/promises";
import { dirname, extname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const EXPECTED_ASSET_COUNT = 19;
const MIN_WIDTH = 1000;
const MIN_HEIGHT = 1300;
const MIN_ASPECT_RATIO = 0.74;
const MAX_ASPECT_RATIO = 0.76;

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const assetCopyPath = resolve(projectRoot, "content", "asset-copy.json");

const fail = (message) => {
  throw new Error(message);
};

const verifyAsset = async ({ file }, index) => {
  if (typeof file !== "string" || file.length === 0) {
    fail(`asset-copy item ${index + 1} must include a file name`);
  }
  if (extname(file).toLowerCase() !== ".png") {
    fail(`${file} must use the .png extension`);
  }

  const assetPath = resolve(projectRoot, "public", "assets", file);
  let assetStats;
  try {
    assetStats = await stat(assetPath);
  } catch {
    fail(`public/assets/${file} does not exist`);
  }
  if (!assetStats.isFile()) {
    fail(`public/assets/${file} is not a file`);
  }
  if (assetStats.size === 0) {
    fail(`public/assets/${file} is empty`);
  }

  const metadata = await sharp(assetPath).metadata();
  if (metadata.format !== "png") {
    fail(`${file} must contain PNG image data`);
  }
  if (!metadata.width || !metadata.height) {
    fail(`${file} has no readable dimensions`);
  }
  if (metadata.width < MIN_WIDTH || metadata.height < MIN_HEIGHT) {
    fail(
      `${file} is ${metadata.width}x${metadata.height}; minimum is ${MIN_WIDTH}x${MIN_HEIGHT}`,
    );
  }

  const aspectRatio = metadata.width / metadata.height;
  if (
    aspectRatio < MIN_ASPECT_RATIO ||
    aspectRatio > MAX_ASPECT_RATIO
  ) {
    fail(
      `${file} aspect ratio ${aspectRatio.toFixed(3)} is outside ${MIN_ASPECT_RATIO}-${MAX_ASPECT_RATIO}`,
    );
  }

  console.log(
    `✓ ${file}: PNG, ${metadata.width}x${metadata.height}, ratio ${aspectRatio.toFixed(3)}, ${assetStats.size} bytes`,
  );
};

try {
  const assetCopy = JSON.parse(await readFile(assetCopyPath, "utf8"));
  if (!Array.isArray(assetCopy)) {
    fail("content/asset-copy.json must contain an array");
  }
  if (assetCopy.length !== EXPECTED_ASSET_COUNT) {
    fail(
      `content/asset-copy.json must contain exactly ${EXPECTED_ASSET_COUNT} items; found ${assetCopy.length}`,
    );
  }

  console.log(`Verifying ${EXPECTED_ASSET_COUNT} generated marketing assets...`);
  for (const [index, asset] of assetCopy.entries()) {
    await verifyAsset(asset, index);
  }
  console.log("✓ All generated marketing assets passed verification.");
} catch (error) {
  console.error(`✗ Marketing asset verification failed: ${error.message}`);
  process.exitCode = 1;
}
