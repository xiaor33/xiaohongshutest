import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(
  root,
  "public",
  "assets",
  "relationship-validation",
  "relationship-note-03-cover-art-source.png",
);
const output = path.join(
  root,
  "public",
  "assets",
  "relationship-validation",
  "relationship-note-03-q1-aesthetic.png",
);

const W = 1086;
const H = 1448;
const serif = "'Songti SC','STSong','Noto Serif CJK SC',serif";
const sans = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";

const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#FFF9F1" stop-opacity="0.84"/>
      <stop offset="62%" stop-color="#FFF9F1" stop-opacity="0.48"/>
      <stop offset="100%" stop-color="#FFF9F1" stop-opacity="0"/>
    </linearGradient>
    <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#2B2428" flood-opacity="0.15"/>
    </filter>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#fade)"/>
  <text x="84" y="88" font-family="${sans}" font-size="29" font-weight="700" fill="#8E3D50">5道题，看</text>
  <text x="82" y="175" font-family="${serif}" font-size="64" font-weight="700" fill="#251F22">
    <tspan x="82" dy="0">该熬过冷淡期</tspan>
    <tspan x="82" dy="86">还是趁早离开</tspan>
  </text>
  <line x1="84" y1="312" x2="260" y2="312" stroke="#A77E68" stroke-width="3"/>

  <rect x="72" y="370" width="640" height="666" rx="28" fill="#FFFDF8" fill-opacity="0.9" stroke="#D8C8C5" stroke-width="2" filter="url(#shadow)"/>
  <text x="108" y="440" font-family="${sans}" font-size="37" font-weight="700" fill="#8E3D50">Q1</text>
  <text x="190" y="440" font-family="${sans}" font-size="35" font-weight="700" fill="#251F22">最近的冷淡更像哪一种？</text>

  <text x="112" y="590" font-family="${sans}" font-size="39" font-weight="700" fill="#8E3D50">A</text>
  <text x="172" y="590" font-family="${sans}" font-size="29" fill="#30282A">双方都忙，但感情和关心还在</text>

  <text x="112" y="710" font-family="${sans}" font-size="39" font-weight="700" fill="#8E3D50">B</text>
  <text x="172" y="710" font-family="${sans}" font-size="29" fill="#30282A">联系变少，还能坦白讨论原因</text>

  <text x="112" y="830" font-family="${sans}" font-size="39" font-weight="700" fill="#8E3D50">C</text>
  <text x="172" y="830" font-family="${sans}" font-size="29" fill="#30282A">
    <tspan x="172" dy="0">只有我在努力靠近</tspan>
    <tspan x="172" dy="44">对方一直回避</tspan>
  </text>

  <text x="112" y="968" font-family="${sans}" font-size="39" font-weight="700" fill="#8E3D50">D</text>
  <text x="172" y="968" font-family="${sans}" font-size="29" fill="#30282A">
    <tspan x="172" dy="0">长期失联、敷衍</tspan>
    <tspan x="172" dy="44">像已经退出关系</tspan>
  </text>

  <text x="84" y="1360" font-family="${sans}" font-size="25" fill="#6E6467">按最近三个月的真实相处选 · 记下字母</text>
</svg>`;

await sharp(source)
  .resize(W, H, { fit: "cover" })
  .composite([{ input: Buffer.from(overlay) }])
  .png({ compressionLevel: 9 })
  .toFile(output);

console.log(`Generated ${output}`);
