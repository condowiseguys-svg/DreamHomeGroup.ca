export const SERVICES = [
  "Depreciation report",
  "Replacement cost (insurance) appraisal",
  "Market value appraisal",
  "RFA Pro licence (do it yourself)",
  "Something else",
] as const;

export type QuoteState = { ok?: boolean; error?: string };
