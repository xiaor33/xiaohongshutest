import { relationshipPatternProduct } from "./relationship-pattern.js";
import { historyCareerProduct } from "./history-career-report.js";
import { workDiagnosticProduct } from "./work-diagnostic.js";

const products = {
  [workDiagnosticProduct.meta.id]: workDiagnosticProduct,
  [relationshipPatternProduct.meta.id]: relationshipPatternProduct,
  [historyCareerProduct.meta.id]: historyCareerProduct,
};

export const productParamsFromLocation = (search = "", hash = "") => {
  const params = new URLSearchParams(search);
  const hashValue = hash.startsWith("#") ? hash.slice(1) : hash;
  const hashParams = new URLSearchParams(hashValue.startsWith("?") ? hashValue.slice(1) : hashValue);
  for (const [key, value] of hashParams.entries()) {
    if (!params.has(key)) params.set(key, value);
  }
  return params;
};

export const selectProduct = (searchParams) =>
  products[searchParams.get("product")] ?? workDiagnosticProduct;
