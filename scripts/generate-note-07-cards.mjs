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

const esc = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const text = (lines, x, y, size, opts = {}) => {
  const { color = ink, weight = 400, gap = 1.45, anchor = "start" } = opts;
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}" text-anchor="${anchor}">${lines.map((line, i) => `<tspan x="${x}" dy="${i ? size * gap : 0}">${esc(line)}</tspan>`).join("")}</text>`;
};
const option = (letter, lines, y, size = 33) =>
  `<text x="104" y="${y}" font-family="${font}" font-size="52" font-weight="700" fill="${red}">${letter}</text>${text(lines, 178, y, size, { gap: 1.45 })}`;
const base = (body) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="100%" height="100%" fill="${bg}"/>${body}</svg>`;
const write = (name, svg) => sharp(Buffer.from(svg)).png().toFile(path.join(out, name));

await write("note-07-switch-stay-q1.png", base(`
  ${text(["5道题，看你该跳槽", "还是留下"], 96, 170, 62, { weight: 700, gap: 1.5 })}
  <rect x="96" y="330" width="72" height="6" rx="3" fill="${red}"/>
  ${text(["按最近三个月的真实感受选"], 96, 410, 34)}
  ${text(["Q1"], 96, 585, 49, { color: red, weight: 700 })}
  ${text(["如果公司明天给你加薪，", "你的第一反应是？"], 185, 585, 39, { weight: 700, gap: 1.45 })}
  ${option("A", ["愿意留下，现实回报改善很重要"], 765)}
  ${option("B", ["要看领导、边界和工作方式会不会改"], 895)}
  ${option("C", ["还是想走，问题已经不只是钱"], 1025)}
  ${option("D", ["没力气判断，只想先停下来喘口气"], 1155)}
`));

await write("note-07-switch-stay-q2.png", base(`
  ${text(["Q2"], 96, 180, 49, { color: red, weight: 700 })}
  ${text(["如果只能先改变一件事，", "哪件最可能让你愿意留下？"], 185, 180, 42, { weight: 700, gap: 1.45 })}
  <line x1="96" y1="335" x2="990" y2="335" stroke="#D8D3CB" stroke-width="2"/>
  ${option("A", ["工作量合理，生活重新可控"], 485)}
  ${option("B", ["换主管或改善协作与反馈方式"], 650)}
  ${option("C", ["获得真正有成长的任务和机会"], 815)}
  ${option("D", ["暂时想不到，已经对改变没信心"], 980)}
`));

await write("note-07-switch-stay-q3.png", base(`
  ${text(["Q3"], 96, 180, 49, { color: red, weight: 700 })}
  ${text(["想到再留半年，", "你最真实的感受是？"], 185, 180, 43, { weight: 700, gap: 1.45 })}
  <line x1="96" y1="335" x2="990" y2="335" stroke="#D8D3CB" stroke-width="2"/>
  ${option("A", ["可以接受，至少收入和生活比较稳定"], 485)}
  ${option("B", ["如果约定的调整能兑现，我愿意观察"], 650)}
  ${option("C", ["很抗拒，继续留下只会离目标更远"], 815)}
  ${option("D", ["一想到就累，现在没有精力规划半年"], 980)}
`));

await write("note-07-switch-stay-q4-q5.png", base(`
  ${text(["Q4"], 96, 135, 43, { color: red, weight: 700 })}
  ${text(["如果现在离开，你手里已经有什么？"], 178, 135, 33, { weight: 700 })}
  ${option("A", ["稳定收入重要，目前还不想承担风险"], 260, 30)}
  ${option("B", ["可以先内部调整或沟通，不必立刻走"], 360, 30)}
  ${option("C", ["有目标、储备或正在推进下一步"], 460, 30)}
  ${option("D", ["什么都没有，只是迫切想逃离"], 560, 30)}
  <line x1="96" y1="655" x2="990" y2="655" stroke="#D8D3CB" stroke-width="2"/>
  ${text(["Q5"], 96, 760, 43, { color: red, weight: 700 })}
  ${text(["三个月后什么都没变，你最可能后悔？"], 178, 760, 33, { weight: 700 })}
  ${option("A", ["当时太冲动，失去了现有的稳定"], 885, 30)}
  ${option("B", ["没有认真争取过一次改变"], 985, 30)}
  ${option("C", ["又拖了三个月，没有开始离开"], 1085, 30)}
  ${option("D", ["在最累的时候逼自己作重大决定"], 1185, 30)}
`));

await write("note-07-switch-stay-report.png", base(`
  ${text(["把5个答案按顺序连起来"], 96, 145, 47, { weight: 700 })}
  ${text(["例如：ABCDA"], 96, 220, 33, { color: gray })}
  <rect x="96" y="305" width="894" height="650" rx="28" fill="#EEEAE2" stroke="#D8D1C7" stroke-width="2"/>
  ${text(["你的四维职场画像"], 145, 385, 35, { weight: 700 })}
  ${text(["身心消耗度", "环境可修复性", "成长匹配度", "离开准备度"], 145, 475, 29, { color: ink, gap: 2.3 })}
  <rect x="400" y="450" width="410" height="28" rx="14" fill="#D8D2C9"/><rect x="400" y="450" width="285" height="28" rx="14" fill="${red}" opacity=".72"/>
  <rect x="400" y="517" width="410" height="28" rx="14" fill="#D8D2C9"/><rect x="400" y="517" width="210" height="28" rx="14" fill="${red}" opacity=".62"/>
  <rect x="400" y="584" width="410" height="28" rx="14" fill="#D8D2C9"/><rect x="400" y="584" width="330" height="28" rx="14" fill="${red}" opacity=".68"/>
  <rect x="400" y="651" width="410" height="28" rx="14" fill="#D8D2C9"/><rect x="400" y="651" width="250" height="28" rx="14" fill="${red}" opacity=".58"/>
  ${text(["主要问题来源", "为什么不是另一个结论", "30天行动路线"], 145, 770, 28, { color: gray, gap: 2.05 })}
  <rect x="500" y="747" width="310" height="22" rx="11" fill="#CFC9C0"/>
  <rect x="500" y="804" width="360" height="22" rx="11" fill="#CFC9C0"/>
  <rect x="500" y="861" width="280" height="22" rx="11" fill="#CFC9C0"/>
  ${text(["5题只看初步倾向", "28题完整版会拆解消耗、环境、成长和准备", "并生成30天行动路线"], 96, 1065, 37, { weight: 600, gap: 1.55 })}
  ${text(["不替你作出跳槽决定"], 96, 1300, 29, { color: gray })}
`));

const names = [
  "note-07-switch-stay-q1.png",
  "note-07-switch-stay-q2.png",
  "note-07-switch-stay-q3.png",
  "note-07-switch-stay-q4-q5.png",
  "note-07-switch-stay-report.png",
];
const thumbs = await Promise.all(names.map((name) => sharp(path.join(out, name)).resize(326, 434).toBuffer()));
await sharp({ create: { width: 1030, height: 948, channels: 3, background: "#E8E5DE" } })
  .composite(thumbs.map((input, i) => ({ input, left: 20 + (i % 3) * 336, top: 20 + Math.floor(i / 3) * 454 })))
  .png()
  .toFile(path.resolve("image-cards/note-07-contact-sheet.png"));
