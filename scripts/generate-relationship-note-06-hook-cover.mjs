import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(
  root,
  "public",
  "assets",
  "relationship-validation",
  "relationship-note-06-hook-cover-source.png",
);
const output = path.join(
  root,
  "public",
  "assets",
  "relationship-validation",
  "relationship-note-06-hook-cover.png",
);

const W = 1086;
const H = 1448;
const serif = "'Songti SC','STSong','Noto Serif CJK SC',serif";
const sans = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";

const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="leftWash" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FFF7EC" stop-opacity="0.92"/>
      <stop offset="56%" stop-color="#FFF7EC" stop-opacity="0.68"/>
      <stop offset="100%" stop-color="#FFF7EC" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="bottomShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#251B1E" stop-opacity="0"/>
      <stop offset="100%" stop-color="#251B1E" stop-opacity="0.56"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#1B1215" flood-opacity="0.18"/>
    </filter>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#leftWash)"/>
  <rect y="820" width="${W}" height="628" fill="url(#bottomShade)"/>

  <rect x="74" y="78" width="232" height="54" rx="27" fill="#8F3048"/>
  <text x="104" y="116" font-family="${sans}" font-size="26" font-weight="700" fill="#FFF8F0">恋爱关系测试</text>

  <text x="78" y="242" font-family="${serif}" font-size="78" font-weight="800" fill="#211B1D">
    <tspan x="78" dy="0">你们是在</tspan>
    <tspan x="78" dy="96">磨合</tspan>
    <tspan dx="18" fill="#8F3048">还是</tspan>
    <tspan x="78" dy="96">互相消耗？</tspan>
  </text>

  <line x1="82" y1="548" x2="276" y2="548" stroke="#8F3048" stroke-width="5"/>

  <rect x="74" y="608" width="624" height="196" rx="30" fill="#FFFDF7" fill-opacity="0.88" stroke="#E3D1C8" stroke-width="2" filter="url(#shadow)"/>
  <text x="112" y="680" font-family="${sans}" font-size="34" font-weight="700" fill="#2B2325">相处后越来越有力量</text>
  <text x="112" y="742" font-family="${sans}" font-size="34" font-weight="700" fill="#8F3048">还是越来越不像自己？</text>

  <rect x="74" y="850" width="358" height="72" rx="36" fill="#8F3048"/>
  <text x="116" y="897" font-family="${sans}" font-size="31" font-weight="700" fill="#FFF8F0">5道题测一测</text>

  <text x="82" y="1328" font-family="${sans}" font-size="25" fill="#FFF8F0" opacity="0.92">不替你下判断，只帮你看清这段关系的消耗感</text>
</svg>`;

await sharp(source)
  .resize(W, H, { fit: "cover" })
  .composite([{ input: Buffer.from(overlay) }])
  .png({ compressionLevel: 9 })
  .toFile(output);

console.log(`Generated ${output}`);
