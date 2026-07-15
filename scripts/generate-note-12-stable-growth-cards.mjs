import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const out = path.resolve("public/assets");
const contactOut = path.resolve("image-cards");
fs.mkdirSync(out, { recursive: true });
fs.mkdirSync(contactOut, { recursive: true });

const W = 1086;
const H = 1448;
const bg = "#F4F6F1";
const paper = "#E8EDDF";
const ink = "#17201B";
const muted = "#687168";
const line = "#C9D2C2";
const accent = "#2F6F5E";
const warm = "#B06A42";
const font = "'Microsoft YaHei','PingFang SC','Noto Sans CJK SC',sans-serif";

function esc(s) {
  return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function textBlock(lines, x, y, size, opts = {}) {
  const { color = ink, weight = 400, gap = 1.45, anchor = "start" } = opts;
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${lines
    .map((line, i) => `<tspan x="${x}" dy="${i ? size * gap : 0}">${esc(line)}</tspan>`)
    .join("")}</text>`;
}

function option(letter, lines, y) {
  return `
    <rect x="92" y="${y - 56}" width="76" height="76" rx="22" fill="#EEF2EA" stroke="${accent}" stroke-width="3"/>
    <text x="130" y="${y - 9}" font-family="${font}" font-size="38" font-weight="800" fill="${accent}" text-anchor="middle">${letter}</text>
    ${textBlock(lines, 196, y - 18, 34, { weight: 500, gap: 1.42 })}
  `;
}

function shell(content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <rect width="100%" height="100%" fill="${bg}"/>
    <path d="M805 -20 C1000 35 1075 190 1008 342 C944 490 772 505 675 390 C577 273 620 33 805 -20Z" fill="#DCE7D8" opacity="0.68"/>
    <path d="M-75 1130 C115 1035 305 1130 300 1305 C296 1447 107 1517 -49 1435Z" fill="#E8DECF" opacity="0.72"/>
    <rect x="54" y="54" width="978" height="1340" rx="44" fill="none" stroke="${line}" stroke-width="2"/>
    ${content}
  </svg>`;
}

async function write(name, svg) {
  await sharp(Buffer.from(svg)).png().toFile(path.join(out, name));
}

await write(
  "note-12-stable-growth-q1.png",
  shell(`
    ${textBlock(["5道题，稳定平台", "还是高成长小团队？"], 96, 168, 62, { weight: 800, gap: 1.32 })}
    <rect x="96" y="344" width="88" height="7" rx="4" fill="${accent}"/>
    ${textBlock(["你不是不知道该选什么，", "你可能只是没分清自己现在最缺什么。"], 96, 425, 33, { color: muted, gap: 1.45 })}
    ${textBlock(["Q1"], 96, 620, 50, { color: accent, weight: 800 })}
    ${textBlock(["想到下一份工作，", "你第一反应更想要："], 186, 620, 40, { weight: 800, gap: 1.4 })}
    ${option("A", ["稳定预期：别再天天担心业务、老板和组织变化"], 812)}
    ${option("B", ["清晰路径：知道自己下一步该怎么升、怎么长"], 958)}
    ${option("C", ["快速成长：哪怕累一点，也要明显变强"], 1104)}
    ${option("D", ["更多机会：能接触新业务、新角色、新可能"], 1250)}
  `),
);

await write(
  "note-12-stable-growth-q2.png",
  shell(`
    ${textBlock(["Q2"], 96, 178, 50, { color: accent, weight: 800 })}
    ${textBlock(["你最受不了哪种工作状态？"], 186, 178, 45, { weight: 800 })}
    <line x1="96" y1="314" x2="990" y2="314" stroke="${line}" stroke-width="2"/>
    ${option("A", ["今天一个方向，明天一个方向，完全没有安全感"], 482)}
    ${option("B", ["人很多、资源多，但自己像被放在角落里等安排"], 660)}
    ${option("C", ["每天都在重复，做了一年像只过了一个月"], 838)}
    ${option("D", ["机会看起来很多，但边界模糊，没人真正负责"], 1016)}
    ${textBlock(["这一题看的是：你怕不稳定，还是怕停滞。"], 96, 1245, 32, { color: muted, weight: 600 })}
  `),
);

await write(
  "note-12-stable-growth-q3.png",
  shell(`
    ${textBlock(["Q3"], 96, 178, 50, { color: accent, weight: 800 })}
    ${textBlock(["如果只能牺牲一个，", "你更不愿意牺牲："], 186, 178, 45, { weight: 800, gap: 1.35 })}
    <line x1="96" y1="342" x2="990" y2="342" stroke="${line}" stroke-width="2"/>
    ${option("A", ["稳定收入和规律生活"], 508)}
    ${option("B", ["平台背书和简历安全感"], 686)}
    ${option("C", ["成长速度和能力跃迁"], 864)}
    ${option("D", ["试错空间和自主选择"], 1042)}
    ${textBlock(["这里没有标准答案。", "只是帮你看见：你现在最怕失去什么。"], 96, 1225, 32, { color: muted, weight: 600, gap: 1.5 })}
  `),
);

await write(
  "note-12-stable-growth-q4-q5.png",
  shell(`
    ${textBlock(["Q4"], 96, 138, 44, { color: accent, weight: 800 })}
    ${textBlock(["当你进入一个新团队，你最希望它先给你什么？"], 178, 138, 33, { weight: 800 })}
    ${option("A", ["稳定业务和靠谱管理，先让我安心下来"], 260)}
    ${option("B", ["明确岗位边界和晋升规则，我知道该怎么努力"], 385)}
    ${option("C", ["有挑战的任务，能让我迅速证明自己"], 510)}
    ${option("D", ["足够大的发挥空间，让我参与更多重要事情"], 635)}
    <line x1="96" y1="728" x2="990" y2="728" stroke="${line}" stroke-width="2"/>
    ${textBlock(["Q5"], 96, 836, 44, { color: accent, weight: 800 })}
    ${textBlock(["如果一年后回头看，你最希望自己变成什么样？"], 178, 836, 33, { weight: 800 })}
    ${option("A", ["状态稳定了，生活不再被工作反复打乱"], 965)}
    ${option("B", ["履历更稳了，下一步选择更安全"], 1090)}
    ${option("C", ["能力明显强了，能扛更难的事"], 1215)}
    ${option("D", ["见过更多可能，不再被一个路径困住"], 1340)}
  `),
);

await write(
  "note-12-stable-growth-submit.png",
  shell(`
    ${textBlock(["把5个答案连起来"], 96, 158, 56, { weight: 800 })}
    ${textBlock(["比如：ACCDD"], 96, 240, 36, { color: muted, weight: 600 })}
    <rect x="96" y="340" width="894" height="560" rx="34" fill="${paper}" stroke="${line}" stroke-width="2"/>
    ${textBlock(["你现在更需要什么？"], 146, 424, 40, { weight: 800 })}
    <rect x="146" y="508" width="342" height="90" rx="22" fill="#D4DFCF"/>
    ${textBlock(["稳定平台"], 188, 565, 36, { weight: 800, color: accent })}
    <rect x="574" y="508" width="366" height="90" rx="22" fill="#E0D2C3"/>
    ${textBlock(["高成长团队"], 616, 565, 36, { weight: 800, color: warm })}
    <rect x="146" y="682" width="720" height="24" rx="12" fill="#C5D0BF"/>
    <rect x="146" y="740" width="610" height="24" rx="12" fill="#C5D0BF"/>
    <rect x="146" y="798" width="775" height="24" rx="12" fill="#C5D0BF"/>
    ${textBlock(["评论区留下你的5位答案。", "我想看看大家现在更想要安全感，还是成长速度。"], 96, 1030, 41, { weight: 800, gap: 1.55 })}
    ${textBlock(["如果你纠结的不只是公司类型，", "下方28题完整版可以继续看：", "你真正卡住的是环境、消耗、成长，还是离开准备。"], 96, 1215, 32, { color: muted, weight: 600, gap: 1.5 })}
  `),
);

const names = [
  "note-12-stable-growth-q1.png",
  "note-12-stable-growth-q2.png",
  "note-12-stable-growth-q3.png",
  "note-12-stable-growth-q4-q5.png",
  "note-12-stable-growth-submit.png",
];

const thumbs = await Promise.all(names.map((name) => sharp(path.join(out, name)).resize(326, 434).toBuffer()));
await sharp({
  create: { width: 1030, height: 948, channels: 3, background: "#DDE5D8" },
})
  .composite(
    thumbs.map((input, i) => ({
      input,
      left: 20 + (i % 3) * 336,
      top: 20 + Math.floor(i / 3) * 454,
    })),
  )
  .png()
  .toFile(path.join(contactOut, "note-12-stable-growth-contact-sheet.png"));
