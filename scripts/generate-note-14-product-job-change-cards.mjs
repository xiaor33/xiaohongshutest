import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const assetOut = path.resolve("public/assets");
const contactOut = path.resolve("image-cards");
fs.mkdirSync(assetOut, { recursive: true });
fs.mkdirSync(contactOut, { recursive: true });

const W = 1086;
const H = 1448;
const bg = "#F6F2EA";
const panel = "#FFFDF8";
const ink = "#181411";
const muted = "#746B61";
const line = "#DCCFBD";
const red = "#9E3D31";
const green = "#3F6752";
const gold = "#C5A15D";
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

function option(letter, lines, y, tint = red) {
  return `
    <circle cx="124" cy="${y - 17}" r="38" fill="#FBF4EA" stroke="${tint}" stroke-width="3"/>
    <text x="124" y="${y}" font-family="${font}" font-size="39" font-weight="900" fill="${tint}" text-anchor="middle">${letter}</text>
    ${text(lines, 188, y - 8, 34, { weight: 600, gap: 1.42 })}
  `;
}

function shell(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#FBF7EF"/>
        <stop offset="1" stop-color="#ECE0D0"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#bg)"/>
    <circle cx="962" cy="106" r="222" fill="#E8D1B4" opacity="0.48"/>
    <circle cx="92" cy="1338" r="230" fill="#EADCC9" opacity="0.54"/>
    <rect x="54" y="54" width="978" height="1340" rx="46" fill="none" stroke="${line}" stroke-width="2"/>
    ${content}
  </svg>`;
}

async function write(name, svg) {
  await sharp(Buffer.from(svg)).png().toFile(path.join(assetOut, name));
}

await write(
  "note-14-product-job-change-q1.png",
  shell(`
    <rect x="86" y="96" width="914" height="274" rx="36" fill="${panel}" opacity="0.84"/>
    ${text(["5道题，看你现在", "适不适合跳槽"], 116, 178, 70, { weight: 900, gap: 1.22 })}
    <rect x="116" y="326" width="160" height="8" rx="4" fill="${red}"/>
    ${text(["不是劝你裸辞，是帮你分清：该动，还是先修。"], 116, 438, 33, { color: muted, weight: 650 })}
    ${text(["Q1"], 96, 610, 50, { color: red, weight: 900 })}
    ${text(["你认真想离开这份工作，", "持续多久了？"], 186, 610, 42, { weight: 850, gap: 1.38 })}
    ${option("A", ["这几天突然冒出来的，情绪过去可能就好了"], 800)}
    ${option("B", ["一两个月了，时好时坏，会反复想"], 940)}
    ${option("C", ["半年以上，已经不是偶尔烦一下"], 1080, green)}
    ${option("D", ["很久了，而且越来越确定自己待不下去"], 1220, green)}
  `),
);

await write(
  "note-14-product-job-change-q2.png",
  shell(`
    ${text(["Q2"], 96, 176, 50, { color: red, weight: 900 })}
    ${text(["如果只换主管、团队或职责，", "你会怎么样？"], 186, 176, 48, { weight: 900, gap: 1.32 })}
    <line x1="96" y1="344" x2="990" y2="344" stroke="${line}" stroke-width="2"/>
    ${option("A", ["大概率就不想跳了，核心矛盾能被解决"], 510)}
    ${option("B", ["会好很多，至少能缓过来"], 682)}
    ${option("C", ["只能改善一小部分，问题还是会回来"], 854, green)}
    ${option("D", ["完全没用，我想换的是整个环境"], 1026, green)}
    ${text(["这一题看的是：你该换公司，还是先换位置。"], 96, 1260, 34, { color: muted, weight: 700 })}
  `),
);

await write(
  "note-14-product-job-change-q3.png",
  shell(`
    ${text(["Q3"], 96, 176, 50, { color: red, weight: 900 })}
    ${text(["现在这份工作，", "还在给你积累什么？"], 186, 176, 48, { weight: 900, gap: 1.32 })}
    <line x1="96" y1="344" x2="990" y2="344" stroke="${line}" stroke-width="2"/>
    ${option("A", ["能力、资源和履历都还在明显变厚"], 510)}
    ${option("B", ["还有一些值得留下的东西，但不算多"], 682)}
    ${option("C", ["主要只剩一份工资，成长感很弱"], 854, green)}
    ${option("D", ["不但没积累，还在持续消耗状态和自信"], 1026, green)}
    ${text(["如果一份工作只剩工资，问题就不是“忍不忍”，", "而是要不要给自己设一个清晰的观察期限。"], 96, 1208, 32, { color: muted, weight: 650, gap: 1.48 })}
  `),
);

await write(
  "note-14-product-job-change-q4-q5.png",
  shell(`
    ${text(["Q4"], 96, 136, 43, { color: red, weight: 900 })}
    ${text(["如果下个月离开，你现在准备得怎么样？"], 178, 136, 33, { weight: 850 })}
    ${option("A", ["资金、简历、方向和机会都准备好了"], 260)}
    ${option("B", ["有一点缓冲，也有大致方向"], 376)}
    ${option("C", ["只有想法，现实准备很少"], 492, green)}
    ${option("D", ["什么都没准备，只想马上逃开"], 608, green)}
    <line x1="96" y1="706" x2="990" y2="706" stroke="${line}" stroke-width="2"/>
    ${text(["Q5"], 96, 812, 43, { color: red, weight: 900 })}
    ${text(["如果再留 30 天，你最可能怎样？"], 178, 812, 33, { weight: 850 })}
    ${option("A", ["能修复关键问题，状态会慢慢回来"], 940)}
    ${option("B", ["可以观察，但需要明确期限和条件"], 1056)}
    ${option("C", ["状态大概率不会有明显变化"], 1172, green)}
    ${option("D", ["只会越来越累，更难行动"], 1288, green)}
  `),
);

await write(
  "note-14-product-job-change-submit.png",
  shell(`
    ${text(["把 5 位答案连起来"], 96, 160, 58, { weight: 900 })}
    ${text(["比如：BCDCA"], 96, 244, 38, { color: muted, weight: 700 })}
    <rect x="96" y="346" width="894" height="530" rx="38" fill="${panel}" opacity="0.86" stroke="${line}" stroke-width="2"/>
    ${text(["你的下一步更像哪一种？"], 146, 430, 42, { weight: 900 })}
    <rect x="146" y="526" width="336" height="96" rx="24" fill="#EFE1CF" stroke="${red}" stroke-width="2"/>
    ${text(["先修复观察"], 204, 586, 38, { weight: 900, color: red })}
    <rect x="604" y="526" width="336" height="96" rx="24" fill="#E8F0EA" stroke="${green}" stroke-width="2"/>
    ${text(["准备换环境"], 654, 586, 38, { weight: 900, color: green })}
    <rect x="146" y="706" width="210" height="20" rx="10" fill="${gold}" opacity="0.72"/>
    <rect x="386" y="706" width="442" height="20" rx="10" fill="#CDBCA6" opacity="0.7"/>
    <rect x="146" y="766" width="682" height="20" rx="10" fill="#CDBCA6" opacity="0.7"/>
    ${text(["评论区留下你的 5 位答案。", "我想看大家是卡在不敢走，还是还没准备好。"], 96, 1018, 43, { weight: 900, gap: 1.48 })}
    ${text(["如果你想看完整判断，", "28 题「工作环境适配测试」已经上架：", "看你更适合稳定积累、内部转向、先恢复，还是准备换环境。"], 96, 1210, 32, { color: muted, weight: 650, gap: 1.5 })}
  `),
);

const names = [
  "note-14-product-job-change-q1.png",
  "note-14-product-job-change-q2.png",
  "note-14-product-job-change-q3.png",
  "note-14-product-job-change-q4-q5.png",
  "note-14-product-job-change-submit.png",
];

const thumbs = await Promise.all(
  names.map((name) => sharp(path.join(assetOut, name)).resize(326, 434).toBuffer()),
);

await sharp({
  create: { width: 1030, height: 948, channels: 3, background: "#E7DED1" },
})
  .composite(
    thumbs.map((input, index) => ({
      input,
      left: 20 + (index % 3) * 336,
      top: 20 + Math.floor(index / 3) * 454,
    })),
  )
  .png()
  .toFile(path.join(contactOut, "note-14-product-job-change-contact-sheet.png"));

