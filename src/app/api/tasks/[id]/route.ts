import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { taskSchema } from "@/lib/validations";
import { errorResponse, successResponse } from "@/lib/api-response";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const { id } = await context.params;
    const existing = await prisma.task.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!existing) {
      return errorResponse("Resource not found", 404);
    }

    const body = await request.json();
    const parsed = taskSchema.partial().safeParse(body);

    if (!parsed.success) {
      return errorResponse(
        parsed.error.issues[0]?.message || "Invalid input",
        400
      );
    }

    const { dueDate, ...rest } = parsed.data;
    const task = await prisma.task.update({
      where: { id },
      data: {
        ...rest,
        ...(rest.status === "done" ? { completed: true } : {}),
        ...(dueDate !== undefined
          ? { dueDate: dueDate ? new Date(dueDate) : null }
          : {}),
      },
    });

    return successResponse(task);
  } catch {
    return errorResponse("Failed to update task", 500);
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return errorResponse("Unauthorized", 401);
    }

    const { id } = await context.params;
    const existing = await prisma.task.findFirst({
      where: { id, userId: session.user.id },
    });

    if (!existing) {
      return errorResponse("Resource not found", 404);
    }

    await prisma.task.delete({ where: { id } });
    return successResponse({ id });
  } catch {
    return errorResponse("Failed to delete task", 500);
  }
}
