import { CriteriaKey } from "./types";

export interface CriteriaDefinition {
  key: CriteriaKey;
  label: string;
  number: number;
  subQuestions: string[];
}

export const CRITERIA_DEFINITIONS: CriteriaDefinition[] = [
  {
    key: "company_fundamentals",
    label: "Company Fundamentals",
    number: 1,
    subQuestions: [
      "Total funding raised and from whom",
      "Are any investors strategic?",
      "Founder background — tax, finance, tech?",
      "Notable advisors or regulatory relationships?",
    ],
  },
  {
    key: "market_penetration",
    label: "Market Penetration & Traction",
    number: 2,
    subQuestions: [
      "How many users or returns filed?",
      "YoY growth rate?",
      "Notable enterprise or B2B clients?",
    ],
  },
  {
    key: "business_model",
    label: "Business Model & Economics",
    number: 3,
    subQuestions: [
      "What is their pricing model — free, freemium, subscription, per return?",
      "Any signals on unit economics from public sources or provided content?",
      "Are they following a land grab / Credit Karma style playbook?",
    ],
  },
  {
    key: "go_to_market",
    label: "Go-to-Market & Distribution",
    number: 4,
    subQuestions: [
      "What is their primary distribution channel — D2C, embedded, or B2B?",
      "Who is their target customer segment?",
      "Are they growing organically, through paid acquisition, or through partnerships?",
    ],
  },
  {
    key: "tax_engine_depth",
    label: "Tax Engine Depth",
    number: 5,
    subQuestions: [
      "Is the engine proprietary or third party?",
      "What complexity do they actually cover — K1s, AMT, multi-state, equity comp, foreign assets?",
      "Do they have an automated tax code update process or is it manual?",
    ],
  },
  {
    key: "human_in_the_loop",
    label: "Human-in-the-Loop & Automation Level",
    number: 6,
    subQuestions: [
      "Is the product fully automated or is there a human in the loop?",
      "Do they have access to live tax pros?",
      "How long does review actually take — instant vs 24 hours vs longer?",
      "What does their ToS say about contractor usage for review?",
      "Who is liable if the return is wrong — them or the taxpayer?",
    ],
  },
  {
    key: "data_population",
    label: "Data Population",
    number: 7,
    subQuestions: [
      "What document types do they support — W2, 1099, K1, foreign, equity comp?",
      "Is population of the tax return automated or does the user still manually enter data?",
      "How do they handle missing or ambiguous information?",
      "How do they handle complex inputs like brokerage statements or K1s?",
    ],
  },
  {
    key: "consultation_advice",
    label: "Consultation & Advice Capability",
    number: 8,
    subQuestions: [
      "Can they handle tax strategy questions or just return prep?",
      "How do they handle audit situations?",
      "Do they offer audit protection and how does it work?",
    ],
  },
  {
    key: "filing_infrastructure",
    label: "Filing Infrastructure",
    number: 9,
    subQuestions: [
      "Do they have their own IRS authorized e-file transmitter or routing through a third party?",
      "What states do they support for e-filing?",
      "What is their IRS acceptance rate?",
      "What happens if a return gets rejected?",
    ],
  },
  {
    key: "data_privacy",
    label: "Data & Privacy Strategy",
    number: 10,
    subQuestions: [
      "What does their ToS and privacy policy say about data usage?",
      "Are they monetizing user data — selling, licensing, or using for model training?",
      "Are they following a Credit Karma style data monetization playbook?",
    ],
  },
  {
    key: "partnership_ecosystem",
    label: "Partnership & Ecosystem Play",
    number: 11,
    subQuestions: [
      "Who are their current partners — banks, fintechs, payroll, employers?",
      "Are they embedded in a larger ecosystem?",
      "Are they already in deals with major incumbent tax players?",
    ],
  },
  {
    key: "talent_hiring",
    label: "Talent & Hiring Signal",
    number: 12,
    subQuestions: [
      "What does their current team composition tell us — tax heavy, tech heavy, or balanced?",
      "What does their active hiring tell us about where they're building next?",
      "Do they have any notable hires from major incumbent tax or fintech companies?",
    ],
  },
];
