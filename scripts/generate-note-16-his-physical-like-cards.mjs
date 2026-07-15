import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const assetOut = path.resolve("public/assets/relationship-validation");
const contactOut = path.resolve("image-cards/relationship-validation");
fs.mkdirSync(assetOut, { recursive: true });
fs.mkdirSync(contactOut, { recursive: true });

const W = 1086;
const H = 1448;
const bg1 = "#FFF4F2";
const bg2 = "#F2E6E1";
const panel = "#FFFDFC";
const ink = "#221817";
const muted = "#786766";
const line = "#E5D1CC";
const rose = "#B94B5E";
const plum = "#6F4A61";
const taupe = "#C9A59A";
const font = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";

function esc(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function text(lines, x, y, size, opts = {}) {
  const { color = ink, weight = 500, gap = 1.36, anchor = "start" } = opts;
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${lines
    .map((line, index) => `<tspan x="${x}" dy="${index ? size * gap : 0}">${esc(line)}</tspan>`)
    .join("")}</text>`;
}

function option(letter, lines, y, tint = rose) {
  return `
    <circle cx="124" cy="${y - 17}" r="38" fill="#FFF6F5" stroke="${tint}" stroke-width="3"/>
    <text x="124" y="${y}" font-family="${font}" font-size="39" font-weight="900" fill="${tint}" text-anchor="middle">${letter}</text>
    ${text(lines, 188, y - 8, 34, { weight: 600, gap: 1.42 })}
  `;
}

function shell(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${bg1}"/>
        <stop offset="1" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg)"/>
    <circle cx="950" cy="110" r="220" fill="#F1C8C5" opacity="0.42"/>
    <circle cx="88" cy="1336" r="238" fill="#E9D2CB" opacity="0.5"/>
    <rect x="54" y="54" width="978" height="1340" rx="46" fill="none" stroke="${line}" stroke-width="2"/>
    ${content}
  </svg>`;
}

async function write(name, svg) {
  await sharp(Buffer.from(svg)).png().toFile(path.join(assetOut, name));
}

await write(
  "relationship-note-16-his-physical-like-q1.png",
  shell(`
    <rect x="86" y="96" width="914" height="300" rx="38" fill="${panel}" opacity="0.86"/>
    ${text(["5道题，看他是不是也", "生理性喜欢你"], 116, 178, 66, { weight: 900, gap: 1.22 })}
    <rect x="116" y="338" width="160" height="8" rx="4" fill="${rose}"/>
    ${text(["不是看他说了什么，是看他靠近你时有没有身体反应。"], 116, 462, 32, { color: muted, weight: 650 })}
    ${text(["Q1"], 96, 628, 50, { color: rose, weight: 900 })}
    ${text(["你们坐得近一点时，", "他的状态更像："], 186, 628, 42, { weight: 850, gap: 1.38 })}
    ${option("A", ["身体是自然靠近的，不会刻意躲开"], 818)}
    ${option("B", ["会有点紧张，但眼神和动作没有退"], 958)}
    ${option("C", ["礼貌保持距离，像是怕你误会"], 1098, plum)}
    ${option("D", ["明显后退、僵住，或很快转移注意力"], 1238, plum)}
  `),
);

await write(
  "relationship-note-16-his-physical-like-q2.png",
  shell(`
    ${text(["Q2"], 96, 176, 50, { color: rose, weight: 900 })}
    ${text(["见到你时，他的细节", "更接近哪一种？"], 186, 176, 48, { weight: 900, gap: 1.32 })}
    <line x1="96" y1="344" x2="990" y2="344" stroke="${line}" stroke-width="2"/>
    ${option("A", ["会下意识整理自己，或者变得比平时更在意形象"], 510)}
    ${option("B", ["会笑，眼神停留比普通朋友久一点"], 682)}
    ${option("C", ["能正常聊天，但没有明显的身体信号"], 854, plum)}
    ${option("D", ["很少主动看你，互动像完成任务"], 1026, plum)}
    ${text(["生理性喜欢不一定很外放，", "但通常会从小动作里漏出来。"], 96, 1215, 34, { color: muted, weight: 700, gap: 1.45 })}
  `),
);

await write(
  "relationship-note-16-his-physical-like-q3.png",
  shell(`
    ${text(["Q3"], 96, 176, 50, { color: rose, weight: 900 })}
    ${text(["你们分别以后，", "他通常会怎么延续连接？"], 186, 176, 48, { weight: 900, gap: 1.32 })}
    <line x1="96" y1="344" x2="990" y2="344" stroke="${line}" stroke-width="2"/>
    ${option("A", ["会自然找你聊天，话题不一定重要但会想靠近"], 510)}
    ${option("B", ["偶尔主动，但节奏有点克制"], 682)}
    ${option("C", ["基本等你主动，他才回应"], 854, plum)}
    ${option("D", ["聊得很少，像没有什么想继续的冲动"], 1026, plum)}
    ${text(["这里看的是：他有没有主动延续靠近，", "而不是只在见面时气氛不错。"], 96, 1215, 34, { color: muted, weight: 700, gap: 1.45 })}
  `),
);

await write(
  "relationship-note-16-his-physical-like-q4-q5.png",
  shell(`
    ${text(["Q4"], 96, 136, 43, { color: rose, weight: 900 })}
    ${text(["你和别人互动时，他的反应更像？"], 178, 136, 33, { weight: 850 })}
    ${option("A", ["会在意，但表现得比较克制"], 260)}
    ${option("B", ["会多看几眼，或者之后试探你"], 376)}
    ${option("C", ["没什么反应，像普通朋友一样"], 492, plum)}
    ${option("D", ["完全不关心，也不会追问"], 608, plum)}
    <line x1="96" y1="706" x2="990" y2="706" stroke="${line}" stroke-width="2"/>
    ${text(["Q5"], 96, 812, 43, { color: rose, weight: 900 })}
    ${text(["你感受到的他，对你的靠近是？"], 178, 812, 33, { weight: 850 })}
    ${option("A", ["自然、有温度，不需要你一直推"], 940)}
    ${option("B", ["有好感，但他好像还在观察"], 1056)}
    ${option("C", ["更多是礼貌和合适感，不太像被吸引"], 1172, plum)}
    ${option("D", ["忽冷忽热，让你经常怀疑自己是不是想多了"], 1288, plum)}
  `),
);

await write(
  "relationship-note-16-his-physical-like-response.png",
  shell(`
    ${text(["把 5 位答案连起来"], 96, 160, 58, { weight: 900 })}
    ${text(["比如：ABBCA"], 96, 244, 38, { color: muted, weight: 700 })}
    <rect x="96" y="346" width="894" height="570" rx="38" fill="${panel}" opacity="0.86" stroke="${line}" stroke-width="2"/>
    ${text(["大致看法"], 146, 430, 42, { weight: 900 })}
    <rect x="146" y="516" width="740" height="22" rx="11" fill="${taupe}" opacity="0.7"/>
    ${text(["A/B 多：他有在靠近"], 146, 596, 36, { weight: 850, color: rose })}
    ${text(["不一定代表确定关系，但身体信号不是冷的。"], 146, 654, 30, { color: muted, weight: 600 })}
    ${text(["C 多：更像礼貌好感"], 146, 740, 36, { weight: 850, color: plum })}
    ${text(["相处不差，但吸引感可能还没明显发生。"], 146, 798, 30, { color: muted, weight: 600 })}
    ${text(["D 多：你可能在单向解读"], 146, 884, 36, { weight: 850, color: plum })}
    ${text(["别急着补脑他的喜欢，先看他的持续行动。"], 146, 942, 30, { color: muted, weight: 600 })}
    ${text(["评论区留下你的 5 位答案。", "我想看大家遇到的是“双向靠近”，还是“自己在猜”。"], 96, 1082, 42, { weight: 900, gap: 1.48 })}
    ${text(["这不是教你抓证据，", "只是帮你分清：他是在自然靠近，还是你在替他解释。"], 96, 1260, 32, { color: muted, weight: 650, gap: 1.5 })}
  `),
);

const names = [
  "relationship-note-16-his-physical-like-q1.png",
  "relationship-note-16-his-physical-like-q2.png",
  "relationship-note-16-his-physical-like-q3.png",
  "relationship-note-16-his-physical-like-q4-q5.png",
  "relationship-note-16-his-physical-like-response.png",
];

const thumbs = await Promise.all(
  names.map((name) => sharp(path.join(assetOut, name)).resize(326, 434).toBuffer()),
);

await sharp({
  create: { width: 1030, height: 948, channels: 3, background: "#E8DAD7" },
})
  .composite(
    thumbs.map((input, index) => ({
      input,
      left: 20 + (index % 3) * 336,
      top: 20 + Math.floor(index / 3) * 454,
    })),
  )
  .png()
  .toFile(path.join(contactOut, "relationship-note-16-contact-sheet.png"));

