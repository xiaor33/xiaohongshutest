import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const out = path.resolve("public/assets");
const W = 1086;
const H = 1448;
const bg = "#F7F5F0";
const ink = "#171717";
const red = "#A43E31";
const gray = "#77736D";
const font = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";

function esc(s) {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function textBlock(lines, x, y, size, opts = {}) {
  const { color = ink, weight = 400, gap = 1.45, anchor = "start" } = opts;
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${lines
    .map((line, i) => `<tspan x="${x}" dy="${i ? size * gap : 0}">${esc(line)}</tspan>`)
    .join("")}</text>`;
}

function option(letter, lines, y) {
  return [
    `<text x="104" y="${y}" font-family="${font}" font-size="52" font-weight="700" fill="${red}">${letter}</text>`,
    textBlock(lines, 178, y, 33, { gap: 1.45 }),
  ].join("");
}

function base(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="100%" height="100%" fill="${bg}"/>
  ${content}
  </svg>`;
}

async function write(name, svg) {
  await sharp(Buffer.from(svg)).png().toFile(path.join(out, name));
}

await write(
  "note-06-company-size-q1.png",
  base(`
    ${textBlock(["5道题，看你更适合大公司，", "还是小团队"], 96, 170, 58, { weight: 700, gap: 1.5 })}
    <rect x="96" y="330" width="72" height="6" rx="3" fill="${red}"/>
    ${textBlock(["凭第一感觉选，记下字母"], 96, 410, 34)}
    ${textBlock(["Q1"], 96, 590, 49, { color: red, weight: 700 })}
    ${textBlock(["接到一个你没做过的新项目，", "你更希望？"], 185, 590, 37, { weight: 600, gap: 1.45 })}
    ${option("A", ["有清晰流程和成熟案例可以参考"], 765)}
    ${option("B", ["有专业同事各自负责擅长的部分"], 895)}
    ${option("C", ["让我自己决定怎么做，只看最终结果"], 1025)}
    ${option("D", ["先快速做起来，边试边调整方向"], 1155)}
  `),
);

await write(
  "note-06-company-size-q2.png",
  base(`
    ${textBlock(["Q2"], 96, 180, 49, { color: red, weight: 700 })}
    ${textBlock(["工作中哪种情况，", "最容易让你难受？"], 185, 180, 43, { weight: 700, gap: 1.45 })}
    <line x1="96" y1="335" x2="990" y2="335" stroke="#D8D3CB" stroke-width="2"/>
    ${option("A", ["规则总在变化，", "不知道怎样才算做好"], 475)}
    ${option("B", ["什么都要做，", "但很难积累真正的专业能力"], 690)}
    ${option("C", ["每件小事都要层层汇报，", "几乎没有决定权"], 905)}
    ${option("D", ["流程太慢，", "一个想法要等很久才能落地"], 1120)}
  `),
);

await write(
  "note-06-company-size-q3.png",
  base(`
    ${textBlock(["Q3"], 96, 180, 49, { color: red, weight: 700 })}
    ${textBlock(["如果两个机会工资相近，", "你更容易选择？"], 185, 180, 43, { weight: 700, gap: 1.45 })}
    <line x1="96" y1="335" x2="990" y2="335" stroke="#D8D3CB" stroke-width="2"/>
    ${option("A", ["路径清楚、福利稳定、", "风险较低的岗位"], 475)}
    ${option("B", ["能接触成熟资源和优秀同行的平台"], 690)}
    ${option("C", ["能独立负责一块业务、", "成果属于自己的岗位"], 880)}
    ${option("D", ["业务变化快、短时间可以", "学很多东西的团队"], 1095)}
  `),
);

await write(
  "note-06-company-size-q4-q5.png",
  base(`
    ${textBlock(["Q4"], 96, 135, 43, { color: red, weight: 700 })}
    ${textBlock(["领导交给你一件重要任务，你最期待他说？"], 178, 135, 32, { weight: 700 })}
    ${option("A", ["这是标准和边界，你按流程推进"], 255)}
    ${option("B", ["需要哪些资源和协作，我来帮你协调"], 355)}
    ${option("C", ["这件事由你负责，方案和节奏你决定"], 455)}
    ${option("D", ["先做出第一版，遇到问题马上调整"], 555)}
    <line x1="96" y1="655" x2="990" y2="655" stroke="#D8D3CB" stroke-width="2"/>
    ${textBlock(["Q5"], 96, 760, 43, { color: red, weight: 700 })}
    ${textBlock(["你现在最想从下一份工作里得到什么？"], 178, 760, 32, { weight: 700 })}
    ${option("A", ["更稳定、更可预期的生活"], 885)}
    ${option("B", ["更好的平台和专业积累"], 985)}
    ${option("C", ["更强的掌控感和存在感"], 1085)}
    ${option("D", ["更快的成长和更多可能性"], 1185)}
  `),
);

await write(
  "note-06-company-size-submit.png",
  base(`
    ${textBlock(["把5个答案按顺序连起来"], 96, 155, 48, { weight: 700 })}
    ${textBlock(["例如：ABCDA"], 96, 235, 34, { color: gray })}
    <rect x="96" y="330" width="894" height="590" rx="28" fill="#EEEAE2" stroke="#D8D1C7" stroke-width="2"/>
    ${textBlock(["你更需要怎样的工作环境？"], 145, 415, 35, { weight: 700 })}
    <rect x="145" y="485" width="340" height="90" rx="18" fill="#E3DED5"/>
    <rect x="600" y="485" width="250" height="90" rx="18" fill="#DED8CF"/>
    <rect x="145" y="625" width="570" height="24" rx="12" fill="#D1CBC2"/>
    <rect x="145" y="680" width="700" height="24" rx="12" fill="#D1CBC2"/>
    <rect x="145" y="735" width="490" height="24" rx="12" fill="#D1CBC2"/>
    ${textBlock(["平台资源", "专业分工", "自主掌控", "成长速度"], 870, 515, 27, { color: red, weight: 700, anchor: "end", gap: 2.3 })}
    ${textBlock(["如果你发现自己纠结的不只是公司大小，", "下方有28题完整版，可以继续看看", "真正卡住你的是什么。"], 96, 1040, 38, { weight: 600, gap: 1.55 })}
    ${textBlock(["四维职场画像 · 30天行动路线"], 96, 1285, 30, { color: gray })}
  `),
);

const names = [
  "note-06-company-size-q1.png",
  "note-06-company-size-q2.png",
  "note-06-company-size-q3.png",
  "note-06-company-size-q4-q5.png",
  "note-06-company-size-submit.png",
];
const thumbs = await Promise.all(names.map((name) => sharp(path.join(out, name)).resize(326, 434).toBuffer()));
await sharp({
  create: { width: 1030, height: 948, channels: 3, background: "#E8E5DE" },
})
  .composite(
    thumbs.map((input, i) => ({
      input,
      left: 20 + (i % 3) * 336,
      top: 20 + Math.floor(i / 3) * 454,
    })),
  )
  .png()
  .toFile(path.resolve("image-cards/note-06-contact-sheet.png"));
