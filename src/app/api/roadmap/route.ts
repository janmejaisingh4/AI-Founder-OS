import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { roadmapSchema } from "@/lib/validations";
import { errorResponse, successResponse } from "@/lib/api-response";

export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const items = await prisma.roadmapItem.findMany({
      where: { userId: session.user.id },
      orderBy: { targetDate: "asc" },
    });

    return successResponse(items);
  } catch {
    return errorResponse("Failed to fetch roadmap", 500);
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const body = await request.json();
    const parsed = roadmapSchema.safeParse(body);

    if (!parsed.success) {
      return errorResponse(
        parsed.error.issues[0]?.message || "Invalid input",
        400
      );
    }

    const { targetDate, ...rest } = parsed.data;
    const item = await prisma.roadmapItem.create({
      data: {
        ...rest,
        targetDate: targetDate ? new Date(targetDate) : null,
        userId: session.user.id,
      },
    });

    return successResponse(item, 201);
  } catch {
    return errorResponse("Failed to create roadmap item", 500);
  }
}
