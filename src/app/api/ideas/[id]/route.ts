import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ideaSchema } from "@/lib/validations";
import { errorResponse, successResponse } from "@/lib/api-response";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const { id } = await context.params;
    const existing = await prisma.idea.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!existing) {
      return errorResponse("Resource not found", 404);
    }

    const body = await request.json();
    const parsed = ideaSchema.partial().safeParse(body);

    if (!parsed.success) {
      return errorResponse(
        parsed.error.issues[0]?.message || "Invalid input",
        400
      );
    }

    const idea = await prisma.idea.update({
      where: { id },
      data: parsed.data,
    });

    return successResponse(idea);
  } catch {
    return errorResponse("Failed to update idea", 500);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const { id } = await context.params;
    const existing = await prisma.idea.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!existing) {
      return errorResponse("Resource not found", 404);
    }

    await prisma.idea.delete({ where: { id } });
    return successResponse({ id });
  } catch {
    return errorResponse("Failed to delete idea", 500);
  }
}
