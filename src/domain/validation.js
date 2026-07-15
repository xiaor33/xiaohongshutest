const isObject = (value) =>
  value !== null && typeof value === "object" && !Array.isArray(value);
const hasText = (value) => typeof value === "string" && value.trim().length > 0;

export function validateProduct(product) {
  const errors = [];
  if (!isObject(product)) return ["Product must be an object"];
  if (!isObject(product.meta) || !hasText(product.meta.title)) {
    errors.push("Product requires metadata");
  }
  if (!Array.isArray(product.dimensions) || product.dimensions.length !== 4) {
    errors.push("Product requires four dimensions");
  }
  if (!Array.isArray(product.questions) || product.questions.length !== 28) {
    errors.push("Product requires exactly 28 questions");
  }

  const dimensionKeys = new Set(
    Array.isArray(product.dimensions)
      ? product.dimensions.map((dimension) => dimension?.key)
      : [],
  );
  const ids = new Set();
  product.questions?.forEach((question, index) => {
    if (!isObject(question) || !hasText(question.id) || !hasText(question.prompt)) {
      errors.push(`Question ${index + 1} is incomplete`);
      return;
    }
    if (ids.has(question.id)) errors.push(`Duplicate question ${question.id}`);
    ids.add(question.id);
    if (!dimensionKeys.has(question.dimension)) {
      errors.push(`Question ${question.id} has unknown dimension`);
    }
    if (!Array.isArray(question.options) || question.options.length !== 4) {
      errors.push(`Question ${question.id} requires four options`);
      return;
    }
    question.options.forEach((option) => {
      if (
        !isObject(option) ||
        !hasText(option.label) ||
        !Number.isInteger(option.score) ||
        option.score < 0 ||
        option.score > 3
      ) {
        errors.push(`Question ${question.id} has an invalid option`);
      }
    });
  });

  for (const key of dimensionKeys) {
    const count =
      product.questions?.filter((question) => question.dimension === key).length ??
      0;
    if (count !== 7) errors.push(`Dimension ${key} requires seven questions`);
  }

  if (!Array.isArray(product.outcomes) || product.outcomes.length !== 4) {
    errors.push("Product requires four outcomes");
  }
  [...(product.outcomes ?? []), ...(product.safetyOutcome ? [product.safetyOutcome] : [])].forEach((outcome) => {
    if (
      !isObject(outcome) ||
      !hasText(outcome.key) ||
      !hasText(outcome.title) ||
      !hasText(outcome.summary) ||
      !hasText(outcome.warning)
    ) {
      errors.push("Outcome is incomplete");
      return;
    }
    if (!Array.isArray(outcome.whyNot) || outcome.whyNot.length !== 3) {
      errors.push(`${outcome.key} requires three comparisons`);
    }
    if (!Array.isArray(outcome.route) || outcome.route.length !== 4) {
      errors.push(`${outcome.key} requires four route phases`);
    }
    if (
      !Array.isArray(outcome.reevaluateSignals) ||
      outcome.reevaluateSignals.length < 3
    ) {
      errors.push(`${outcome.key} requires reevaluation signals`);
    }
    if (outcome.guide) {
      if (!hasText(outcome.guide.situation)) {
        errors.push(`${outcome.key} requires a guide situation`);
      }
      if (
        !isObject(outcome.guide.loop) ||
        !hasText(outcome.guide.loop.title) ||
        !Array.isArray(outcome.guide.loop.steps) ||
        outcome.guide.loop.steps.length < 4
      ) {
        errors.push(`${outcome.key} requires guide loop steps`);
      }
      if (
        !isObject(outcome.guide.focus) ||
        !hasText(outcome.guide.focus.title) ||
        !hasText(outcome.guide.focus.body)
      ) {
        errors.push(`${outcome.key} requires a guide focus`);
      }
      if (
        !Array.isArray(outcome.guide.talkScripts) ||
        outcome.guide.talkScripts.length < 2
      ) {
        errors.push(`${outcome.key} requires guide talk scripts`);
      }
      if (
        !isObject(outcome.guide.decision) ||
        !Array.isArray(outcome.guide.decision.continue) ||
        outcome.guide.decision.continue.length < 2 ||
        !Array.isArray(outcome.guide.decision.pause) ||
        outcome.guide.decision.pause.length < 2 ||
        !Array.isArray(outcome.guide.decision.safety) ||
        outcome.guide.decision.safety.length < 2
      ) {
        errors.push(`${outcome.key} requires guide decision standards`);
      }
      if (!hasText(outcome.guide.observation)) {
        errors.push(`${outcome.key} requires a next observation`);
      }
    }
  });
  const copyKeys = [
    "folio",
    "startButton",
    "questionLegend",
    "completedLabel",
    "calculatingTitle",
    "calculatingBody",
    "reportName",
    "previewSummary",
    "previewPrimaryTitle",
    "previewPrimaryBody",
    "previewWarning",
    "dimensionHeading",
    "primaryHeading",
    "primaryShortLabel",
    "comparisonHeading",
    "riskHeading",
    "routeHeading",
    "reevaluateHeading",
    "supportNote",
  ];
  if (
    !isObject(product.copy) ||
    copyKeys.some((key) => !hasText(product.copy[key]))
  ) {
    errors.push("Product requires report copy");
  }
  if (
    !isObject(product.scoring) ||
    typeof product.scoring.classify !== "function" ||
    typeof product.scoring.primaryIssue !== "function"
  ) {
    errors.push("Product requires scoring functions");
  }
  return errors;
}
