"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/lib/get-session";
import { prisma } from "@/lib/prisma";
import { taskSchema } from "@/lib/validations";

export async function updateTask(taskId: string, formData: FormData) {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, message: "Unauthorized" };
  }

  try {
    const existing = await prisma.task.findFirst({
      where: { id: taskId, userId: user.id },
    });

    if (!existing) {
      return { success: false, message: "Task not found" };
    }

    const parsed = taskSchema.safeParse({
      title: formData.get("title") ?? existing.title,
      completed:
        formData.get("completed") !== null
          ? formData.get("completed") === "true"
          : existing.completed,
      priority: formData.get("priority") ?? existing.priority,
      status: formData.get("status") ?? existing.status,
      dueDate: formData.get("dueDate") ?? undefined,
    });

    if (!parsed.success) {
      return {
        success: false,
        message: parsed.error.issues[0]?.message || "Invalid input",
      };
    }

    const { dueDate, ...rest } = parsed.data;
    const task = await prisma.task.update({
      where: { id: taskId },
      data: {
        ...rest,
        completed: rest.status === "done" ? true : rest.completed,
        dueDate: dueDate ? new Date(dueDate) : null,
      },
    });

    revalidatePath("/dashboard/tasks");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/analytics");

    return { success: true, data: task };
  } catch {
    return { success: false, message: "Failed to update task" };
  }
}

export async function updateTaskStatus(
  taskId: string,
  status: "todo" | "in_progress" | "done"
) {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, message: "Unauthorized" };
  }

  try {
    const existing = await prisma.task.findFirst({
      where: { id: taskId, userId: user.id },
    });

    if (!existing) {
      return { success: false, message: "Task not found" };
    }

    const task = await prisma.task.update({
      where: { id: taskId },
      data: {
        status,
        completed: status === "done",
      },
    });

    revalidatePath("/dashboard/tasks");
    revalidatePath("/dashboard/analytics");

    return { success: true, data: task };
  } catch {
    return { success: false, message: "Failed to update task status" };
  }
}
