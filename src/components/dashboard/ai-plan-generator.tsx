"use client";

import { useState } from "react";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";
import type { BusinessPlan } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export function AiPlanGenerator() {
  const [idea, setIdea] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<BusinessPlan | null>(null);
  const [score, setScore] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (idea.length < 10) {
      toast.error("Describe your startup idea in more detail");
      return;
    }

    setIsLoading(true);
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

      setPlan(result.data.plan);
      setScore(result.data.validationScore);
      toast.success("Business plan generated");
    } catch {
      toast.error("AI service unavailable");
    } finally {
      setIsLoading(false);
    }
  };

  const sections = plan
    ? [
        { label: "Problem", value: plan.problem },
        { label: "Solution", value: plan.solution },
        { label: "Target Market", value: plan.targetMarket },
        { label: "Revenue Model", value: plan.revenueModel },
        { label: "GTM Strategy", value: plan.gtmStrategy },
      ]
    : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Business Plan Generator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="startup-idea">Startup Idea</Label>
          <Textarea
            id="startup-idea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe your startup idea, target customer, and problem..."
            rows={4}
          />
        </div>
        <Button onClick={handleGenerate} disabled={isLoading}>
          {isLoading ? "Generating..." : "Generate Plan"}
        </Button>

        {score !== null && (
          <Badge variant="success">Idea Validation Score: {score}/100</Badge>
        )}

        {sections.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2">
            {sections.map((section) => (
              <div
                key={section.label}
                className="rounded-lg border border-border bg-muted/30 p-4"
              >
                <h4 className="font-medium">{section.label}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{section.value}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
