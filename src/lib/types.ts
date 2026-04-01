export interface CriteriaResult {
  narrative: string;
  summary?: string; // 1-sentence summary, only for criteria 1-6
}

export interface VendorCriteria {
  company_fundamentals: CriteriaResult;
  market_penetration: CriteriaResult;
  business_model: CriteriaResult;
  go_to_market: CriteriaResult;
  tax_engine_depth: CriteriaResult;
  human_in_the_loop: CriteriaResult;
  data_population: CriteriaResult;
  consultation_advice: CriteriaResult;
  filing_infrastructure: CriteriaResult;
  data_privacy: CriteriaResult;
  partnership_ecosystem: CriteriaResult;
  talent_hiring: CriteriaResult;
}

export interface Vendor {
  id: string;
  company_name: string;
  business_type: "B2C" | "B2B" | "Both";
  primary_url: string;
  date_evaluated: string;
  criteria: VendorCriteria;
}

export interface EvaluationInput {
  company_name: string;
  business_type: "B2C" | "B2B" | "Both";
  primary_url: string;
  additional_urls: string[];
  additional_context: string;
}

export type CriteriaKey = keyof VendorCriteria;

export const CRITERIA_KEYS: CriteriaKey[] = [
  "company_fundamentals",
  "market_penetration",
  "business_model",
  "go_to_market",
  "tax_engine_depth",
  "human_in_the_loop",
  "data_population",
  "consultation_advice",
  "filing_infrastructure",
  "data_privacy",
  "partnership_ecosystem",
  "talent_hiring",
];

// Only criteria 1-6 appear as summary columns in the comparison table
export const SUMMARY_CRITERIA_KEYS: CriteriaKey[] = CRITERIA_KEYS.slice(0, 6);
