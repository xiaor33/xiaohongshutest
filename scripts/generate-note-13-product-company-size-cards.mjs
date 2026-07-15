import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const assetOut = path.resolve("public/assets");
const contactOut = path.resolve("image-cards");
fs.mkdirSync(assetOut, { recursive: true });
fs.mkdirSync(contactOut, { recursive: true });

const W = 1086;
const H = 1448;
const bg = "#F7F3EA";
const card = "#FFFDF8";
const ink = "#181411";
const muted = "#746B61";
const line = "#DDD0BE";
const red = "#9E3D31";
const blue = "#304C64";
const ochre = "#C7A05A";
const font = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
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
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#FBF6ED"/>
        <stop offset="1" stop-color="#EFE3D3"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <circle cx="940" cy="130" r="210" fill="#E7D1B4" opacity="0.48"/>
    <circle cx="86" cy="1320" r="240" fill="#EBDCC6" opacity="0.52"/>
    <rect x="54" y="54" width="978" height="1340" rx="46" fill="none" stroke="${line}" stroke-width="2"/>
    ${content}
  </svg>`;
}

async function write(name, svg) {
  await sharp(Buffer.from(svg)).png().toFile(path.join(assetOut, name));
}

await write(
  "note-13-product-company-size-q1.png",
  shell(`
    <rect x="86" y="96" width="914" height="274" rx="36" fill="${card}" opacity="0.84"/>
    ${text(["5道题，看你适合", "大公司还是小团队"], 116, 178, 68, { weight: 900, gap: 1.22 })}
    <rect x="116" y="325" width="160" height="8" rx="4" fill="${red}"/>
    ${text(["别按理想选，按你最近一年的真实工作状态选。"], 116, 438, 33, { color: muted, weight: 600 })}
    ${text(["Q1"], 96, 610, 50, { color: red, weight: 900 })}
    ${text(["接到一个没做过的新任务，", "你最希望先拥有："], 186, 610, 42, { weight: 850, gap: 1.38 })}
    ${option("A", ["清晰流程、明确标准，知道做到什么程度算合格"], 800)}
    ${option("B", ["成熟资源和专业同事，遇到问题有人能托底"], 940)}
    ${option("C", ["一块能自己负责的业务，结果和节奏由我推进"], 1080, blue)}
    ${option("D", ["足够试错的空间，边做边改，快速跑出第一版"], 1220, blue)}
  `),
);

await write(
  "note-13-product-company-size-q2.png",
  shell(`
    ${text(["Q2"], 96, 176, 50, { color: red, weight: 900 })}
    ${text(["工作里，哪种状态最容易", "把你磨没电？"], 186, 176, 48, { weight: 900, gap: 1.32 })}
    <line x1="96" y1="344" x2="990" y2="344" stroke="${line}" stroke-width="2"/>
    ${option("A", ["规则天天变，没人说清楚标准，做完还要反复返工"], 510)}
    ${option("B", ["什么都要自己摸索，缺少专业反馈和同伴支持"], 682)}
    ${option("C", ["每个小决定都要等审批，自己的判断很难落地"], 854, blue)}
    ${option("D", ["流程太慢，一个想法要等很久才有机会试出来"], 1026, blue)}
    ${text(["这一题看的是：你更怕混乱，还是更怕被限制。"], 96, 1260, 34, { color: muted, weight: 700 })}
  `),
);

await write(
  "note-13-product-company-size-q3.png",
  shell(`
    ${text(["Q3"], 96, 176, 50, { color: red, weight: 900 })}
    ${text(["如果工资差不多，", "你更容易选："], 186, 176, 48, { weight: 900, gap: 1.32 })}
    <line x1="96" y1="344" x2="990" y2="344" stroke="${line}" stroke-width="2"/>
    ${option("A", ["路径清楚、福利稳定、风险更低的大平台"], 510)}
    ${option("B", ["分工成熟、同事专业，能积累方法论的平台"], 682)}
    ${option("C", ["能独立负责一块业务，成果更容易被看见的团队"], 854, blue)}
    ${option("D", ["变化快、机会多，能逼自己快速成长的团队"], 1026, blue)}
    ${text(["不是公司越大越好，也不是小团队一定自由。", "关键是你现在更需要稳定、资源、掌控感，还是成长速度。"], 96, 1208, 32, { color: muted, weight: 650, gap: 1.48 })}
  `),
);

await write(
  "note-13-product-company-size-q4-q5.png",
  shell(`
    ${text(["Q4"], 96, 136, 43, { color: red, weight: 900 })}
    ${text(["领导交给你一件重要任务，你最希望他怎么说？"], 178, 136, 33, { weight: 850 })}
    ${option("A", ["这是标准和边界，你按流程推进"], 260)}
    ${option("B", ["需要哪些资源，我帮你协调"], 376)}
    ${option("C", ["这件事你负责，方案和节奏你定"], 492, blue)}
    ${option("D", ["先做出第一版，遇到问题马上调整"], 608, blue)}
    <line x1="96" y1="706" x2="990" y2="706" stroke="${line}" stroke-width="2"/>
    ${text(["Q5"], 96, 812, 43, { color: red, weight: 900 })}
    ${text(["下一份工作，你最想换来的是什么？"], 178, 812, 33, { weight: 850 })}
    ${option("A", ["更稳定、更可预期的生活节奏"], 940)}
    ${option("B", ["更好的平台背书和专业积累"], 1056)}
    ${option("C", ["更强的掌控感、存在感和结果归属"], 1172, blue)}
    ${option("D", ["更快的成长速度和更多可能性"], 1288, blue)}
  `),
);

await write(
  "note-13-product-company-size-submit.png",
  shell(`
    ${text(["把 5 位答案连起来"], 96, 160, 58, { weight: 900 })}
    ${text(["比如：ABCDA"], 96, 244, 38, { color: muted, weight: 700 })}
    <rect x="96" y="346" width="894" height="530" rx="38" fill="${card}" opacity="0.86" stroke="${line}" stroke-width="2"/>
    ${text(["你的答案更偏向哪边？"], 146, 430, 42, { weight: 900 })}
    <rect x="146" y="526" width="336" height="96" rx="24" fill="#EFE1CF" stroke="${red}" stroke-width="2"/>
    ${text(["稳定平台"], 214, 586, 38, { weight: 900, color: red })}
    <rect x="604" y="526" width="336" height="96" rx="24" fill="#E8EEF1" stroke="${blue}" stroke-width="2"/>
    ${text(["小团队主力"], 654, 586, 38, { weight: 900, color: blue })}
    <rect x="146" y="706" width="190" height="20" rx="10" fill="${ochre}" opacity="0.72"/>
    <rect x="366" y="706" width="418" height="20" rx="10" fill="#CDBCA6" opacity="0.7"/>
    <rect x="146" y="766" width="694" height="20" rx="10" fill="#CDBCA6" opacity="0.7"/>
    ${text(["评论区留下你的 5 位答案。", "我想看大家更缺的是稳定，还是掌控感。"], 96, 1018, 43, { weight: 900, gap: 1.48 })}
    ${text(["如果你纠结的不只是公司大小，", "完整版 28 题「工作环境适配测试」已经上架：", "看你真正卡住的是环境、成长、消耗，还是变动准备。"], 96, 1210, 32, { color: muted, weight: 650, gap: 1.5 })}
  `),
);

const names = [
  "note-13-product-company-size-q1.png",
  "note-13-product-company-size-q2.png",
  "note-13-product-company-size-q3.png",
  "note-13-product-company-size-q4-q5.png",
  "note-13-product-company-size-submit.png",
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
  .toFile(path.join(contactOut, "note-13-product-company-size-contact-sheet.png"));

