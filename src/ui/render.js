const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export function renderWelcome(product) {
  return `
    <section class="screen welcome" data-screen-focus tabindex="-1">
      <div class="folio">${escapeHtml(product.copy.folio)}</div>
      <p class="eyebrow">${escapeHtml(product.meta.kicker)}</p>
      <h1>${escapeHtml(product.meta.title)}</h1>
      <p class="intro">${escapeHtml(product.meta.intro)}</p>
      <div class="test-facts" aria-label="测试信息">
        <span>${escapeHtml(product.meta.questionCountLabel ?? "28 道情境题")}</span><span>${escapeHtml(product.meta.duration)}</span>
      </div>
      <p class="audience">${escapeHtml(product.meta.audience)}</p>
      <button class="primary" data-action="start" type="button">${escapeHtml(product.copy.startButton)}</button>
      <p class="privacy-note">${escapeHtml(product.meta.privacy)}</p>
      <p class="disclaimer">${escapeHtml(product.meta.disclaimer)}</p>
    </section>
  `;
}

export function renderQuestion(product, question, index, selectedIndex) {
  const dimension = product.dimensions.find(
    ({ key }) => key === question.dimension,
  );
  const contextLabel = dimension?.label ?? question.title;
  const contextDescription =
    dimension?.description ?? product.copy.questionContext;
  const options = question.options
    .map(
      (option, optionIndex) => `
        <button
          class="option ${selectedIndex === optionIndex ? "selected" : ""}"
          data-option-index="${optionIndex}"
          aria-pressed="${selectedIndex === optionIndex}"
          type="button"
        >
          <span>${String.fromCharCode(65 + optionIndex)}</span>
          <strong>${escapeHtml(option.label)}</strong>
        </button>
      `,
    )
    .join("");

  return `
    <section class="screen question-screen" data-screen-focus tabindex="-1" aria-live="polite">
      <header class="progress-row">
        <button class="text-button" data-action="back" type="button" ${index === 0 ? "disabled" : ""}>返回</button>
        <strong>${index + 1} / ${product.questions.length}</strong>
      </header>
      <div class="progress"><span style="width:${((index + 1) / product.questions.length) * 100}%"></span></div>
      <p class="dimension-label">${escapeHtml(contextLabel)} · ${escapeHtml(contextDescription)}</p>
      <h2>${escapeHtml(question.prompt)}</h2>
      <fieldset class="options">
        <legend class="sr-only">${escapeHtml(product.copy.questionLegend)}</legend>
        ${options}
      </fieldset>
    </section>
  `;
}

export function renderCalculating(product) {
  return `
    <section class="screen calculating-screen" data-screen-focus tabindex="-1" aria-live="polite">
      <div class="calculating-mark" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
      <p class="eyebrow">${escapeHtml(product.copy.completedLabel)}</p>
      <h1>${escapeHtml(product.copy.calculatingTitle)}</h1>
      <p>${escapeHtml(product.copy.calculatingBody)}</p>
    </section>
  `;
}

const renderDimensions = (product, profile, preview) =>
  product.dimensions
    .map(
      (dimension, index) => `
        <div class="dimension-row">
          <div class="dimension-copy">
            <strong>${escapeHtml(dimension.label)}</strong>
            <span>${escapeHtml(dimension.description)}</span>
          </div>
          <div class="dimension-score ${preview ? "masked-value" : ""}">${preview ? "—" : profile[dimension.key]}</div>
          <div class="dimension-track" aria-label="${preview ? `${escapeHtml(dimension.label)}分数已隐藏` : `${escapeHtml(dimension.label)} ${profile[dimension.key]} 分`}">
            <i style="width:${preview ? [67, 71, 67, 62][index] : profile[dimension.key]}%"></i>
          </div>
        </div>
      `,
    )
    .join("");

