"use client";

import { toast } from "sonner";

export async function generateBusinessPlan(title: string, description?: string | null) {
  const idea = `${title}. ${description || ""}`.trim();

  try {
    const response = await fetch("/api/ai/business-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ idea }),
    });

    const result = await response.json();
    if (!response.ok || !result.success) {
      toast.error(result.message || "Failed to generate plan");
      return;
    }

    const { plan, validationScore } = result.data;
    toast.success(`Validation score: ${validationScore}/100`, {
      description: `${plan.problem.slice(0, 80)}...`,
      duration: 8000,
    });
  } catch {
    toast.error("AI service unavailable");
  }
}
