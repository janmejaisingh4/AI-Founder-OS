import OpenAI from "openai";
import type { BusinessPlan } from "@/types";

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function generateBusinessPlan(idea: string): Promise<BusinessPlan> {
  if (!openai) {
    return getMockBusinessPlan(idea);
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a startup strategist. Return JSON with keys: problem, solution, targetMarket, revenueModel, gtmStrategy. Be concise and actionable.",
        },
        {
          role: "user",
          content: `Create a business plan outline for this startup idea: ${idea}`,
        },
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      return getMockBusinessPlan(idea);
    }

    return JSON.parse(content) as BusinessPlan;
  } catch {
    return getMockBusinessPlan(idea);
  }
}

export async function scoreStartupIdea(idea: string): Promise<number> {
  if (!openai) {
    return Math.min(60 + Math.floor(idea.length / 5), 95);
  }

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "Rate startup idea viability from 0-100. Return JSON: { score: number }",
        },
        { role: "user", content: idea },
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0]?.message?.content;
    if (!content) return 70;

    const parsed = JSON.parse(content) as { score: number };
    return Math.min(100, Math.max(0, Math.round(parsed.score)));
  } catch {
    return 70;
  }
}

function getMockBusinessPlan(idea: string): BusinessPlan {
  return {
    problem:
      "Teams struggle to coordinate startup execution across ideas, tasks, and customer feedback without a unified operating system.",
    solution: `AI Founder OS addresses this by centralizing workflows around: ${idea.slice(0, 120)}...`,
    targetMarket:
      "Early-stage SaaS founders, indie hackers, and startup teams with 1–20 people.",
    revenueModel:
      "Freemium SaaS with Pro ($19/mo) and Team ($49/mo) tiers based on seats and AI usage.",
    gtmStrategy:
      "Founder-led content, product-led growth, integrations with Notion/Linear, and community partnerships.",
  };
}
