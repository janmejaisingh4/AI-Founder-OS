import { auth } from "@/lib/auth";
import { generateBusinessPlan, scoreStartupIdea } from "@/lib/openai";
import { businessPlanSchema } from "@/lib/validations";
import { errorResponse, successResponse } from "@/lib/api-response";

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await request.json();
    const parsed = businessPlanSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(
        parsed.error.issues[0]?.message || "Invalid input",
        400
      );
    }

    const [plan, score] = await Promise.all([
      generateBusinessPlan(parsed.data.idea),
      scoreStartupIdea(parsed.data.idea),
    ]);

    return successResponse({ plan, validationScore: score });
  } catch {
    return errorResponse("Failed to generate business plan", 500);
  }
}
