import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const out = path.resolve("public/assets");
const contactOut = path.resolve("image-cards");
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(contactOut, { recursive: true });

const W = 1086;
const H = 1448;
const bg = "#F8F4EA";
const paper = "#EFE7DA";
const ink = "#171717";
const muted = "#756F66";
const line = "#D8CDBD";
const accent = "#9F3F32";
const deep = "#2F2B26";
const font = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";

function esc(s) {
  return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function textBlock(lines, x, y, size, opts = {}) {
  const { color = ink, weight = 400, gap = 1.45, anchor = "start" } = opts;
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${lines
    .map((item, i) => `<tspan x="${x}" dy="${i ? size * gap : 0}">${esc(item)}</tspan>`)
    .join("")}</text>`;
}

function option(letter, lines, y) {
  return `
    <circle cx="124" cy="${y - 16}" r="38" fill="#F5EFE5" stroke="${accent}" stroke-width="3"/>
    <text x="124" y="${y}" font-family="${font}" font-size="40" font-weight="800" fill="${accent}" text-anchor="middle">${letter}</text>
    ${textBlock(lines, 190, y - 8, 34, { weight: 500, gap: 1.42 })}
  `;
}

function shell(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <circle cx="980" cy="80" r="190" fill="#E8D8C5" opacity="0.55"/>
    <circle cx="90" cy="1360" r="210" fill="#E4D9CA" opacity="0.48"/>
    <rect x="54" y="54" width="978" height="1340" rx="44" fill="none" stroke="${line}" stroke-width="2"/>
    ${content}
  </svg>`;
}

async function write(name, svg) {
  await sharp(Buffer.from(svg)).png().toFile(path.join(out, name));
}

await write(
  "note-11-big-team-role-q1.png",
  shell(`
    ${textBlock(["5道题，大厂螺丝钉", "还是小团队主力？"], 96, 168, 64, { weight: 800, gap: 1.32, color: deep })}
    <rect x="96" y="346" width="88" height="7" rx="4" fill="${accent}"/>
    ${textBlock(["别按理想选，按你最近一年的真实工作状态选。"], 96, 424, 32, { color: muted })}
    ${textBlock(["Q1"], 96, 594, 50, { color: accent, weight: 800 })}
    ${textBlock(["接到一个没做过的新任务，", "你最希望先拥有："], 186, 594, 39, { weight: 700, gap: 1.42 })}
    ${option("A", ["清楚流程、明确边界，知道做到什么程度算合格"], 780)}
    ${option("B", ["成熟同事和平台资源，能让我少走很多弯路"], 920)}
    ${option("C", ["完整负责一块业务，方案和节奏由我来定"], 1060)}
    ${option("D", ["先跑起来的空间，边做边试、边错边改"], 1200)}
  `),
);

await write(
  "note-11-big-team-role-q2.png",
  shell(`
    ${textBlock(["Q2"], 96, 178, 50, { color: accent, weight: 800 })}
    ${textBlock(["工作里，哪种状态最容易", "把你磨没电？"], 186, 178, 46, { weight: 800, gap: 1.35 })}
    <line x1="96" y1="342" x2="990" y2="342" stroke="${line}" stroke-width="2"/>
    ${option("A", ["规则天天变，没人说清楚到底什么是标准"], 500)}
    ${option("B", ["什么都要自己摸索，没人能给我专业反馈"], 665)}
    ${option("C", ["每个小决定都要汇报，我没有一点掌控感"], 830)}
    ${option("D", ["流程太慢，一个想法要等很久才能落地"], 995)}
    ${textBlock(["这一题看的是：你怕混乱，还是怕被限制。"], 96, 1245, 32, { color: muted, weight: 600 })}
  `),
);

await write(
  "note-11-big-team-role-q3.png",
  shell(`
    ${textBlock(["Q3"], 96, 178, 50, { color: accent, weight: 800 })}
    ${textBlock(["如果工资差不多，", "你更容易选："], 186, 178, 46, { weight: 800, gap: 1.35 })}
    <line x1="96" y1="342" x2="990" y2="342" stroke="${line}" stroke-width="2"/>
    ${option("A", ["路径清楚、福利稳定、风险更低的大平台"], 500)}
    ${option("B", ["分工成熟、同事专业，能积累方法论的平台"], 665)}
    ${option("C", ["能独立负责一块业务，成果更容易被看见的团队"], 830)}
    ${option("D", ["变化快、机会多，能逼自己快速成长的团队"], 995)}
    ${textBlock(["不是公司越大越好，也不是小团队一定自由。", "关键是你现在最需要什么。"], 96, 1215, 32, { color: muted, weight: 600, gap: 1.5 })}
  `),
);

await write(
  "note-11-big-team-role-q4-q5.png",
  shell(`
    ${textBlock(["Q4"], 96, 138, 44, { color: accent, weight: 800 })}
    ${textBlock(["领导交给你一件重要任务，你最希望他怎么说？"], 178, 138, 33, { weight: 800 })}
    ${option("A", ["这是标准和边界，你按流程推进"], 260)}
    ${option("B", ["需要哪些资源和协作，我帮你协调"], 375)}
    ${option("C", ["这件事你负责，方案和节奏你决定"], 490)}
    ${option("D", ["先做出第一版，遇到问题马上调整"], 605)}
    <line x1="96" y1="704" x2="990" y2="704" stroke="${line}" stroke-width="2"/>
    ${textBlock(["Q5"], 96, 812, 44, { color: accent, weight: 800 })}
    ${textBlock(["你下一份工作最想换来的是什么？"], 178, 812, 33, { weight: 800 })}
    ${option("A", ["更稳定、更可预期的生活节奏"], 940)}
    ${option("B", ["更好的平台背书和专业积累"], 1055)}
    ${option("C", ["更强的掌控感、存在感和结果归属"], 1170)}
    ${option("D", ["更快的成长速度和更多可能性"], 1285)}
  `),
);

await write(
  "note-11-big-team-role-submit.png",
  shell(`
    ${textBlock(["把5个答案连起来"], 96, 158, 56, { weight: 800 })}
    ${textBlock(["比如：ABCDA"], 96, 240, 36, { color: muted, weight: 600 })}
    <rect x="96" y="340" width="894" height="560" rx="34" fill="${paper}" stroke="${line}" stroke-width="2"/>
    ${textBlock(["你到底适合哪种位置？"], 146, 424, 40, { weight: 800 })}
    <rect x="146" y="508" width="355" height="88" rx="20" fill="#DED2C1"/>
    ${textBlock(["大厂螺丝钉"], 178, 563, 34, { weight: 800, color: deep })}
    <rect x="586" y="508" width="354" height="88" rx="20" fill="#D7C6B2"/>
    ${textBlock(["小团队主力"], 618, 563, 34, { weight: 800, color: deep })}
    <rect x="146" y="680" width="700" height="24" rx="12" fill="#CDBFAE"/>
    <rect x="146" y="738" width="610" height="24" rx="12" fill="#CDBFAE"/>
    <rect x="146" y="796" width="760" height="24" rx="12" fill="#CDBFAE"/>
    ${textBlock(["评论区留下你的5位答案。", "我想看看大家更缺的是稳定，还是掌控感。"], 96, 1030, 42, { weight: 800, gap: 1.55 })}
    ${textBlock(["如果你纠结的不只是公司大小，", "下方28题完整版可以继续看：", "真正卡住你的是环境、成长、消耗，还是离开准备。"], 96, 1215, 32, { color: muted, weight: 600, gap: 1.5 })}
  `),
);

const names = [
  "note-11-big-team-role-q1.png",
  "note-11-big-team-role-q2.png",
  "note-11-big-team-role-q3.png",
  "note-11-big-team-role-q4-q5.png",
  "note-11-big-team-role-submit.png",
];

const thumbs = await Promise.all(names.map((name) => sharp(path.join(out, name)).resize(326, 434).toBuffer()));
await sharp({
  create: { width: 1030, height: 948, channels: 3, background: "#E7DED1" },
})
  .composite(
    thumbs.map((input, i) => ({
      input,
      left: 20 + (i % 3) * 336,
      top: 20 + Math.floor(i / 3) * 454,
    })),
  )
  .png()
  .toFile(path.join(contactOut, "note-11-big-team-role-contact-sheet.png"));
