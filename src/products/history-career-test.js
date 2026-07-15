const DIMENSIONS = [
  "全局规划",
  "决策推动",
  "攻坚突破",
  "成长反思",
  "创造表达",
  "协作影响",
];

const score = (primary, secondary) => [
  { dimension: primary, points: 2 },
  { dimension: secondary, points: 1 },
];

const option = (id, label, primary, secondary) => ({
  id,
  label,
  scores: score(primary, secondary),
});

export const historyCareerQuestions = [
  {
    id: "Q01",
    title: "目标模糊的新项目",
    prompt:
      "领导把一个重要的新项目交给你，只说希望尽快看到成果，但目标边界和成功标准都还比较模糊。你通常会先怎么做？",
    options: [
      option("A", "先确认最关键的目标和限制，列出几条可行路径，再确定从哪里开始。", "全局规划", "决策推动"),
      option("B", "先选出最值得验证的阶段结果，启动一轮行动，再根据反馈调整方向。", "决策推动", "攻坚突破"),
      option("C", "先找到最可能影响项目成败的未知点，做一次小验证，看看难点能否突破。", "攻坚突破", "全局规划"),
      option("D", "先和相关同事交换信息，确认各自能提供什么，再组合出第一步分工。", "协作影响", "决策推动"),
    ],
  },
  {
    id: "Q02",
    title: "项目推进遇到阻力",
    prompt:
      "项目进行到一半，两个协作团队暂时无法按原计划提供支持，但交付时间没有变化。你更可能先采取哪种做法？",
    options: [
      option("A", "先了解各方当前的顾虑和可投入时间，重新谈出一个都能执行的配合方式。", "协作影响", "决策推动"),
      option("B", "先梳理哪些工作受到了影响，调整顺序和依赖，重新排出整体推进路径。", "全局规划", "攻坚突破"),
      option("C", "先提出当前最需要确认的取舍和下一节点，推动相关人尽快作出选择。", "决策推动", "全局规划"),
      option("D", "先在自己可控的部分验证一条替代路径，用结果降低后续协作的投入成本。", "攻坚突破", "协作影响"),
    ],
  },
  {
    id: "Q03",
    title: "时间突然被压缩",
    prompt:
      "一个原本还有两周的任务，临时被要求三天内拿出可交付版本。工作量无法全部完成，团队也没有额外人手。你会优先怎么处理？",
    options: [
      option("A", "先解决会卡住整个交付的关键难点，为其他工作继续推进腾出空间。", "攻坚突破", "全局规划"),
      option("B", "先确定三天内必须成立的核心结果，暂停低优先级内容，并同步这次取舍。", "决策推动", "全局规划"),
      option("C", "先重新排列任务的依赖和先后顺序，组合一条三天内能完成的最短路径。", "全局规划", "决策推动"),
      option("D", "先根据现有进度和每个人擅长的环节重组分工，减少等待和重复投入。", "协作影响", "决策推动"),
    ],
  },
  {
    id: "Q04",
    title: "出现一个短期试点机会",
    prompt:
      "你正在做的工作已经比较稳定。这时公司开放了一个为期三周的新项目试点，方向还不成熟，参加会占用一部分现有工作时间。你通常会怎么判断和行动？",
    options: [
      option("A", "先复盘自己过去参与新任务时怎样投入更有效，再确定这次想验证什么。", "成长反思", "决策推动"),
      option("B", "先提出一个有区别的新方案，用简短草案或原型把想法讲清，再争取一次试验。", "创造表达", "攻坚突破"),
      option("C", "先判断试点与现有目标的关系和资源冲突，设好投入边界后再安排参与方式。", "全局规划", "决策推动"),
      option("D", "先参与一个最小范围，约定三周内要看到的结果，再根据反馈决定是否继续。", "决策推动", "攻坚突破"),
    ],
  },
  {
    id: "Q05",
    title: "反复出现的工作问题",
    prompt:
      "工作中有一个问题反复出现：每次临时处理后都能恢复，但过一段时间又会发生。当前任务不能停，你也希望这次不要再重复原来的处理方式。你更可能先做什么？",
    options: [
      option("A", "先明确这次必须控制住的影响范围和处理时点，避免问题继续扩大。", "决策推动", "全局规划"),
      option("B", "先复盘前几次自己的判断和动作，找出重复盲点，形成新做法并在这次验证。", "成长反思", "决策推动"),
      option("C", "先选出最可能引发问题的关键原因，做一次有边界的验证，确认突破口是否找对。", "攻坚突破", "全局规划"),
      option("D", "先画出问题反复发生的流程和依赖，找出需要长期改变的环节，再分阶段处理。", "全局规划", "攻坚突破"),
    ],
  },
  {
    id: "Q06",
    title: "会议上出现分歧",
    prompt:
      "一次跨团队会议上，两位同事对接下来的方案争执不下。会议时间快到了，但大家还没有形成下一步。作为参与者，你更可能先做什么？",
    options: [
      option("A", "先说清双方各自在意什么、共同目标是什么，再邀请他们一起拼出能接受的方案。", "协作影响", "全局规划"),
      option("B", "先提出当前必须做出的取舍和一个临时选择，建议大家按这个节点向前推进。", "决策推动", "协作影响"),
      option("C", "先比较两种方案对后续节点和风险的影响，给大家一个更清楚的判断框架。", "全局规划", "决策推动"),
      option("D", "先找出争议最大的关键假设，建议做一个小验证，用结果缩小分歧。", "攻坚突破", "协作影响"),
    ],
  },
  {
    id: "Q07",
    title: "旧方案需要改进",
    prompt:
      "团队沿用了一段时间的工作方案，最近收到的反馈一直比较一般。下周要讨论改进方向，你通常会先怎么准备？",
    options: [
      option("A", "先换一个角度重新理解问题，做出简短草案，把一个不同的新方向讲清楚。", "创造表达", "成长反思"),
      option("B", "先整理过去的反馈和现有限制，找出可以持续调整的部分，再排出改进顺序。", "全局规划", "成长反思"),
      option("C", "先选出最影响效果的环节，设计一次对照尝试，看看改变哪里最有用。", "攻坚突破", "决策推动"),
      option("D", "先和实际使用方案的同事聊聊，把不同观察组合成一份共同改进建议。", "协作影响", "创造表达"),
    ],
  },
  {
    id: "Q08",
    title: "收到重复反馈",
    prompt:
      "你连续两次收到相似反馈：最后交付的结果没有问题，但前期和别人对齐得不够，导致中途返工。下一次遇到类似任务时，你更可能先做什么？",
    options: [
      option("A", "先复盘自己在哪个判断或动作上反复失误，定下一条新做法，并在这次任务中验证。", "成长反思", "决策推动"),
      option("B", "先把过去返工的节点整理出来，为这类任务增加一套前期检查和推进顺序。", "全局规划", "成长反思"),
      option("C", "先请合作的人举出具体例子，确认彼此期待，再约定一个更早的对齐时点。", "协作影响", "成长反思"),
      option("D", "先选择最常返工的一个环节，换一种处理方式，看看能否直接减少重复劳动。", "攻坚突破", "决策推动"),
    ],
  },
  {
    id: "Q09",
    title: "一次内部转岗机会",
    prompt:
      "你目前的岗位比较稳定，这时出现一个内部转岗机会：新岗位有成长空间，但职责和未来路径还不完全清楚，三天内需要回复。你更可能怎么做？",
    options: [
      option("A", "先复盘过去一年哪些工作让自己真正成长，再明确下一阶段最想验证的能力。", "成长反思", "决策推动"),
      option("B", "先比较两个岗位的职责、资源和后续路径，判断哪一个更符合长期安排。", "全局规划", "成长反思"),
      option("C", "先争取和新团队做一次小合作，用真实任务探索自己能带来什么新价值。", "创造表达", "攻坚突破"),
      option("D", "先确定最影响选择的两项条件，补齐必要信息，在截止时间前明确决定。", "决策推动", "全局规划"),
    ],
  },
  {
    id: "Q10",
    title: "交付前出现数据问题",
    prompt:
      "明天上午要交付一份重要材料，晚上检查时发现其中一组关键数据可能有误，原本负责核对的同事暂时联系不上。你通常会先怎么处理？",
    options: [
      option("A", "先判断哪些内容今晚必须确认、哪些可以说明限制，把精力集中到关键交付上。", "决策推动", "全局规划"),
      option("B", "先梳理这组数据会影响哪些结论和页面，再排出检查与替换的处理顺序。", "全局规划", "攻坚突破"),
      option("C", "先定位最可能出错的环节，重新核算关键部分，尽快确认问题到底在哪里。", "攻坚突破", "决策推动"),
      option("D", "先联系能协助核对的人，把查找来源、复算和检查材料分开同步进行。", "协作影响", "决策推动"),
    ],
  },
];

