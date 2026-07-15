import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const source = path.join(
  root,
  "public",
  "assets",
  "relationship-validation",
  "relationship-note-02-cover-art-source.png",
);
const output = path.join(
  root,
  "public",
  "assets",
  "relationship-validation",
  "relationship-note-02-q1-aesthetic.png",
);

const W = 1086;
const H = 1448;
const serif = "'Songti SC','STSong','Noto Serif CJK SC',serif";
const sans = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";

const overlay = `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="none"/>
  <text x="84" y="88" font-family="${sans}" font-size="29" font-weight="700" fill="#9B4152">5道题，看</text>
  <text x="82" y="175" font-family="${serif}" font-size="64" font-weight="700" fill="#271F21">
    <tspan x="82" dy="0">该再给他一次机会</tspan>
    <tspan x="82" dy="86">还是转身</tspan>
  </text>
  <line x1="84" y1="312" x2="260" y2="312" stroke="#B98A55" stroke-width="3"/>

  <rect x="72" y="370" width="610" height="650" rx="26" fill="#FFFDF8" fill-opacity="0.88" stroke="#D9C9C4" stroke-width="2"/>
  <text x="108" y="440" font-family="${sans}" font-size="37" font-weight="700" fill="#A54053">Q1</text>
  <text x="190" y="440" font-family="${sans}" font-size="34" font-weight="700" fill="#271F21">
    <tspan x="190" dy="0">他说“再给我一次机会”时，</tspan>
    <tspan x="190" dy="51">你最真实的反应是？</tspan>
  </text>

  <text x="112" y="600" font-family="${sans}" font-size="39" font-weight="700" fill="#A54053">A</text>
  <text x="172" y="600" font-family="${sans}" font-size="28" fill="#30282A">愿意，因为这次看到了具体行动</text>
  <text x="112" y="710" font-family="${sans}" font-size="39" font-weight="700" fill="#A54053">B</text>
  <text x="172" y="710" font-family="${sans}" font-size="28" fill="#30282A">有期待，但也怕再次失望</text>
  <text x="112" y="820" font-family="${sans}" font-size="39" font-weight="700" fill="#A54053">C</text>
  <text x="172" y="820" font-family="${sans}" font-size="28" fill="#30282A">已经很难相信，只是不忍拒绝</text>
  <text x="112" y="930" font-family="${sans}" font-size="39" font-weight="700" fill="#A54053">D</text>
  <text x="172" y="930" font-family="${sans}" font-size="28" fill="#30282A">只想结束，不想再经历一遍</text>

  <text x="84" y="1360" font-family="${sans}" font-size="25" fill="#75686B">按最近三个月的真实相处选 · 记下字母</text>
</svg>`;

await sharp(source)
  .resize(W, H, { fit: "cover" })
  .composite([{ input: Buffer.from(overlay) }])
  .png({ compressionLevel: 9 })
  .toFile(output);

console.log(`Generated ${output}`);
