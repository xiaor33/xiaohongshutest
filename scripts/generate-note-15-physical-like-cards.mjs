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
const bg2 = "#F2E7E1";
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
  "relationship-note-15-physical-like-q1.png",
  shell(`
    <rect x="86" y="96" width="914" height="292" rx="38" fill="${panel}" opacity="0.86"/>
    ${text(["5道题，看你是不是", "生理性喜欢他"], 116, 178, 68, { weight: 900, gap: 1.22 })}
    <rect x="116" y="336" width="160" height="8" rx="4" fill="${rose}"/>
    ${text(["不是问他条件好不好，是看你的身体有没有想靠近。"], 116, 456, 33, { color: muted, weight: 650 })}
    ${text(["Q1"], 96, 622, 50, { color: rose, weight: 900 })}
    ${text(["他坐得离你近一点时，", "你的第一反应更像："], 186, 622, 42, { weight: 850, gap: 1.38 })}
    ${option("A", ["身体是放松的，甚至会想再靠近一点"], 812)}
    ${option("B", ["会紧张，但那种紧张是开心的"], 952)}
    ${option("C", ["觉得应该接受，但身体没有太多反应"], 1092, plum)}
    ${option("D", ["会僵住，或者下意识想拉开距离"], 1232, plum)}
  `),
);

await write(
  "relationship-note-15-physical-like-q2.png",
  shell(`
    ${text(["Q2"], 96, 176, 50, { color: rose, weight: 900 })}
    ${text(["见面前想到他，", "你更常出现的是："], 186, 176, 48, { weight: 900, gap: 1.32 })}
    <line x1="96" y1="344" x2="990" y2="344" stroke="${line}" stroke-width="2"/>
    ${option("A", ["会期待，甚至想让自己看起来更好一点"], 510)}
    ${option("B", ["见到会开心，心情会被他带起来"], 682)}
    ${option("C", ["不抗拒，但也没有明显期待"], 854, plum)}
    ${option("D", ["常常想拖延，或者找理由取消"], 1026, plum)}
    ${text(["喜欢有时候不是脑子先说服你，", "而是身体先给了一个方向。"], 96, 1215, 34, { color: muted, weight: 700, gap: 1.45 })}
  `),
);

await write(
  "relationship-note-15-physical-like-q3.png",
  shell(`
    ${text(["Q3"], 96, 176, 50, { color: rose, weight: 900 })}
    ${text(["他的声音、气味、小动作，", "你会怎么感受？"], 186, 176, 48, { weight: 900, gap: 1.32 })}
    <line x1="96" y1="344" x2="990" y2="344" stroke="${line}" stroke-width="2"/>
    ${option("A", ["会记住一些很具体的小细节，而且觉得可爱"], 510)}
    ${option("B", ["偶尔会被某个动作或语气戳到"], 682)}
    ${option("C", ["客观觉得人不错，但身体记不住这些细节"], 854, plum)}
    ${option("D", ["越接触越容易放大缺点，甚至觉得别扭"], 1026, plum)}
    ${text(["这一题不是迷信感觉，", "而是看你有没有自然的身体吸引。"], 96, 1215, 34, { color: muted, weight: 700, gap: 1.45 })}
  `),
);

await write(
  "relationship-note-15-physical-like-q4-q5.png",
  shell(`
    ${text(["Q4"], 96, 136, 43, { color: rose, weight: 900 })}
    ${text(["想象你们稳定在一起，你身体里的感觉是？"], 178, 136, 33, { weight: 850 })}
    ${option("A", ["亲密是自然的，想到会有一点甜"], 260)}
    ${option("B", ["需要慢慢进入，但不是排斥"], 376)}
    ${option("C", ["觉得合适，但更像在做理性判断"], 492, plum)}
    ${option("D", ["有压力，甚至会有点想逃"], 608, plum)}
    <line x1="96" y1="706" x2="990" y2="706" stroke="${line}" stroke-width="2"/>
    ${text(["Q5"], 96, 812, 43, { color: rose, weight: 900 })}
    ${text(["你现在最想继续靠近他的原因是？"], 178, 812, 33, { weight: 850 })}
    ${option("A", ["就是想见他，想和他待在一起"], 940)}
    ${option("B", ["相处舒服，靠近他时自己会变柔软"], 1056)}
    ${option("C", ["他条件合适，也确实对我不错"], 1172, plum)}
    ${option("D", ["怕错过，怕以后遇不到更好的"], 1288, plum)}
  `),
);

await write(
  "relationship-note-15-physical-like-response.png",
  shell(`
    ${text(["把 5 位答案连起来"], 96, 160, 58, { weight: 900 })}
    ${text(["比如：ABCBA"], 96, 244, 38, { color: muted, weight: 700 })}
    <rect x="96" y="346" width="894" height="570" rx="38" fill="${panel}" opacity="0.86" stroke="${line}" stroke-width="2"/>
    ${text(["大致看法"], 146, 430, 42, { weight: 900 })}
    <rect x="146" y="516" width="740" height="22" rx="11" fill="${taupe}" opacity="0.7"/>
    ${text(["A/B 多：身体有在靠近"], 146, 596, 36, { weight: 850, color: rose })}
    ${text(["不是只觉得他好，而是你会自然期待他。"], 146, 654, 30, { color: muted, weight: 600 })}
    ${text(["C 多：更偏理性合适"], 146, 740, 36, { weight: 850, color: plum })}
    ${text(["他可能不错，但你还没被身体层面打动。"], 146, 798, 30, { color: muted, weight: 600 })}
    ${text(["D 多：身体可能在后退"], 146, 884, 36, { weight: 850, color: plum })}
    ${text(["先别急着说服自己，身体的抗拒也值得听见。"], 146, 942, 30, { color: muted, weight: 600 })}
    ${text(["评论区留下你的 5 位答案。", "我想看大家是“身体先喜欢”，还是“脑子觉得合适”。"], 96, 1082, 42, { weight: 900, gap: 1.48 })}
    ${text(["这不是让你立刻分开或确定关系，", "只是帮你分清：你是在靠近他，还是在说服自己靠近他。"], 96, 1260, 32, { color: muted, weight: 650, gap: 1.5 })}
  `),
);

const names = [
  "relationship-note-15-physical-like-q1.png",
  "relationship-note-15-physical-like-q2.png",
  "relationship-note-15-physical-like-q3.png",
  "relationship-note-15-physical-like-q4-q5.png",
  "relationship-note-15-physical-like-response.png",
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
  .toFile(path.join(contactOut, "relationship-note-15-contact-sheet.png"));

