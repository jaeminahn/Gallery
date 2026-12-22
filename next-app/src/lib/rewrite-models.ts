export const REWRITE_MODELS = [
  "gpt-6-luna",
  "gpt-6.1-terra",
  "gpt-6.2-sol",
  "gpt-6.3-astra",
] as const;

export const DEFAULT_REWRITE_MODEL = REWRITE_MODELS[0];

export function resolveRewriteModel(model: unknown) {
  return REWRITE_MODELS.find((supportedModel) => supportedModel === model) ?? DEFAULT_REWRITE_MODEL;
}