const archetype = (key, name, vector, primary, secondary) => ({
  key,
  name,
  vector,
  primary,
  secondary,
});

export const historyCareerArchetypes = [
  archetype("zhuge-liang", "诸葛亮型", [3, 2, 2, 3, 1, 2], "全局规划", "成长反思"),
  archetype("cao-cao", "曹操型", [3, 3, 2, 1, 1, 2], "决策推动", "全局规划"),
  archetype("han-xin", "韩信型", [2, 2, 3, 1, 2, 1], "攻坚突破", "全局规划"),
  archetype("wang-yangming", "王阳明型", [2, 2, 1, 3, 2, 1], "成长反思", "决策推动"),
  archetype("li-bai", "李白型", [1, 1, 2, 2, 3, 1], "创造表达", "成长反思"),
  archetype("liu-bang", "刘邦型", [2, 2, 1, 1, 1, 3], "协作影响", "决策推动"),
];

const maximumScores = Object.fromEntries(
  DIMENSIONS.map((dimension) => [
    dimension,
    historyCareerQuestions.reduce(
      (total, question) =>
        total +
        Math.max(
          0,
          ...question.options.map(
            (choice) =>
              choice.scores.find((item) => item.dimension === dimension)?.points ?? 0,
          ),
        ),
      0,
    ),
  ]),
);

