export const SERVICES = [
  "Depreciation report",
  "Replacement cost (insurance) appraisal",
  "Market value appraisal",
  "Reserve planning software licence (do it yourself)",
  "Something else",
] as const;

export type QuoteState = { ok?: boolean; error?: string; ref?: string };