const renderList = (items, className = "") =>
  `<ul class="${className}">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;

export function renderHistoryCareerResult(product, report) {
  const { primaryProfile, secondaryProfile } = report;
  const dimensionProfile = Object.fromEntries(
    report.dimensionSummary.map(({ name, score }) => [name, score]),
  );

  return `
    <section class="screen result-screen history-career-report" data-screen-focus tabindex="-1">
      <header class="report-header" data-report-section="1">
        <p class="eyebrow">你的职场历史人物</p>
        <p class="report-index">MVP REPORT v${escapeHtml(report.reportVersion)}</p>
        <h1>${escapeHtml(primaryProfile.name)}</h1>
        <p class="career-archetype">${escapeHtml(primaryProfile.careerArchetype)}</p>
        <p class="result-summary">${escapeHtml(primaryProfile.positioning)}</p>
        <div class="keyword-list" aria-label="核心关键词">
          ${primaryProfile.keywords.map((keyword) => `<span>${escapeHtml(keyword)}</span>`).join("")}
        </div>
      </header>

      <article class="report-card dimension-card" data-report-section="2">
        <div class="section-heading"><span>02</span><h2>你的六维工作方式</h2></div>
        ${renderDimensions(product, dimensionProfile, false)}
        <p class="secondary-profile"><strong>辅助原型：${escapeHtml(secondaryProfile.name)} · ${escapeHtml(secondaryProfile.careerArchetype)}</strong><br>${escapeHtml(report.matchDescription)}</p>
      </article>

      <article class="report-card" data-report-section="3">
        <div class="section-heading"><span>03</span><h2>你更容易发挥的优势</h2></div>
        ${renderList(primaryProfile.strengths)}
      </article>

      <article class="report-card" data-report-section="4">
        <div class="section-heading"><span>04</span><h2>常见挑战与适合环境</h2></div>
        <h3>需要留意</h3>
        ${renderList(primaryProfile.challenges)}
        <h3>更适合你的环境</h3>
        <p>${escapeHtml(primaryProfile.suitableEnvironment)}</p>
      </article>

      <article class="report-card" data-report-section="5">
        <div class="section-heading"><span>05</span><h2>下一步成长建议</h2></div>
        ${renderList(primaryProfile.growthAdvice)}
      </article>

      <button class="secondary" data-action="restart" type="button">重新测试</button>
      <p class="disclaimer">${escapeHtml(product.meta.disclaimer)} ${escapeHtml(product.copy.supportNote)}</p>
    </section>
  `;
}

const renderRelationshipGuide = (product, report, { preview = false } = {}) => {
  const { outcome, profile, primary } = report;
  const guide = outcome.guide;
  const title = preview ? "你的关系处理报告将在完成后生成" : outcome.title;
  const situation = preview ? product.copy.previewSummary : guide.situation;
  const loopSteps = preview
    ? ["互动循环已隐藏", "互动循环已隐藏", "互动循环已隐藏", "互动循环已隐藏"]
    : guide.loop.steps;
  const scripts = preview
    ? ["沟通话术已隐藏", "沟通话术已隐藏"]
    : guide.talkScripts;
  const route = preview
    ? outcome.route.map((item) => ({ ...item, actions: ["具体行动已隐藏", "具体行动已隐藏"] }))
    : outcome.route;
  const decision = preview
    ? {
        continue: ["判断标准已隐藏", "判断标准已隐藏"],
        pause: ["判断标准已隐藏", "判断标准已隐藏"],
        safety: ["安全标准已隐藏", "安全标准已隐藏"],
      }
    : guide.decision;

  return `
    <section class="screen result-screen relationship-guide ${preview ? "preview-report" : ""}" data-screen-focus tabindex="-1">
      <header class="report-header" data-report-section="1">
        ${preview ? `<p class="preview-product-title">${escapeHtml(product.meta.title)}</p>` : ""}
        <p class="eyebrow">你的关系处理报告</p>
        <p class="report-index">GUIDE 01 / 07</p>
        <h1 class="${preview ? "masked-copy" : ""}">${escapeHtml(title)}</h1>
        <p class="result-summary ${preview ? "masked-copy" : ""}">${escapeHtml(situation)}</p>
      </header>

      <article class="report-card dimension-card" data-report-section="2">
        <div class="section-heading"><span>02</span><h2>${escapeHtml(product.copy.dimensionHeading)}</h2></div>
        ${renderDimensions(product, profile, preview)}
      </article>

      <article class="report-card issue-card" data-report-section="3">
        <div class="section-heading"><span>03</span><h2>你们的互动循环</h2></div>
        <h3 class="${preview ? "masked-copy" : ""}">${escapeHtml(guide.loop.title)}</h3>
        <ol class="loop-list ${preview ? "masked-copy" : ""}">
          ${loopSteps.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}
        </ol>
      </article>

      <article class="report-card" data-report-section="4">
        <div class="section-heading"><span>04</span><h2>现在最该处理的问题</h2></div>
        <h3 class="${preview ? "masked-copy" : ""}">${escapeHtml(preview ? product.copy.previewPrimaryTitle : guide.focus.title)}</h3>
        <p class="${preview ? "masked-copy" : ""}">${escapeHtml(preview ? product.copy.previewPrimaryBody : guide.focus.body)}</p>
        <p class="guide-note ${preview ? "masked-copy" : ""}">当前最敏感维度：${escapeHtml(product.copy.primaryShortLabel)} · ${escapeHtml(preview ? "完成后显示" : primary.title)}</p>
      </article>

      <article class="report-card talk-card" data-report-section="5">
        <div class="section-heading"><span>05</span><h2>可以怎么跟对方说</h2></div>
        ${renderList(scripts, preview ? "masked-copy" : "")}
      </article>

      <article class="report-card route-card" data-report-section="6">
        <div class="section-heading"><span>06</span><h2>7 天 / 14 天 / 30 天行动路线</h2></div>
        <div class="route-list">
          ${route
            .map(
              (item) => `
                <section class="route-phase">
                  <div><span>${escapeHtml(item.phase)}</span><h3>${escapeHtml(item.title)}</h3></div>
                  <p>${escapeHtml(item.goal)}</p>
                  ${renderList(item.actions, preview ? "masked-copy" : "")}
                </section>
              `,
            )
            .join("")}
        </div>
      </article>

      <article class="report-card decision-card" data-report-section="7">
        <div class="section-heading"><span>07</span><h2>继续 / 暂停 / 安全优先判断</h2></div>
        <h3>继续观察，如果</h3>
        ${renderList(decision.continue, preview ? "masked-copy" : "")}
        <h3>需要暂停投入，如果</h3>
        ${renderList(decision.pause, preview ? "masked-copy" : "")}
        <h3>安全优先，如果</h3>
        ${renderList(decision.safety, preview ? "masked-copy" : "")}
        <p class="next-observation ${preview ? "masked-copy" : ""}"><strong>接下来只观察一件事：</strong>${escapeHtml(preview ? "完成后生成你的下一次观察点。" : guide.observation)}</p>
      </article>

      ${
        preview
          ? `<div class="preview-directory">
               <strong>完整报告结构</strong>
               <span>01 关系处境</span><span>02 四维画像</span><span>03 互动循环</span>
               <span>04 关键问题</span><span>05 沟通话术</span><span>06 行动路线</span>
               <span>07 判断标准</span>
             </div>
             <div class="preview-footer">完成 28 题后生成完整关系处理报告</div>`
          : `<button class="secondary" data-action="restart" type="button">重新测试</button>
             <p class="disclaimer">${escapeHtml(product.meta.disclaimer)} ${escapeHtml(product.copy.supportNote)}</p>`
      }
    </section>
  `;
};

export function renderResult(product, report, { preview = false } = {}) {
  const { outcome, profile, primary } = report;
  if (outcome.guide) {
    return renderRelationshipGuide(product, report, { preview });
  }
  const title = preview ? "你的主结论将在完成后生成" : outcome.title;
  const summary = preview
    ? product.copy.previewSummary
    : outcome.summary;
  const primaryTitle = preview ? product.copy.previewPrimaryTitle : primary.title;
  const primaryBody = preview
    ? product.copy.previewPrimaryBody
    : primary.body;
  const whyNot = preview
    ? ["结论对照内容已隐藏", "结论对照内容已隐藏", "结论对照内容已隐藏"]
    : outcome.whyNot;
  const warning = preview ? product.copy.previewWarning : outcome.warning;
  const reevaluateSignals = preview
    ? ["重新评估信号已隐藏", "重新评估信号已隐藏", "重新评估信号已隐藏"]
    : outcome.reevaluateSignals;
  return `
    <section class="screen result-screen ${preview ? "preview-report" : ""}" data-screen-focus tabindex="-1">
      <header class="report-header" data-report-section="1">
        ${preview ? `<p class="preview-product-title">${escapeHtml(product.meta.title)}</p>` : ""}
        <p class="eyebrow">${escapeHtml(product.copy.reportName)}</p>
        <p class="report-index">REPORT 01 / 07</p>
        <h1 class="${preview ? "masked-copy" : ""}">${escapeHtml(title)}</h1>
        <p class="result-summary ${preview ? "masked-copy" : ""}">${escapeHtml(summary)}</p>
      </header>

      <article class="report-card dimension-card" data-report-section="2">
        <div class="section-heading"><span>02</span><h2>${escapeHtml(product.copy.dimensionHeading)}</h2></div>
        ${renderDimensions(product, profile, preview)}
      </article>

      <article class="report-card issue-card" data-report-section="3">
        <div class="section-heading"><span>03</span><h2>${escapeHtml(product.copy.primaryHeading)}</h2></div>
        <h3 class="${preview ? "masked-copy" : ""}">${escapeHtml(primaryTitle)}</h3>
        <p class="${preview ? "masked-copy" : ""}">${escapeHtml(primaryBody)}</p>
      </article>

      <article class="report-card" data-report-section="4">
        <div class="section-heading"><span>04</span><h2>${escapeHtml(product.copy.comparisonHeading)}</h2></div>
        <ul class="${preview ? "masked-copy" : ""}">${whyNot.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </article>

      <article class="warning" data-report-section="5">
        <div class="section-heading"><span>05</span><h2>${escapeHtml(product.copy.riskHeading)}</h2></div>
        <p class="${preview ? "masked-copy" : ""}">${escapeHtml(warning)}</p>
      </article>

      <article class="report-card route-card" data-report-section="6">
        <div class="section-heading"><span>06</span><h2>${escapeHtml(product.copy.routeHeading)}</h2></div>
        <div class="route-list">
          ${outcome.route
            .map(
              (item) => `
                <section class="route-phase">
                  <div><span>${escapeHtml(item.phase)}</span><h3>${escapeHtml(item.title)}</h3></div>
                  <p>${escapeHtml(item.goal)}</p>
                  <ul class="${preview ? "masked-copy" : ""}">${
                    preview
                      ? "<li>具体行动已隐藏</li><li>具体行动已隐藏</li>"
                      : item.actions.map((action) => `<li>${escapeHtml(action)}</li>`).join("")
                  }</ul>
                </section>
              `,
            )
            .join("")}
        </div>
      </article>

      <article class="report-card" data-report-section="7">
        <div class="section-heading"><span>07</span><h2>${escapeHtml(product.copy.reevaluateHeading)}</h2></div>
        <ul class="${preview ? "masked-copy" : ""}">${reevaluateSignals.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
      </article>

      ${
        preview
          ? `<div class="preview-directory">
               <strong>完整报告结构</strong>
               <span>01 主结论</span><span>02 四维画像</span><span>03 ${escapeHtml(product.copy.primaryShortLabel)}</span>
               <span>04 结论对照</span><span>05 风险提醒</span><span>06 30 天路线</span>
               <span>07 重新评估信号</span>
             </div>
             <div class="preview-footer">${escapeHtml(product.copy.previewFooter ?? "完成 28 题后生成完整个人报告")}</div>`
          : `<button class="secondary" data-action="restart" type="button">重新测试</button>
             <p class="disclaimer">${escapeHtml(product.meta.disclaimer)} ${escapeHtml(product.copy.supportNote)}</p>`
      }
    </section>
  `;
}