const normalizeAnswers = (answers) => {
  const entries = Array.isArray(answers)
    ? answers.map(({ questionId, optionId }) => [questionId, optionId])
    : Object.entries(answers ?? {});
  const answerMap = new Map(entries);

  if (entries.length !== historyCareerQuestions.length || answerMap.size !== entries.length) {
    throw new Error("请完整回答 Q01-Q10，且每题只能提交一个答案");
  }

  return historyCareerQuestions.map((question) => {
    const optionId = answerMap.get(question.id);
    const selected = question.options.find((choice) => choice.id === optionId);
    if (!selected) {
      throw new Error(`题目 ${question.id} 缺少答案或选项无效`);
    }
    return selected;
  });
};

const tieValue = (archetype, ratios) => ({
  primary: ratios[archetype.primary],
  combined: ratios[archetype.primary] + ratios[archetype.secondary],
});

const describeMatch = (primary, secondary, gap, exactTie) => {
  if (exactTie) {
    return `${primary.name}与${secondary.name}同样接近；当前按既定平分规则确定主、辅助原型。`;
  }
  if (gap <= 4) {
    return `你同时呈现${primary.name}与${secondary.name}的工作方式，混合倾向明显。`;
  }
  return `你的六维结构更接近${primary.name}，同时带有${secondary.name}的辅助倾向。`;
};

export function scoreHistoryCareerTest(answers) {
  const selectedOptions = normalizeAnswers(answers);
  const rawScores = Object.fromEntries(DIMENSIONS.map((dimension) => [dimension, 0]));

  for (const selected of selectedOptions) {
    for (const { dimension, points } of selected.scores) {
      rawScores[dimension] += points;
    }
  }

  const ratios = Object.fromEntries(
    DIMENSIONS.map((dimension) => [dimension, rawScores[dimension] / maximumScores[dimension]]),
  );
  const dimensionScores = Object.fromEntries(
    DIMENSIONS.map((dimension) => [dimension, Math.round(ratios[dimension] * 100)]),
  );
  const matchValues = DIMENSIONS.map((dimension) => 1 + 2 * ratios[dimension]);

  const rankings = historyCareerArchetypes
    .map((candidate, order) => {
      const distance = candidate.vector.reduce(
        (total, target, index) => total + Math.abs(matchValues[index] - target),
        0,
      );
      return {
        key: candidate.key,
        name: candidate.name,
        matchScore: Math.round(100 * (1 - distance / 12)),
        distance,
        order,
        ...tieValue(candidate, ratios),
      };
    })
    .sort(
      (left, right) =>
        right.matchScore - left.matchScore ||
        right.primary - left.primary ||
        right.combined - left.combined ||
        left.order - right.order,
    );

  const [primary, secondary, third] = rankings;
  const gap = primary.matchScore - secondary.matchScore;
  const exactTie = primary.matchScore === secondary.matchScore;

  return {
    primaryArchetype: { key: primary.key, name: primary.name, matchScore: primary.matchScore },
    secondaryArchetype: {
      key: secondary.key,
      name: secondary.name,
      matchScore: secondary.matchScore,
    },
    dimensionScores,
    dimensionDetails: Object.fromEntries(
      DIMENSIONS.map((dimension) => [
        dimension,
        {
          rawScore: rawScores[dimension],
          maximumScore: maximumScores[dimension],
          score: dimensionScores[dimension],
        },
      ]),
    ),
    matching: {
      gap,
      mixedTendency: gap <= 4,
      exactTie,
      lowDifferentiation: primary.matchScore - third.matchScore <= 4,
      rankings: rankings.map(({ key, name, matchScore }) => ({ key, name, matchScore })),
    },
    matchDescription: describeMatch(primary, secondary, gap, exactTie),
  };
}

export const historyCareerTest = {
  id: "history-career-test",
  dimensions: DIMENSIONS,
  questions: historyCareerQuestions,
  archetypes: historyCareerArchetypes,
  score: scoreHistoryCareerTest,
};
