export function calculateProfile(answers, dimensions) {
  const expectedCount = dimensions.length * 7;
  if (!Array.isArray(answers) || answers.length !== expectedCount) {
    throw new Error(`Complete all ${expectedCount} questions`);
  }

  return Object.fromEntries(
    dimensions.map(({ key }) => {
      const scores = answers
        .filter((answer) => answer.dimension === key)
        .map((answer) => answer.score);
      if (scores.length !== 7 || scores.some((score) => !Number.isFinite(score))) {
        throw new Error(`Complete all ${expectedCount} questions`);
      }
      return [
        key,
        Math.round(
          (scores.reduce((total, score) => total + score, 0) / 21) * 100,
        ),
      ];
    }),
  );
}

export function classifyProfile(profile) {
  if (
    profile.depletion >= 65 &&
    profile.repairability <= 40 &&
    profile.growth <= 45 &&
    profile.readiness >= 55
  ) {
    return "leave";
  }
  if (profile.depletion >= 70 && profile.readiness < 60) {
    return "rest";
  }
  if (
    profile.repairability >= 55 &&
    (profile.depletion >= 45 || profile.growth <= 55)
  ) {
    return "transfer";
  }
  return "stay";
}

export function findPrimaryIssue(profile) {
  const concerns = {
    depletion: profile.depletion,
    repairability: 100 - profile.repairability,
    growth: 100 - profile.growth,
  };
  const key = Object.keys(concerns).reduce((highest, candidate) =>
    concerns[candidate] > concerns[highest] ? candidate : highest,
  );
  return { key, concern: concerns[key] };
}

export function buildReport(product, answers) {
  const profile = calculateProfile(answers, product.dimensions);
  const safetyTriggered =
    Boolean(product.safetyOutcome) && answers.some((answer) => answer.safety);
  const outcomeKey = safetyTriggered
    ? product.safetyOutcome.key
    : (product.scoring?.classify ?? classifyProfile)(profile);
  const outcome = safetyTriggered
    ? product.safetyOutcome
    : product.outcomes.find(({ key }) => key === outcomeKey);
  const primary = safetyTriggered
    ? product.safetyInsight
    : (product.scoring?.primaryIssue ?? findPrimaryIssue)(profile);
  return {
    profile,
    outcome,
    primary: safetyTriggered
      ? primary
      : { ...primary, ...product.issueInsights[primary.key] },
    safetyTriggered,
  };
}
