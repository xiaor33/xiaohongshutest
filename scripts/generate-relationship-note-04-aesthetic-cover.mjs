import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(
  root,
  "public",
  "assets",
  "relationship-validation",
  "relationship-note-04-cover-art-source.png",
);
const output = path.join(
  root,
  "public",
  "assets",
  "relationship-validation",
  "relationship-note-04-q1-aesthetic.png",
);

const W = 1086;
const H = 1448;
const serif = "'Songti SC','STSong','Noto Serif CJK SC',serif";
const sans = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";

const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FFF9F0" stop-opacity="0.88"/>
      <stop offset="64%" stop-color="#FFF9F0" stop-opacity="0.50"/>
      <stop offset="100%" stop-color="#FFF9F0" stop-opacity="0"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#2B2428" flood-opacity="0.15"/>
    </filter>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#fade)"/>
  <text x="84" y="88" font-family="${sans}" font-size="29" font-weight="700" fill="#8F4050">5道题，看</text>
  <text x="82" y="175" font-family="${serif}" font-size="62" font-weight="700" fill="#251F22">
    <tspan x="82" dy="0">该留在熟悉关系</tspan>
    <tspan x="82" dy="84">还是重新开始</tspan>
  </text>
  <line x1="84" y1="312" x2="260" y2="312" stroke="#B18A66" stroke-width="3"/>

  <rect x="72" y="370" width="650" height="672" rx="28" fill="#FFFDF8" fill-opacity="0.91" stroke="#D9C8C3" stroke-width="2" filter="url(#shadow)"/>
  <text x="108" y="440" font-family="${sans}" font-size="37" font-weight="700" fill="#8F4050">Q1</text>
  <text x="190" y="440" font-family="${sans}" font-size="34" font-weight="700" fill="#251F22">
    <tspan x="190" dy="0">这段关系现在</tspan>
    <tspan x="190" dy="49">给你的感觉更像？</tspan>
  </text>

  <text x="112" y="604" font-family="${sans}" font-size="39" font-weight="700" fill="#8F4050">A</text>
  <text x="172" y="604" font-family="${sans}" font-size="29" fill="#30282A">熟悉又安心，彼此仍有连接</text>

  <text x="112" y="724" font-family="${sans}" font-size="39" font-weight="700" fill="#8F4050">B</text>
  <text x="172" y="724" font-family="${sans}" font-size="29" fill="#30282A">平淡，但还有共同建设的意愿</text>

  <text x="112" y="844" font-family="${sans}" font-size="39" font-weight="700" fill="#8F4050">C</text>
  <text x="172" y="844" font-family="${sans}" font-size="29" fill="#30282A">只剩习惯，很少真正开心</text>

  <text x="112" y="964" font-family="${sans}" font-size="39" font-weight="700" fill="#8F4050">D</text>
  <text x="172" y="964" font-family="${sans}" font-size="29" fill="#30282A">像被过去困住，不敢想新生活</text>

  <text x="84" y="1360" font-family="${sans}" font-size="25" fill="#6E6467">按最近三个月的真实相处选 · 记下字母</text>
</svg>`;

await sharp(source)
  .resize(W, H, { fit: "cover" })
  .composite([{ input: Buffer.from(overlay) }])
  .png({ compressionLevel: 9 })
  .toFile(output);

console.log(`Generated ${output}`);
