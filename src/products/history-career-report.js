import {
  historyCareerQuestions,
  scoreHistoryCareerTest,
} from "./history-career-test.js";

const profile = (
  id,
  name,
  careerArchetype,
  positioning,
  keywords,
  strengths,
  challenges,
  suitableEnvironment,
  growthAdvice,
) => ({
  id,
  name,
  careerArchetype,
  positioning,
  keywords,
  strengths,
  challenges,
  suitableEnvironment,
  growthAdvice,
});

export const historyCareerProfiles = [
  profile(
    "zhuge-liang",
    "诸葛亮型",
    "战略规划型",
    "习惯先看全局、拆解路径和预判风险，再推动工作稳定落地。",
    ["全局", "规划", "推演", "秩序", "责任"],
    ["看见系统关系", "提前发现风险", "把复杂任务拆成可执行路径"],
    ["可能因追求周全而启动偏慢", "容易承担过多，较难授权"],
    "目标长期、复杂度高、允许深度规划，且职责与信息相对清晰的环境。",
    ["更早交付最小版本", "明确责任边界", "把部分判断交给团队验证"],
  ),
  profile(
    "cao-cao",
    "曹操型",
    "决策推动型",
    "能在不确定中快速判断、集中资源并推动关键结果。",
    ["决断", "推进", "资源", "责任", "结果"],
    ["决策速度快", "敢于承担结果", "能在混乱中建立行动方向"],
    ["节奏过快时可能压缩他人的接受过程", "容易把不同意见看成推进阻力"],
    "目标明确、竞争强、需要快速决策，并拥有相应授权与资源的环境。",
    ["拍板前增加关键反证", "区分速度问题与关系问题", "为团队保留纠偏空间"],
  ),
  profile(
    "han-xin",
    "韩信型",
    "攻坚突破型",
    "面对复杂难题时能迅速找到突破口，并把高难任务转化为可执行方案。",
    ["攻坚", "策略", "应变", "专注", "突破"],
    ["复杂问题解决能力强", "临场应变快", "资源有限时仍能找到路径"],
    ["可能过度依赖高难任务获得价值感", "突破后对长期维护兴趣下降"],
    "难题真实、目标清楚、允许专业判断，并能给予挑战和反馈的环境。",
    ["把个人解法沉淀为团队方法", "补充关系沟通", "建立可复用机制"],
  ),
  profile(
    "wang-yangming",
    "王阳明型",
    "内驱成长型",
    "依靠内在标准、自我复盘和持续行动，不断校准自己的工作方式。",
    ["内驱", "反思", "学习", "标准", "行动"],
    ["自我驱动力强", "善于学习和复盘", "能持续修正行为"],
    ["可能把结构问题过度归因于自己", "反思过多时容易增加自我消耗"],
    "有自主度、允许试错、有真实反馈，并重视长期成长和专业判断的环境。",
    ["区分个人责任与结构限制", "把反思转为小行动", "主动寻求外部反馈"],
  ),
  profile(
    "li-bai",
    "李白型",
    "创造表达型",
    "通过创造、表达和探索新方向，为工作带来不同视角与可能性。",
    ["创造", "表达", "探索", "灵感", "自由"],
    ["创意丰富", "表达感染力强", "能跳出惯例并发现新方向"],
    ["对重复执行和细节维护耐心较少", "兴趣变化可能影响稳定交付"],
    "允许探索、重视表达、有创作空间，且评价标准不过度单一的环境。",
    ["建立稳定交付节奏", "为创意设置完成标准", "与执行型伙伴形成互补"],
  ),
  profile(
    "liu-bang",
    "刘邦型",
    "协作影响型",
    "善于识别人、连接资源和建立合作，让不同能力的人共同完成目标。",
    ["识人", "协作", "授权", "影响", "整合"],
    ["能看见他人长处", "跨角色协调能力强", "能让团队能力大于个人能力"],
    ["可能过度依赖关系与口头协调", "有时会回避必要冲突"],
    "需要跨团队协作、资源整合、授权和利益相关方管理的环境。",
    ["把共识转成责任与节点", "练习处理必要冲突", "建立不依赖个人关系的机制"],
  ),
];

const profileById = new Map(
  historyCareerProfiles.map((item) => [item.id, item]),
);

const findProfile = (archetype) => {
  const reportProfile = profileById.get(archetype?.key);
  if (!reportProfile) {
    throw new Error(`缺少人物报告配置: ${archetype?.key ?? "unknown"}`);
  }
  return { ...reportProfile, matchScore: archetype.matchScore };
};

export function generateHistoryCareerReport(result) {
  const primaryProfile = findProfile(result?.primaryArchetype);
  const secondaryProfile = findProfile(result?.secondaryArchetype);
  const dimensionSummary = Object.entries(result?.dimensionScores ?? {}).map(
    ([name, score]) => ({ name, score }),
  );

  if (dimensionSummary.length !== 6) {
    throw new Error("历史职场报告需要完整的六维分数");
  }

  return {
    type: "history-career",
    title: `你的职场历史人物：${primaryProfile.name}`,
    primaryProfile,
    secondaryProfile,
    dimensionSummary,
    matchDescription: result.matchDescription,
    matching: result.matching,
    reportVersion: "0.1",
  };
}

const dimensions = [
  ["全局规划", "看全局、拆路径和关注长期影响的倾向"],
  ["决策推动", "作出判断、承担责任并推动行动的倾向"],
  ["攻坚突破", "面对困难寻找突破口和灵活解题的倾向"],
  ["成长反思", "复盘自身模式并把学习转成行动的倾向"],
  ["创造表达", "提出新方向并清晰表达想法的倾向"],
  ["协作影响", "连接他人、形成共识和整合资源的倾向"],
].map(([key, description]) => ({ key, label: key, description }));

export const historyCareerProduct = {
  meta: {
    id: "history-career-test",
    kicker: "10题职场行为模式测试",
    title: "你最像哪位历史人物？｜职场人格测试",
    intro: "通过真实职场情境，看见你更习惯如何规划、决策、解题、成长、创造和协作。",
    audience: "适合想了解自己做事方式、团队角色和职业环境偏好的人。",
    duration: "约 3 分钟",
    questionCountLabel: "10 道职场情境题",
    privacy: "答案只在当前浏览器中计算，不会上传。",
    disclaimer: "本测试用于娱乐型职场探索与自我认知，不是心理测评、能力鉴定或招聘工具。",
  },
  theme: {
    accent: "#8a3f2d",
    accentSoft: "#ead4c6",
    paper: "#f4eee3",
    ink: "#26211d",
    muted: "#70665e",
  },
  copy: {
    folio: "HISTORY / CAREER TEST",
    startButton: "开始测试",
    questionLegend: "请选择更接近你真实工作方式的一项",
    questionContext: "职场情境 · 观察你的第一反应",
    completedLabel: "10 道题已完成",
    calculatingTitle: "正在生成你的历史职场人物报告",
    calculatingBody: "正在整理六维结构、主原型和辅助原型。",
    supportNote: "人物仅作为工作方式的理解标签，不代表对历史人物的完整评价。",
  },
  dimensions,
  questions: historyCareerQuestions,
  answerForOption: (question, selected, optionIndex) => ({
    questionId: question.id,
    optionId: selected.id,
    optionIndex,
  }),
  buildReport: (answers) =>
    generateHistoryCareerReport(scoreHistoryCareerTest(answers)),
  previewAnswers: () =>
    historyCareerQuestions.map((question) => ({
      questionId: question.id,
      optionId: "A",
      optionIndex: 0,
    })),
};
