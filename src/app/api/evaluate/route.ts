import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { CRITERIA_DEFINITIONS } from "@/lib/criteria";
import { VendorCriteria, CriteriaKey } from "@/lib/types";

export const maxDuration = 300;

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

function buildPrompt(data: {
  company_name: string;
  business_type: string;
  primary_url: string;
  additional_urls: string[];
  additional_context: string;
}): string {
  const criteriaInstructions = CRITERIA_DEFINITIONS.map((def) => {
    const needsSummary = def.number <= 6;
    return `
### ${def.number}. ${def.label}
Sub-questions to address:
${def.subQuestions.map((q) => `- ${q}`).join("\n")}
${needsSummary ? "**Also provide a 1-sentence summary for the comparison table.**" : ""}`;
  }).join("\n");

  const urlList = [data.primary_url, ...data.additional_urls]
    .filter(Boolean)
    .map((u) => `- ${u}`)
    .join("\n");

  return `You are a senior analyst evaluating AI tax startups for a corporate vendor assessment. Research the following company thoroughly using web search. Visit the provided URLs and search for additional information about this company.

## Company Information
- **Company Name:** ${data.company_name}
- **Business Type:** ${data.business_type}
- **URLs to research:**
${urlList}

${data.additional_context ? `## Additional Context Provided by the Evaluator\n${data.additional_context}` : ""}

## Your Task
Research this company thoroughly. For each of the 12 criteria below, provide:
1. A **narrative** (2-3 sentences) answering the sub-questions. Be specific with facts, numbers, and names where available.
2. For criteria 1-6 ONLY, also provide a **summary** (exactly 1 sentence for the comparison table).

Where information is not available from web search or the provided context, clearly state that it could not be found.

${criteriaInstructions}

## Required Output Format
Return your evaluation as a JSON object with EXACTLY this structure. Return ONLY the JSON, no other text.

\`\`\`json
{
  "company_fundamentals": { "narrative": "...", "summary": "..." },
  "market_penetration": { "narrative": "...", "summary": "..." },
  "business_model": { "narrative": "...", "summary": "..." },
  "go_to_market": { "narrative": "...", "summary": "..." },
  "tax_engine_depth": { "narrative": "...", "summary": "..." },
  "human_in_the_loop": { "narrative": "...", "summary": "..." },
  "data_population": { "narrative": "..." },
  "consultation_advice": { "narrative": "..." },
  "filing_infrastructure": { "narrative": "..." },
  "data_privacy": { "narrative": "..." },
  "partnership_ecosystem": { "narrative": "..." },
  "talent_hiring": { "narrative": "..." }
}
\`\`\``;
}

function extractJson(text: string): VendorCriteria | null {
  // Try to extract JSON from code block
  const codeBlockMatch = text.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (codeBlockMatch) {
    try {
      return JSON.parse(codeBlockMatch[1].trim());
    } catch {
      // fall through
    }
  }

  // Try to parse the whole text as JSON
  try {
    return JSON.parse(text.trim());
  } catch {
    // fall through
  }

  // Try to find JSON object in text
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    try {
      return JSON.parse(jsonMatch[0]);
    } catch {
      // fall through
    }
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();

    if (!data.company_name || !data.business_type || !data.primary_url) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const prompt = buildPrompt(data);

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 16000,
      tools: [
        {
          type: "web_search_20250305",
          name: "web_search",
          max_uses: 15,
        },
      ],
      messages: [{ role: "user", content: prompt }],
    });

    // Extract text from response content blocks
    let fullText = "";
    for (const block of response.content) {
      if (block.type === "text") {
        fullText += block.text;
      }
    }

    const criteria = extractJson(fullText);

    if (!criteria) {
      return NextResponse.json(
        {
          error: "Failed to parse evaluation results",
          raw: fullText,
        },
        { status: 500 }
      );
    }

    // Validate all criteria keys exist
    const requiredKeys: CriteriaKey[] = [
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

    for (const key of requiredKeys) {
      if (!criteria[key]) {
        criteria[key] = {
          narrative: "Information could not be found.",
          ...(requiredKeys.indexOf(key) < 6
            ? { summary: "Information unavailable." }
            : {}),
        };
      }
    }

    return NextResponse.json({ criteria });
  } catch (error) {
    console.error("Evaluation error:", error);
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
