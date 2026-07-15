import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { relationshipValidationNotes } from "../content/relationship-validation-notes.js";

const W = 1086;
const H = 1448;
const bg = "#F8F5F3";
const ink = "#211D1F";
const accent = "#9B4152";
const muted = "#786C70";
const rule = "#DED5D8";
const font = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";
const assetDir = path.resolve("public/assets/relationship-validation");
const cardDir = path.resolve("image-cards/relationship-validation");

const esc = (value) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const wrap = (value, max = 16) => {
  const chars = [...value];
  const lines = [];
  while (chars.length) lines.push(chars.splice(0, max).join(""));
  return lines;
};
const text = (lines, x, y, size, opts = {}) => {
  const { color = ink, weight = 400, gap = 1.45, anchor = "start" } = opts;
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${lines
    .map(
      (line, index) =>
        `<tspan x="${x}" dy="${index ? size * gap : 0}">${esc(line)}</tspan>`,
    )
    .join("")}</text>`;
};
const option = (letter, label, y, size = 31) =>
  `<text x="104" y="${y}" font-family="${font}" font-size="47" font-weight="700" fill="${accent}">${letter}</text>${text(
    wrap(label, 19),
    176,
    y,
    size,
    { gap: 1.4 },
  )}`;
const base = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="${bg}"/>${body}</svg>`;
const questionCard = (note, index) => {
  const item = note.questions[index];
  return base(`
    ${text([`Q${index + 1}`], 96, 145, 47, { color: accent, weight: 700 })}
    ${text(wrap(item.prompt, 15), 190, 145, 39, { weight: 700, gap: 1.45 })}
    <line x1="96" y1="330" x2="990" y2="330" stroke="${rule}" stroke-width="2"/>
    ${item.options.map((label, optionIndex) => option(String.fromCharCode(65 + optionIndex), label, 485 + optionIndex * 175)).join("")}
    ${text(["凭第一感觉选，记下字母"], 96, 1320, 28, { color: muted })}
  `);
};
const firstCard = (note) => {
  const item = note.questions[0];
  const title = note.title.replace(/^5道题，看/, "");
  return base(`
    ${text(["5道题，看"], 96, 115, 30, { color: accent, weight: 700 })}
    ${text(wrap(title, 13), 96, 190, 59, { weight: 700, gap: 1.4 })}
    <rect x="96" y="390" width="72" height="6" rx="3" fill="${accent}"/>
    ${text(["按最近三个月的真实相处选"], 96, 465, 30, { color: muted })}
    ${text(["Q1"], 96, 610, 45, { color: accent, weight: 700 })}
    ${text(wrap(item.prompt, 15), 185, 610, 36, { weight: 700, gap: 1.4 })}
    ${item.options.map((label, optionIndex) => option(String.fromCharCode(65 + optionIndex), label, 795 + optionIndex * 125, 28)).join("")}
  `);
};
const doubleCard = (note) => {
  const renderCompact = (item, index, top) => `
    ${text([`Q${index + 1}`], 96, top, 41, { color: accent, weight: 700 })}
    ${text(wrap(item.prompt, 19), 175, top, 31, { weight: 700, gap: 1.35 })}
    ${item.options
      .map(
        (label, optionIndex) =>
          `<text x="110" y="${top + 150 + optionIndex * 79}" font-family="${font}" font-size="34" font-weight="700" fill="${accent}">${String.fromCharCode(65 + optionIndex)}</text>${text(wrap(label, 25), 165, top + 150 + optionIndex * 79, 25, { gap: 1.3 })}`,
      )
      .join("")}`;
  return base(`
    ${renderCompact(note.questions[3], 3, 115)}
    <line x1="96" y1="700" x2="990" y2="700" stroke="${rule}" stroke-width="2"/>
    ${renderCompact(note.questions[4], 4, 800)}
  `);
};
const responseCard = (note) =>
  base(`
    ${text(["把5个答案", "按顺序连起来"], 96, 185, 60, { weight: 700, gap: 1.45 })}
    ${text(["例如：ABCDA"], 96, 390, 34, { color: muted })}
    <rect x="96" y="500" width="894" height="390" rx="30" fill="#EFE7EA"/>
    ${text(["你更靠近标题的哪一边？"], 145, 600, 39, { weight: 700 })}
    ${text(["留下答案串，或说说你最纠结的那一题。", "这5题只帮助你观察，不替你作出决定。"], 145, 710, 30, { gap: 1.65 })}
    ${text([note.group], 96, 1080, 32, { color: accent, weight: 700 })}
    ${text(["测试阶段 · 不关联商品"], 96, 1160, 28, { color: muted })}
  `);

await mkdir(assetDir, { recursive: true });
await mkdir(cardDir, { recursive: true });

for (const note of relationshipValidationNotes) {
  const prefix = `relationship-note-${note.id}`;
  const assets = [
    [`${prefix}-q1.png`, firstCard(note)],
    [`${prefix}-q2.png`, questionCard(note, 1)],
    [`${prefix}-q3.png`, questionCard(note, 2)],
    [`${prefix}-q4-q5.png`, doubleCard(note)],
    [`${prefix}-response.png`, responseCard(note)],
  ];
  await Promise.all(
    assets.map(([name, svg]) =>
      sharp(Buffer.from(svg)).png().toFile(path.join(assetDir, name)),
    ),
  );

  const publishDir = path.resolve("publish", prefix);
  await mkdir(publishDir, { recursive: true });
  const body = [
    note.title.replace(/^5道题，看/, ""),
    "",
    "有些选择不是立刻做决定，而是先看清自己正在经历什么。",
    "",
    "按最近三个月的真实相处完成5道题，把答案按顺序连起来。",
    "",
    "可以在评论区留下答案串，也可以只说最让你纠结的那一题。",
    "",
    "这是一份轻量观察题，不判断对方人格，也不替你决定继续或离开。",
    "",
    "#恋爱关系 #情感测试 #关系模式 #女性成长 #亲密关系",
  ].join("\n");
  const readme = [
    `# 关系测试笔记 ${note.id}`,
    "",
    `- 母题：${note.group}`,
    `- 标题：${note.title}`,
    "- 本篇处于选题验证阶段，不关联任何商品。",
    "- 发布后满72小时再统计有效作答。",
    "",
    "## 图片顺序",
    "",
    ...assets.map(
      ([name], index) =>
        `${index + 1}. \`public/assets/relationship-validation/${name}\``,
    ),
    "",
    "## 置顶评论",
    "",
    "> 留下5位答案串就好。如果愿意，也可以说说哪一题最像你现在的关系。",
  ].join("\n");
  await Promise.all([
    writeFile(path.join(publishDir, "title.txt"), `${note.title}\n`, "utf8"),
    writeFile(path.join(publishDir, "content.txt"), `${body}\n`, "utf8"),
    writeFile(path.join(publishDir, "README.md"), `${readme}\n`, "utf8"),
  ]);

  const thumbs = await Promise.all(
    assets.map(([name]) =>
      sharp(path.join(assetDir, name)).resize(326, 434).toBuffer(),
    ),
  );
  await sharp({
    create: {
      width: 1030,
      height: 948,
      channels: 3,
      background: "#EAE4E5",
    },
  })
    .composite(
      thumbs.map((input, index) => ({
        input,
        left: 20 + (index % 3) * 336,
        top: 20 + Math.floor(index / 3) * 454,
      })),
    )
    .png()
    .toFile(path.join(cardDir, `${prefix}-contact-sheet.png`));
}

console.log(`Generated ${relationshipValidationNotes.length} relationship note packages.`);
