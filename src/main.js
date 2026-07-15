import "./styles.css";
import { workDiagnosticProduct } from "./products/work-diagnostic.js";
import { productParamsFromLocation, selectProduct } from "./products/index.js";
import { buildReport } from "./domain/scoring.js";
import {
  renderCalculating,
  renderHistoryCareerResult,
  renderQuestion,
  renderResult,
  renderWelcome,
} from "./ui/render.js";

const defaultScrollToTop = () => {
  if (typeof window !== "undefined" && typeof window.scrollTo === "function") {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }
};

const activeApps = new WeakMap();

export function startApp(
  root,
  {
    product = workDiagnosticProduct,
    schedule = setTimeout,
    cancelSchedule = clearTimeout,
    delay = 700,
    scrollToTop = defaultScrollToTop,
    preview = false,
  } = {},
) {
  if (!root) throw new Error("Missing #app root");
  activeApps.get(root)?.();
  for (const [name, value] of Object.entries(product.theme)) {
    root.style.setProperty(
      `--${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`,
      value,
    );
  }

  const state = {
    screen: preview ? "result" : "welcome",
    current: 0,
    answers: Array(product.questions.length).fill(null),
  };
  if (preview) {
    state.answers = product.previewAnswers
      ? product.previewAnswers()
      : product.questions.map((question, index) => ({
          dimension: question.dimension,
          score: [3, 2, 1, 2][index % 4],
          optionIndex: 0,
        }));
  }

  let resultTimer = null;
  let destroyed = false;

  const cancelResultTimer = () => {
    if (resultTimer !== null) {
      cancelSchedule(resultTimer);
      resultTimer = null;
    }
  };

  const render = () => {
    if (destroyed) return;
    if (state.screen === "welcome") {
      root.innerHTML = renderWelcome(product);
    } else if (state.screen === "question") {
      root.innerHTML = renderQuestion(
        product,
        product.questions[state.current],
        state.current,
        state.answers[state.current]?.optionIndex,
      );
    } else if (state.screen === "calculating") {
      root.innerHTML = renderCalculating(product);
    } else {
      const report = product.buildReport
        ? product.buildReport(state.answers)
        : buildReport(product, state.answers);
      root.innerHTML =
        report.type === "history-career"
          ? renderHistoryCareerResult(product, report)
          : renderResult(product, report, { preview });
    }
    scrollToTop();
    root.querySelector("[data-screen-focus]")?.focus({ preventScroll: true });
  };

  const handleClick = (event) => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    const option = event.target.closest("[data-option-index]");
    if (action === "start") {
      cancelResultTimer();
      state.screen = "question";
      render();
      return;
    }
    if (action === "back" && state.current > 0) {
      state.current -= 1;
      render();
      return;
    }
    if (action === "restart") {
      cancelResultTimer();
      state.screen = "welcome";
      state.current = 0;
      state.answers.fill(null);
      render();
      return;
    }
    if (!option) return;

    const optionIndex = Number(option.dataset.optionIndex);
    const question = product.questions[state.current];
    const selected = question.options[optionIndex];
    state.answers[state.current] = product.answerForOption
      ? product.answerForOption(question, selected, optionIndex)
      : {
          optionIndex,
          dimension: question.dimension,
          score: selected.score,
          safety: selected.safety === true,
        };

    if (state.current === product.questions.length - 1) {
      state.screen = "calculating";
      render();
      let completedSynchronously = false;
      const timer = schedule(() => {
        completedSynchronously = true;
        resultTimer = null;
        if (destroyed || state.screen !== "calculating") return;
        state.screen = "result";
        render();
      }, delay);
      resultTimer = completedSynchronously ? null : timer;
      return;
    }
    state.current += 1;
    render();
  };

  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    cancelResultTimer();
    root.removeEventListener("click", handleClick);
    if (activeApps.get(root) === destroy) activeApps.delete(root);
  };

  root.addEventListener("click", handleClick);
  activeApps.set(root, destroy);
  render();
  return destroy;
}

if (typeof document !== "undefined") {
  const root = document.querySelector("#app");
  if (root) {
    const searchParams = productParamsFromLocation(
      window.location.search,
      window.location.hash,
    );
    const preview = searchParams.get("preview") === "report";
    const product = selectProduct(searchParams);
    document.title = product.meta.title;
    startApp(root, { preview, product });
  }
}
