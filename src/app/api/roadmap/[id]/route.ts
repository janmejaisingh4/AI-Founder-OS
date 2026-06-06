import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/api-response";

type RouteContext = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const { id } = await context.params;
    const existing = await prisma.roadmapItem.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!existing) {
      return errorResponse("Resource not found", 404);
    }

    await prisma.roadmapItem.delete({ where: { id } });
    return successResponse({ id });
  } catch {
    return errorResponse("Failed to delete roadmap item", 500);
  }
}
