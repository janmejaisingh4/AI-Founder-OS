import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { feedbackSchema } from "@/lib/validations";
import { errorResponse, successResponse } from "@/lib/api-response";

export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const minRating = searchParams.get("minRating");

    const feedback = await prisma.feedback.findMany({
      where: {
        userId: session.user.id,
        ...(search
          ? {
              OR: [
                { customerName: { contains: search, mode: "insensitive" } },
                { feedbackText: { contains: search, mode: "insensitive" } },
              ],
            }
          : {}),
        ...(minRating ? { rating: { gte: Number(minRating) } } : {}),
      },
      orderBy: { createdAt: "desc" },
    });

    return successResponse(feedback);
  } catch {
    return errorResponse("Failed to fetch feedback", 500);
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await request.json();
    const parsed = feedbackSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(
        parsed.error.issues[0]?.message || "Invalid input",
        400
      );
    }

    const item = await prisma.feedback.create({
      data: {
        ...parsed.data,
        userId: session.user.id,
      },
    });

    return successResponse(item, 201);
  } catch {
    return errorResponse("Failed to create feedback", 500);
  }
}
